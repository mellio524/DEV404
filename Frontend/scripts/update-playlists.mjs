import { writeFile } from "node:fs/promises";

const sources = [
  { artist: "Aurelia", id: "PLXAV_rW1fETQ" },
  { artist: "DEV 404", id: "PLDYDPibU7Olc" },
  { artist: "DEVPOOL", id: "PLfKJcU6GBrC0" },
];

function visit(value, callback) {
  if (!value || typeof value !== "object") return;
  callback(value);
  for (const child of Object.values(value)) visit(child, callback);
}

const playlists = [];
for (const source of sources) {
  const url = `https://www.youtube.com/playlist?list=${source.id}`;
  const response = await fetch(url, { signal: AbortSignal.timeout(30000) });
  if (!response.ok) throw new Error(`${source.artist}: HTTP ${response.status}`);
  const html = await response.text();
  const match = html.match(/var ytInitialData = (.*?);<\/script>/s);
  if (!match) throw new Error(`${source.artist}: playlist data missing`);
  let payload = match[1];
  // YouTube sometimes wraps its JSON in a hex-escaped JavaScript string.
  if (payload.startsWith("'")) {
    payload = JSON.parse('"' + payload.slice(1, -1).replace(/\\x([0-9a-f]{2})/gi, "\\u00$1").replace(/\\'/g, "'") + '"');
  }
  const data = JSON.parse(payload);
  const items = new Map();
  let hasContinuation = false;
  visit(data.contents, (node) => {
    if (node.continuationItemRenderer) hasContinuation = true;
    const legacy = node.playlistVideoRenderer;
    if (legacy?.videoId && legacy.isPlayable !== false) {
      items.set(legacy.videoId, { id: legacy.videoId, title: legacy.title.runs.map((run) => run.text).join("") });
    }
    const lockup = node.lockupViewModel;
    if (lockup) {
      let id;
      visit(lockup, (child) => { if (child.watchEndpoint?.videoId && child.watchEndpoint.playlistId === source.id) id ??= child.watchEndpoint.videoId; });
      const title = lockup.metadata?.lockupMetadataViewModel?.title?.content;
      if (id && title) items.set(id, { id, title });
    }
  });
  if (!items.size || hasContinuation) throw new Error(`${source.artist}: empty or paginated playlist; refusing an incomplete refresh`);
  playlists.push({ ...source, url, videos: [...items.values()] });
  console.log(`${source.artist}: ${items.size} videos`);
}
await writeFile(new URL("../app/playlist-catalog.json", import.meta.url), JSON.stringify(playlists, null, 2) + "\n");
