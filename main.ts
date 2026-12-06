import { writeFileSync, mkdirSync } from "node:fs";
const dossier = {
  title: "Starward Drift",
  genre: "space exploration",
  loop: "fly, scan planets, land, collect ore, log anomaly signals, refuel at the station",
  controls: "WASD/arrows fly, Shift scan, E land/collect, R refuel",
  win: "log 3 anomaly signals and return to Meridian Station",
  shown_in_screenshots: ["ship on star map", "named planets worth reaching", "fuel/science/ore figures", "discovery log"]
};
const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
writeFileSync(out + "/dossier.json", JSON.stringify(dossier, null, 2) + "\n");
