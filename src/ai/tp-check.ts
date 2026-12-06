import {
  normalizePriority,
  parseAiPriority,
} from './ai.utils.js';

console.log(normalizePriority('high'));
console.log(normalizePriority(' High '));
console.log(normalizePriority('URGENT!!!'));
console.log(normalizePriority(null));
console.log(normalizePriority(5));

const wrap = (content: string) => ({
  choices: [
    {
      message: {
        content,
      },
    },
  ],
});

console.log(
  parseAiPriority(
    wrap('{"priority":"high","reason":"Tugas penting"}'),
  ),
);

console.log(
  parseAiPriority(
    wrap('{"priority":"urgent","reason":"Prioritas tidak valid"}'),
  ),
);

console.log(
  parseAiPriority(
    wrap('{"priority":"low","reason":""}'),
  ),
);

try {
  parseAiPriority({});
} catch (error) {
  console.log((error as Error).message);
}

try {
  parseAiPriority(wrap('ini bukan JSON'));
} catch (error) {
  console.log((error as Error).message);
}