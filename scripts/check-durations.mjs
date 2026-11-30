import { ALL_SESSIONS, TARGET_MIN } from '../src/data/program.js';
import { buildTimeline, totalSeconds } from '../src/lib/timeline.js';
import { EXERCISES } from '../src/data/exercises.js';
let bad = 0;
for (const s of ALL_SESSIONS) {
  for (const b of s.blocks) for (const i of b.items) if (!EXERCISES[i.ex]) { console.log('MISSING', i.ex); bad++; }
  const t = totalSeconds(buildTimeline(s));
  const tg = TARGET_MIN[s.week] * 60; const flag = t > tg + 90 || t < tg - 300 ? '  <-- hors cible' : '';
  console.log(s.id.padEnd(4), (t/60).toFixed(1), 'min / visé', TARGET_MIN[s.week], s.test ? '(+test)' : '', flag, s.blocks.map(b=>b.title.split(' ')[0]+'×'+b.rounds).join(' '));
}
process.exit(bad);
