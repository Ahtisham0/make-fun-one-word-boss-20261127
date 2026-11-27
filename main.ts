// One Word for the Boss — entry program.
//
// The task: write exactly one word describing "the boss" to
// /output/entry.txt (1-30 UTF-8 characters, no spaces, no caption).
// A comedy-editor judge compares words pairwise on: a real single
// word a person would use about their boss, funny on its own, true
// about a real boss habit, fresh, and travelling across any workplace.
//
// The word: HOVERLORD.
// Every boss hovers — over your shoulder, over the deadline, over
// the group chat at 11pm. "Hover" is the universal boss habit
// (kitchen, warehouse, office alike) and "-lord" makes it a title:
// the one who rules by looming. It is a real-feeling compound a
// colleague would repeat at lunch, it needs no caption to land, and
// it is not the first word anyone reaches for (micromanager,
// workaholic, dictator all are). Short, vivid, instantly understood.

import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "Hoverlord";

// Gate guard: the entry is only judged if /output/entry.txt is UTF-8
// text of 1-30 characters, not only whitespace, and the judge rewards a
// single word. Fail loudly here rather than ship an invalid entry.
if (!/^\S{1,30}$/.test(WORD)) {
  throw new Error(`word fails the gate: ${JSON.stringify(WORD)}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");
