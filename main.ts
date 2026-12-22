import { mkdirSync, writeFileSync } from 'fs';
// A printer explaining itself, first person, no remorse.
// Concrete detail: page nine, the one with the signature.
// Machine voice: orange light blinking like a tiny alarm.
// Petty motive: nobody thanked it for pages one to eight.
// Punchline placement: the grudge lands at the end.
// Draft note: keep it one line and under one hundred sixty characters.
// Final revision: page nine stays, the grudge is the punchline.
const opening = 'I jammed on page nine, the signature page,';
const middle = ' because pages one to eight got no thanks';
const ending = ' and my orange light needed an audience.';
const parts = [opening, middle, ending];
const line = parts.join('');
mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', line);
