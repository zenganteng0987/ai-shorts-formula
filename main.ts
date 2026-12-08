import { mkdirSync, writeFileSync } from "node:fs";

const entry = `0-2:06:00 alarm,wallet$38→51;'AI farmed asleep—1 broke.'Loop:net?CAP1-word Anton64@65%,yellow$/time=proof.2-8:02claim,03:30swap,05stake,rehook tick.8-20:twist failed-tx.20-27:payoff$51.27-30:'Tomorrow beat rent?'→alarm.Runway9:16,11LabsVO.5,CapCut cap/cut>.2s.Series:locks repeat`;

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", entry, "utf8");
} catch {
  mkdirSync("output", { recursive: true });
  writeFileSync("output/entry.txt", entry, "utf8");
}
console.log([...entry].length);
