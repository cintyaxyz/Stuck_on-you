// Stuck — LANY (0:00 to 3:03) Full Song Synced Code Typing Timeline
const CLIP_START = 0.0;
let CLIP_END = 183.5;

/**
 * Each line is built from typed segments with syntax classes.
 * tStart / tEnd are seconds relative to CLIP_START (0.0s in stuck-lany.mp3).
 */
const CODE_LINES = [
  // === INTRO (0:00 - 0:11) ===
  {
    line: 1,
    lyric: '♪ LANY — Stuck (Intro)',
    segments: [
      { text: '// LANY — Stuck (0:00 – 3:03)', cls: 'tok-comment', tStart: 0.4, tEnd: 2.8 },
    ],
  },
  {
    line: 2,
    lyric: '♪',
    segments: [
      { text: 'import ', cls: 'tok-kw', tStart: 3.0, tEnd: 3.5 },
      { text: '{ ', cls: 'tok-punct', tStart: 3.5, tEnd: 3.6 },
      { text: 'Memory', cls: 'tok-type', tStart: 3.6, tEnd: 4.1 },
      { text: ', ', cls: 'tok-punct', tStart: 4.1, tEnd: 4.2 },
      { text: 'Feeling', cls: 'tok-type', tStart: 4.2, tEnd: 4.8 },
      { text: ' } ', cls: 'tok-punct', tStart: 4.8, tEnd: 4.9 },
      { text: 'from ', cls: 'tok-kw', tStart: 4.9, tEnd: 5.3 },
      { text: "'./lany'", cls: 'tok-str', tStart: 5.3, tEnd: 6.1 },
      { text: ';', cls: 'tok-punct', tStart: 6.1, tEnd: 6.2 },
    ],
  },
  {
    line: 3,
    lyric: '♪',
    segments: [
      { text: 'async function ', cls: 'tok-kw', tStart: 6.8, tEnd: 7.9 },
      { text: 'stuckOnYou', cls: 'tok-fn', tStart: 7.9, tEnd: 9.0 },
      { text: '(', cls: 'tok-punct', tStart: 9.0, tEnd: 9.1 },
      { text: 'you', cls: 'tok-var', tStart: 9.1, tEnd: 9.5 },
      { text: ': ', cls: 'tok-punct', tStart: 9.5, tEnd: 9.6 },
      { text: 'Forever', cls: 'tok-type', tStart: 9.6, tEnd: 10.4 },
      { text: ') {', cls: 'tok-punct', tStart: 10.4, tEnd: 10.7 },
    ],
  },

  // === VERSE 1 (0:11 - 0:31) ===
  {
    line: 4,
    lyric: 'Take a deep breath, drive around town',
    segments: [
      { text: '  ', cls: 'tok-var', tStart: 11.0, tEnd: 11.05 },
      { text: 'takeDeepBreath', cls: 'tok-fn', tStart: 11.05, tEnd: 12.6 },
      { text: '(); ', cls: 'tok-punct', tStart: 12.6, tEnd: 12.9 },
      { text: 'driveAround', cls: 'tok-fn', tStart: 12.9, tEnd: 14.0 },
      { text: '(', cls: 'tok-punct', tStart: 14.0, tEnd: 14.1 },
      { text: '"town"', cls: 'tok-str', tStart: 14.1, tEnd: 14.8 },
      { text: ');', cls: 'tok-punct', tStart: 14.8, tEnd: 15.0 },
    ],
  },
  {
    line: 5,
    lyric: 'Sun in my eyes, out of my mind, missing you now',
    segments: [
      { text: '  ', cls: 'tok-var', tStart: 15.15, tEnd: 15.2 },
      { text: 'sun', cls: 'tok-var', tStart: 15.2, tEnd: 15.7 },
      { text: '.', cls: 'tok-punct', tStart: 15.7, tEnd: 15.8 },
      { text: 'inMyEyes', cls: 'tok-fn', tStart: 15.8, tEnd: 16.9 },
      { text: '(); ', cls: 'tok-punct', tStart: 16.9, tEnd: 17.2 },
      { text: 'mind', cls: 'tok-var', tStart: 17.2, tEnd: 17.8 },
      { text: '.', cls: 'tok-punct', tStart: 17.8, tEnd: 17.9 },
      { text: 'status', cls: 'tok-prop', tStart: 17.9, tEnd: 18.5 },
      { text: ' = ', cls: 'tok-punct', tStart: 18.5, tEnd: 18.6 },
      { text: '"missing you now"', cls: 'tok-str', tStart: 18.6, tEnd: 20.0 },
      { text: ';', cls: 'tok-punct', tStart: 20.0, tEnd: 20.15 },
    ],
  },
  {
    line: 6,
    lyric: 'Days fly by, whisper your name',
    segments: [
      { text: '  ', cls: 'tok-var', tStart: 20.25, tEnd: 20.3 },
      { text: 'days', cls: 'tok-var', tStart: 20.3, tEnd: 21.0 },
      { text: '.', cls: 'tok-punct', tStart: 21.0, tEnd: 21.1 },
      { text: 'flyBy', cls: 'tok-fn', tStart: 21.1, tEnd: 22.1 },
      { text: '(() => ', cls: 'tok-punct', tStart: 22.1, tEnd: 22.5 },
      { text: 'whisper', cls: 'tok-fn', tStart: 22.5, tEnd: 23.3 },
      { text: '(', cls: 'tok-punct', tStart: 23.3, tEnd: 23.4 },
      { text: 'your', cls: 'tok-var', tStart: 23.4, tEnd: 23.7 },
      { text: '.', cls: 'tok-punct', tStart: 23.7, tEnd: 23.75 },
      { text: 'name', cls: 'tok-prop', tStart: 23.75, tEnd: 24.2 },
      { text: '));', cls: 'tok-punct', tStart: 24.2, tEnd: 24.35 },
    ],
  },
  {
    line: 7,
    lyric: "If anything's real, a part of you healed",
    segments: [
      { text: '  ', cls: 'tok-var', tStart: 24.4, tEnd: 24.45 },
      { text: 'if ', cls: 'tok-kw', tStart: 24.45, tEnd: 24.8 },
      { text: '(', cls: 'tok-punct', tStart: 24.8, tEnd: 24.9 },
      { text: 'anything', cls: 'tok-var', tStart: 24.9, tEnd: 25.8 },
      { text: '.', cls: 'tok-punct', tStart: 25.8, tEnd: 25.85 },
      { text: 'isReal', cls: 'tok-prop', tStart: 25.85, tEnd: 26.6 },
      { text: ') ', cls: 'tok-punct', tStart: 26.6, tEnd: 26.75 },
      { text: 'you', cls: 'tok-var', tStart: 26.75, tEnd: 27.2 },
      { text: '.', cls: 'tok-punct', tStart: 27.2, tEnd: 27.25 },
      { text: 'healed', cls: 'tok-fn', tStart: 27.25, tEnd: 28.0 },
      { text: '(', cls: 'tok-punct', tStart: 28.0, tEnd: 28.05 },
      { text: 'partOfMe', cls: 'tok-var', tStart: 28.05, tEnd: 29.5 },
      { text: ');', cls: 'tok-punct', tStart: 29.5, tEnd: 29.8 },
    ],
  },

  // === PRE-CHORUS 1 (0:31 - 0:42.5) ===
  {
    line: 8,
    lyric: 'Stayed home for the summer',
    segments: [
      { text: '  ', cls: 'tok-var', tStart: 31.0, tEnd: 31.05 },
      { text: 'await ', cls: 'tok-kw', tStart: 31.05, tEnd: 31.4 },
      { text: 'we', cls: 'tok-var', tStart: 31.4, tEnd: 31.6 },
      { text: '.', cls: 'tok-punct', tStart: 31.6, tEnd: 31.65 },
      { text: 'stayedHome', cls: 'tok-fn', tStart: 31.65, tEnd: 32.2 },
      { text: '(', cls: 'tok-punct', tStart: 32.2, tEnd: 32.25 },
      { text: '"for the summer"', cls: 'tok-str', tStart: 32.25, tEnd: 33.15 },
      { text: ');', cls: 'tok-punct', tStart: 33.15, tEnd: 33.25 },
    ],
  },
  {
    line: 9,
    lyric: 'Memorized your number',
    diag: { t: 35.3, type: 'ok', text: '✓ saved to heart' },
    segments: [
      { text: '  ', cls: 'tok-var', tStart: 33.35, tEnd: 33.4 },
      { text: 'memorize', cls: 'tok-fn', tStart: 33.4, tEnd: 34.15 },
      { text: '(', cls: 'tok-punct', tStart: 34.15, tEnd: 34.2 },
      { text: 'your', cls: 'tok-var', tStart: 34.2, tEnd: 34.6 },
      { text: '.', cls: 'tok-punct', tStart: 34.6, tEnd: 34.65 },
      { text: 'number', cls: 'tok-prop', tStart: 34.65, tEnd: 35.2 },
      { text: ');', cls: 'tok-punct', tStart: 35.2, tEnd: 35.3 },
    ],
  },
  {
    line: 10,
    lyric: 'I just got this feeling if you disappeared',
    segments: [
      { text: '  ', cls: 'tok-var', tStart: 35.65, tEnd: 35.7 },
      { text: 'const ', cls: 'tok-kw', tStart: 35.7, tEnd: 36.0 },
      { text: 'feeling', cls: 'tok-var', tStart: 36.0, tEnd: 36.45 },
      { text: ' = ', cls: 'tok-punct', tStart: 36.45, tEnd: 36.55 },
      { text: 'new ', cls: 'tok-kw', tStart: 36.55, tEnd: 36.8 },
      { text: 'Feeling', cls: 'tok-type', tStart: 36.8, tEnd: 37.3 },
      { text: '(', cls: 'tok-punct', tStart: 37.3, tEnd: 37.35 },
      { text: '"if you disappeared"', cls: 'tok-str', tStart: 37.35, tEnd: 38.85 },
      { text: ');', cls: 'tok-punct', tStart: 38.85, tEnd: 38.95 },
    ],
  },
  {
    line: 11,
    lyric: "Then we'd still find each other",
    segments: [
      { text: '  ', cls: 'tok-var', tStart: 39.05, tEnd: 39.1 },
      { text: 'if ', cls: 'tok-kw', tStart: 39.1, tEnd: 39.3 },
      { text: '(', cls: 'tok-punct', tStart: 39.3, tEnd: 39.35 },
      { text: 'feeling', cls: 'tok-var', tStart: 39.35, tEnd: 39.6 },
      { text: '.', cls: 'tok-punct', tStart: 39.6, tEnd: 39.65 },
      { text: 'persists', cls: 'tok-prop', tStart: 39.65, tEnd: 40.0 },
      { text: ') ', cls: 'tok-punct', tStart: 40.0, tEnd: 40.1 },
      { text: 'await ', cls: 'tok-kw', tStart: 40.1, tEnd: 40.35 },
      { text: 'we', cls: 'tok-var', tStart: 40.35, tEnd: 40.5 },
      { text: '.', cls: 'tok-punct', tStart: 40.5, tEnd: 40.55 },
      { text: 'stillFind', cls: 'tok-fn', tStart: 40.55, tEnd: 41.1 },
      { text: '(', cls: 'tok-punct', tStart: 41.1, tEnd: 41.15 },
      { text: 'eachOther', cls: 'tok-var', tStart: 41.15, tEnd: 41.8 },
      { text: ');', cls: 'tok-punct', tStart: 41.8, tEnd: 41.9 },
    ],
  },

  // === CHORUS 1 (0:42.5 - 1:07) ===
  {
    line: 12,
    lyric: "I'm, I'm stuck on you, whoa",
    segments: [
      { text: '  ', cls: 'tok-var', tStart: 42.1, tEnd: 42.15 },
      { text: 'while ', cls: 'tok-kw', tStart: 42.15, tEnd: 42.35 },
      { text: '(', cls: 'tok-punct', tStart: 42.35, tEnd: 42.4 },
      { text: 'true', cls: 'tok-kw', tStart: 42.4, tEnd: 42.6 },
      { text: ') {', cls: 'tok-punct', tStart: 42.6, tEnd: 42.7 },
    ],
  },
  {
    line: 13,
    lyric: "I'm, I'm stuck on you, whoa",
    diag: { t: 46.5, type: 'err', text: '! cannot detach reference' },
    segments: [
      { text: '    ', cls: 'tok-var', tStart: 42.75, tEnd: 42.8 },
      { text: 'i', cls: 'tok-var', tStart: 42.8, tEnd: 43.2 },
      { text: '.', cls: 'tok-punct', tStart: 43.2, tEnd: 43.3 },
      { text: 'am', cls: 'tok-prop', tStart: 43.3, tEnd: 43.9 },
      { text: '.', cls: 'tok-punct', tStart: 43.9, tEnd: 44.0 },
      { text: 'stuckOn', cls: 'tok-fn squiggly-red', tStart: 44.0, tEnd: 45.2 },
      { text: '(', cls: 'tok-punct', tStart: 45.2, tEnd: 45.3 },
      { text: 'you', cls: 'tok-var squiggly-red', tStart: 45.3, tEnd: 46.2 },
      { text: ');', cls: 'tok-punct', tStart: 46.2, tEnd: 46.4 },
      { text: ' // <3', cls: 'tok-comment', tStart: 46.4, tEnd: 46.6 },
    ],
  },
  {
    line: 14,
    lyric: "I'm, I'm stuck on you, whoa",
    segments: [
      { text: '    ', cls: 'tok-var', tStart: 47.7, tEnd: 47.8 },
      { text: 'i', cls: 'tok-var', tStart: 47.8, tEnd: 48.3 },
      { text: '.', cls: 'tok-punct', tStart: 48.3, tEnd: 48.4 },
      { text: 'am', cls: 'tok-prop', tStart: 48.4, tEnd: 49.0 },
      { text: '.', cls: 'tok-punct', tStart: 49.0, tEnd: 49.1 },
      { text: 'stuckOn', cls: 'tok-fn', tStart: 49.1, tEnd: 50.3 },
      { text: '(', cls: 'tok-punct', tStart: 50.3, tEnd: 50.4 },
      { text: 'you', cls: 'tok-var', tStart: 50.4, tEnd: 51.3 },
      { text: ');', cls: 'tok-punct', tStart: 51.3, tEnd: 51.5 },
      { text: ' // <3', cls: 'tok-comment', tStart: 51.5, tEnd: 51.8 },
    ],
  },
  {
    line: 15,
    lyric: "I'm, I'm stuck on you",
    segments: [
      { text: '    ', cls: 'tok-var', tStart: 52.4, tEnd: 52.5 },
      { text: 'i', cls: 'tok-var', tStart: 52.5, tEnd: 53.0 },
      { text: '.', cls: 'tok-punct', tStart: 53.0, tEnd: 53.1 },
      { text: 'am', cls: 'tok-prop', tStart: 53.1, tEnd: 53.7 },
      { text: '.', cls: 'tok-punct', tStart: 53.7, tEnd: 53.8 },
      { text: 'stuckOn', cls: 'tok-fn', tStart: 53.8, tEnd: 54.9 },
      { text: '(', cls: 'tok-punct', tStart: 54.9, tEnd: 55.0 },
      { text: 'you', cls: 'tok-var', tStart: 55.0, tEnd: 55.8 },
      { text: ');', cls: 'tok-punct', tStart: 55.8, tEnd: 56.0 },
      { text: ' // <3', cls: 'tok-comment', tStart: 56.0, tEnd: 56.2 },
    ],
  },
  {
    line: 16,
    lyric: 'How could I ever go on without you now?',
    diag: { t: 60.5, type: 'ok', text: '✓ eternal reference' },
    segments: [
      { text: '    ', cls: 'tok-var', tStart: 56.1, tEnd: 56.2 },
      { text: 'howCouldI', cls: 'tok-var', tStart: 56.2, tEnd: 57.1 },
      { text: '.', cls: 'tok-punct', tStart: 57.1, tEnd: 57.2 },
      { text: 'everGoOn', cls: 'tok-fn', tStart: 57.2, tEnd: 58.3 },
      { text: '.', cls: 'tok-punct', tStart: 58.3, tEnd: 58.4 },
      { text: 'without', cls: 'tok-fn', tStart: 58.4, tEnd: 59.2 },
      { text: '(', cls: 'tok-punct', tStart: 59.2, tEnd: 59.3 },
      { text: 'you', cls: 'tok-var', tStart: 59.3, tEnd: 59.8 },
      { text: ', ', cls: 'tok-punct', tStart: 59.8, tEnd: 59.9 },
      { text: '"now"', cls: 'tok-str', tStart: 59.9, tEnd: 60.35 },
      { text: ');', cls: 'tok-punct', tStart: 60.35, tEnd: 60.5 },
    ],
  },
  {
    line: 17,
    lyric: '♪',
    segments: [{ text: '  }', cls: 'tok-punct', tStart: 61.2, tEnd: 61.5 }],
  },

  // === VERSE 2 (1:07 - 1:17) ===
  {
    line: 18,
    lyric: 'Falling asleep, still on the phone',
    segments: [
      { text: '  ', cls: 'tok-var', tStart: 67.0, tEnd: 67.05 },
      { text: 'await ', cls: 'tok-kw', tStart: 67.05, tEnd: 67.6 },
      { text: 'fallAsleep', cls: 'tok-fn', tStart: 67.6, tEnd: 69.2 },
      { text: '({ ', cls: 'tok-punct', tStart: 69.2, tEnd: 69.4 },
      { text: 'stillOnPhone', cls: 'tok-prop', tStart: 69.4, tEnd: 71.0 },
      { text: ': ', cls: 'tok-punct', tStart: 71.0, tEnd: 71.1 },
      { text: 'true', cls: 'tok-kw', tStart: 71.1, tEnd: 71.7 },
      { text: ' });', cls: 'tok-punct', tStart: 71.7, tEnd: 71.9 },
    ],
  },
  {
    line: 19,
    lyric: "Stay on the line, rest of my life, don't let me go",
    segments: [
      { text: '  ', cls: 'tok-var', tStart: 72.1, tEnd: 72.15 },
      { text: 'stayOnTheLine', cls: 'tok-fn', tStart: 72.15, tEnd: 73.7 },
      { text: '(', cls: 'tok-punct', tStart: 73.7, tEnd: 73.8 },
      { text: '"rest of my life"', cls: 'tok-str', tStart: 73.8, tEnd: 75.5 },
      { text: '); ', cls: 'tok-punct', tStart: 75.5, tEnd: 75.7 },
      { text: "// don't let me go", cls: 'tok-comment', tStart: 75.7, tEnd: 76.8 },
    ],
  },

  // === PRE-CHORUS 2 (1:17 - 1:30) ===
  {
    line: 20,
    lyric: "'Cause, baby, that's my worst fear",
    segments: [
      { text: '  ', cls: 'tok-var', tStart: 77.0, tEnd: 77.05 },
      { text: 'const ', cls: 'tok-kw', tStart: 77.05, tEnd: 77.45 },
      { text: 'worstFear', cls: 'tok-var', tStart: 77.45, tEnd: 78.2 },
      { text: ' = ', cls: 'tok-punct', tStart: 78.2, tEnd: 78.3 },
      { text: 'new ', cls: 'tok-kw', tStart: 78.3, tEnd: 78.55 },
      { text: 'Error', cls: 'tok-type', tStart: 78.55, tEnd: 78.9 },
      { text: '("losing you");', cls: 'tok-str', tStart: 78.9, tEnd: 79.4 },
    ],
  },
  {
    line: 21,
    lyric: "Hope this doesn't sound weird",
    segments: [
      { text: '  ', cls: 'tok-var', tStart: 79.45, tEnd: 79.5 },
      { text: "// hope this doesn't sound weird", cls: 'tok-comment', tStart: 79.5, tEnd: 81.6 },
    ],
  },
  {
    line: 22,
    lyric: 'I just got this feeling if you ever moved on',
    segments: [
      { text: '  ', cls: 'tok-var', tStart: 81.8, tEnd: 81.85 },
      { text: 'if ', cls: 'tok-kw', tStart: 81.85, tEnd: 82.2 },
      { text: '(', cls: 'tok-punct', tStart: 82.2, tEnd: 82.3 },
      { text: 'you', cls: 'tok-var', tStart: 82.3, tEnd: 82.8 },
      { text: '.', cls: 'tok-punct', tStart: 82.8, tEnd: 82.85 },
      { text: 'everMovedOn', cls: 'tok-prop', tStart: 82.85, tEnd: 84.7 },
      { text: ') {', cls: 'tok-punct', tStart: 84.7, tEnd: 84.9 },
    ],
  },
  {
    line: 23,
    lyric: "I'd still wanna stay here",
    diag: { t: 88.2, type: 'ok', text: '✓ staying right here' },
    segments: [
      { text: '    ', cls: 'tok-var', tStart: 85.1, tEnd: 85.15 },
      { text: 'await ', cls: 'tok-kw', tStart: 85.15, tEnd: 85.6 },
      { text: 'i', cls: 'tok-var', tStart: 85.6, tEnd: 85.9 },
      { text: '.', cls: 'tok-punct', tStart: 85.9, tEnd: 85.95 },
      { text: 'stillWanna', cls: 'tok-prop', tStart: 85.95, tEnd: 87.0 },
      { text: '.', cls: 'tok-punct', tStart: 87.0, tEnd: 87.05 },
      { text: 'stayHere', cls: 'tok-fn', tStart: 87.05, tEnd: 88.0 },
      { text: '(); }', cls: 'tok-punct', tStart: 88.0, tEnd: 88.2 },
    ],
  },

  // === CHORUS 2 (1:30 - 1:49) ===
  {
    line: 24,
    lyric: "I'm, I'm stuck on you, whoa",
    segments: [
      { text: '  ', cls: 'tok-var', tStart: 90.0, tEnd: 90.1 },
      { text: 'i', cls: 'tok-var', tStart: 90.1, tEnd: 90.6 },
      { text: '.', cls: 'tok-punct', tStart: 90.6, tEnd: 90.7 },
      { text: 'am', cls: 'tok-prop', tStart: 90.7, tEnd: 91.3 },
      { text: '.', cls: 'tok-punct', tStart: 91.3, tEnd: 91.4 },
      { text: 'stuckOn', cls: 'tok-fn', tStart: 91.4, tEnd: 92.8 },
      { text: '(', cls: 'tok-punct', tStart: 92.8, tEnd: 92.9 },
      { text: 'you', cls: 'tok-var', tStart: 92.9, tEnd: 93.9 },
      { text: '); ', cls: 'tok-punct', tStart: 93.9, tEnd: 94.1 },
      { text: '// whoa', cls: 'tok-comment', tStart: 94.1, tEnd: 94.5 },
    ],
  },
  {
    line: 25,
    lyric: "I'm, I'm stuck on you, whoa",
    segments: [
      { text: '  ', cls: 'tok-var', tStart: 94.7, tEnd: 94.8 },
      { text: 'i', cls: 'tok-var', tStart: 94.8, tEnd: 95.4 },
      { text: '.', cls: 'tok-punct', tStart: 95.4, tEnd: 95.5 },
      { text: 'am', cls: 'tok-prop', tStart: 95.5, tEnd: 96.2 },
      { text: '.', cls: 'tok-punct', tStart: 96.2, tEnd: 96.3 },
      { text: 'stuckOn', cls: 'tok-fn', tStart: 96.3, tEnd: 97.6 },
      { text: '(', cls: 'tok-punct', tStart: 97.6, tEnd: 97.7 },
      { text: 'you', cls: 'tok-var', tStart: 97.7, tEnd: 98.8 },
      { text: '); ', cls: 'tok-punct', tStart: 98.8, tEnd: 99.0 },
      { text: '// whoa', cls: 'tok-comment', tStart: 99.0, tEnd: 99.3 },
    ],
  },
  {
    line: 26,
    lyric: "I'm, I'm stuck on you",
    segments: [
      { text: '  ', cls: 'tok-var', tStart: 99.4, tEnd: 99.5 },
      { text: 'i', cls: 'tok-var', tStart: 99.5, tEnd: 100.1 },
      { text: '.', cls: 'tok-punct', tStart: 100.1, tEnd: 100.2 },
      { text: 'am', cls: 'tok-prop', tStart: 100.2, tEnd: 100.9 },
      { text: '.', cls: 'tok-punct', tStart: 100.9, tEnd: 101.0 },
      { text: 'stuckOn', cls: 'tok-fn', tStart: 101.0, tEnd: 102.2 },
      { text: '(', cls: 'tok-punct', tStart: 102.2, tEnd: 102.3 },
      { text: 'you', cls: 'tok-var', tStart: 102.3, tEnd: 102.9 },
      { text: ');', cls: 'tok-punct', tStart: 102.9, tEnd: 103.05 },
    ],
  },
  {
    line: 27,
    lyric: 'How could I ever go on without you now?',
    diag: { t: 107.8, type: 'err', text: '! Uncaught: cannot go on' },
    segments: [
      { text: '  ', cls: 'tok-var', tStart: 103.1, tEnd: 103.2 },
      { text: 'throw new ', cls: 'tok-kw', tStart: 103.2, tEnd: 104.2 },
      { text: 'Error', cls: 'tok-type', tStart: 104.2, tEnd: 104.9 },
      { text: '("go on without you now?");', cls: 'tok-str', tStart: 104.9, tEnd: 107.7 },
    ],
  },

  // === BRIDGE (1:49 - 2:09.5) ===
  {
    line: 28,
    lyric: 'Even if your love runs dry',
    segments: [
      { text: '  ', cls: 'tok-var', tStart: 109.0, tEnd: 109.05 },
      { text: 'if ', cls: 'tok-kw', tStart: 109.05, tEnd: 109.35 },
      { text: '(', cls: 'tok-punct', tStart: 109.35, tEnd: 109.4 },
      { text: 'your', cls: 'tok-var', tStart: 109.4, tEnd: 109.8 },
      { text: '.', cls: 'tok-punct', tStart: 109.8, tEnd: 109.85 },
      { text: 'love', cls: 'tok-prop', tStart: 109.85, tEnd: 110.3 },
      { text: '.', cls: 'tok-punct', tStart: 110.3, tEnd: 110.35 },
      { text: 'runsDry', cls: 'tok-prop', tStart: 110.35, tEnd: 111.3 },
      { text: ') {', cls: 'tok-punct', tStart: 111.3, tEnd: 111.5 },
    ],
  },
  {
    line: 29,
    lyric: 'I will never say goodbye',
    segments: [
      { text: '    ', cls: 'tok-var', tStart: 111.6, tEnd: 111.65 },
      { text: 'i', cls: 'tok-var', tStart: 111.65, tEnd: 111.95 },
      { text: '.', cls: 'tok-punct', tStart: 111.95, tEnd: 112.0 },
      { text: 'willNever', cls: 'tok-prop', tStart: 112.0, tEnd: 112.7 },
      { text: '.', cls: 'tok-punct', tStart: 112.7, tEnd: 112.75 },
      { text: 'say', cls: 'tok-fn', tStart: 112.75, tEnd: 113.1 },
      { text: '("goodbye");', cls: 'tok-str', tStart: 113.1, tEnd: 113.8 },
    ],
  },
  {
    line: 30,
    lyric: 'I could never change my mind',
    segments: [
      { text: '    ', cls: 'tok-var', tStart: 113.9, tEnd: 113.95 },
      { text: 'i', cls: 'tok-var', tStart: 113.95, tEnd: 114.25 },
      { text: '.', cls: 'tok-punct', tStart: 114.25, tEnd: 114.3 },
      { text: 'couldNever', cls: 'tok-prop', tStart: 114.3, tEnd: 115.05 },
      { text: '.', cls: 'tok-punct', tStart: 115.05, tEnd: 115.1 },
      { text: 'change', cls: 'tok-fn', tStart: 115.1, tEnd: 115.6 },
      { text: '(my.mind);', cls: 'tok-var', tStart: 115.6, tEnd: 116.15 },
    ],
  },
  {
    line: 31,
    lyric: "I won't ever leave your side",
    segments: [
      { text: '    ', cls: 'tok-var', tStart: 116.25, tEnd: 116.3 },
      { text: 'i', cls: 'tok-var', tStart: 116.3, tEnd: 116.6 },
      { text: '.', cls: 'tok-punct', tStart: 116.6, tEnd: 116.65 },
      { text: 'wontEver', cls: 'tok-prop', tStart: 116.65, tEnd: 117.35 },
      { text: '.', cls: 'tok-punct', tStart: 117.35, tEnd: 117.4 },
      { text: 'leave', cls: 'tok-fn', tStart: 117.4, tEnd: 117.85 },
      { text: '(your.side);', cls: 'tok-var', tStart: 117.85, tEnd: 118.45 },
    ],
  },
  {
    line: 32,
    lyric: 'Even if your love runs dry',
    segments: [
      { text: '    ', cls: 'tok-var', tStart: 118.55, tEnd: 118.6 },
      { text: '// even if your love runs dry', cls: 'tok-comment', tStart: 118.6, tEnd: 120.8 },
    ],
  },
  {
    line: 33,
    lyric: 'I will never say goodbye',
    segments: [
      { text: '    ', cls: 'tok-var', tStart: 121.0, tEnd: 121.05 },
      { text: 'promise', cls: 'tok-var', tStart: 121.05, tEnd: 121.75 },
      { text: '.', cls: 'tok-punct', tStart: 121.75, tEnd: 121.8 },
      { text: 'keep', cls: 'tok-fn', tStart: 121.8, tEnd: 122.25 },
      { text: '("never say goodbye");', cls: 'tok-str', tStart: 122.25, tEnd: 123.25 },
    ],
  },
  {
    line: 34,
    lyric: 'I could never change my mind',
    segments: [
      { text: '    ', cls: 'tok-var', tStart: 123.35, tEnd: 123.4 },
      { text: 'Object', cls: 'tok-type', tStart: 123.4, tEnd: 124.0 },
      { text: '.', cls: 'tok-punct', tStart: 124.0, tEnd: 124.05 },
      { text: 'freeze', cls: 'tok-fn', tStart: 124.05, tEnd: 124.65 },
      { text: '(my.mind);', cls: 'tok-var', tStart: 124.65, tEnd: 125.6 },
    ],
  },
  {
    line: 35,
    lyric: "I won't ever leave your side",
    diag: { t: 128.6, type: 'ok', text: '✓ promise locked' },
    segments: [
      { text: '    ', cls: 'tok-var', tStart: 125.7, tEnd: 125.75 },
      { text: 'await ', cls: 'tok-kw', tStart: 125.75, tEnd: 126.25 },
      { text: 'stayBy', cls: 'tok-fn', tStart: 126.25, tEnd: 126.9 },
      { text: '(your.side, ', cls: 'tok-var', tStart: 126.9, tEnd: 127.7 },
      { text: 'Infinity', cls: 'tok-num', tStart: 127.7, tEnd: 128.35 },
      { text: '); }', cls: 'tok-punct', tStart: 128.35, tEnd: 128.55 },
    ],
  },

  // === CHORUS 3 (2:09.5 - 2:28) ===
  {
    line: 36,
    lyric: "I'm, I'm stuck on you, whoa",
    segments: [
      { text: '  ', cls: 'tok-var', tStart: 129.5, tEnd: 129.6 },
      { text: 'while ', cls: 'tok-kw', tStart: 129.6, tEnd: 130.1 },
      { text: '(forever) {', cls: 'tok-punct', tStart: 130.1, tEnd: 130.7 },
      { text: ' i.am.stuckOn(you); ', cls: 'tok-fn', tStart: 130.7, tEnd: 133.6 },
      { text: '}', cls: 'tok-punct', tStart: 133.6, tEnd: 134.0 },
    ],
  },
  {
    line: 37,
    lyric: "I'm, I'm stuck on you, whoa",
    segments: [
      { text: '  ', cls: 'tok-var', tStart: 134.25, tEnd: 134.35 },
      { text: 'i', cls: 'tok-var', tStart: 134.35, tEnd: 134.9 },
      { text: '.', cls: 'tok-punct', tStart: 134.9, tEnd: 135.0 },
      { text: 'am', cls: 'tok-prop', tStart: 135.0, tEnd: 135.7 },
      { text: '.', cls: 'tok-punct', tStart: 135.7, tEnd: 135.8 },
      { text: 'stuckOn', cls: 'tok-fn', tStart: 135.8, tEnd: 137.2 },
      { text: '(', cls: 'tok-punct', tStart: 137.2, tEnd: 137.3 },
      { text: 'you', cls: 'tok-var', tStart: 137.3, tEnd: 138.3 },
      { text: '); ', cls: 'tok-punct', tStart: 138.3, tEnd: 138.5 },
      { text: '// whoa', cls: 'tok-comment', tStart: 138.5, tEnd: 138.8 },
    ],
  },
  {
    line: 38,
    lyric: "I'm, I'm stuck on you",
    segments: [
      { text: '  ', cls: 'tok-var', tStart: 138.9, tEnd: 139.0 },
      { text: 'i', cls: 'tok-var', tStart: 139.0, tEnd: 139.6 },
      { text: '.', cls: 'tok-punct', tStart: 139.6, tEnd: 139.7 },
      { text: 'am', cls: 'tok-prop', tStart: 139.7, tEnd: 140.4 },
      { text: '.', cls: 'tok-punct', tStart: 140.4, tEnd: 140.5 },
      { text: 'stuckOn', cls: 'tok-fn', tStart: 140.5, tEnd: 141.7 },
      { text: '(', cls: 'tok-punct', tStart: 141.7, tEnd: 141.8 },
      { text: 'you', cls: 'tok-var', tStart: 141.8, tEnd: 142.3 },
      { text: ');', cls: 'tok-punct', tStart: 142.3, tEnd: 142.45 },
    ],
  },
  {
    line: 39,
    lyric: 'How could I ever go on without you now?',
    segments: [
      { text: '  ', cls: 'tok-var', tStart: 142.5, tEnd: 142.6 },
      { text: 'howCouldI', cls: 'tok-var', tStart: 142.6, tEnd: 143.7 },
      { text: '.', cls: 'tok-punct', tStart: 143.7, tEnd: 143.8 },
      { text: 'everGoOn', cls: 'tok-fn', tStart: 143.8, tEnd: 145.1 },
      { text: '.', cls: 'tok-punct', tStart: 145.1, tEnd: 145.2 },
      { text: 'without', cls: 'tok-fn', tStart: 145.2, tEnd: 146.1 },
      { text: '(you, "now");', cls: 'tok-str', tStart: 146.1, tEnd: 147.5 },
    ],
  },

  // === OUTRO (2:28 - 3:03) ===
  {
    line: 40,
    lyric: 'I, I go on without you now',
    segments: [
      { text: '  ', cls: 'tok-var', tStart: 148.0, tEnd: 148.1 },
      { text: 'try ', cls: 'tok-kw', tStart: 148.1, tEnd: 148.7 },
      { text: '{ ', cls: 'tok-punct', tStart: 148.7, tEnd: 148.9 },
      { text: 'goOn', cls: 'tok-var', tStart: 148.9, tEnd: 149.8 },
      { text: '.', cls: 'tok-punct', tStart: 149.8, tEnd: 149.9 },
      { text: 'without', cls: 'tok-fn', tStart: 149.9, tEnd: 151.0 },
      { text: '(you, "now"); }', cls: 'tok-str', tStart: 151.0, tEnd: 152.4 },
    ],
  },
  {
    line: 41,
    lyric: 'I, I go on without you now',
    segments: [
      { text: '  ', cls: 'tok-var', tStart: 152.7, tEnd: 152.8 },
      { text: 'catch ', cls: 'tok-kw', tStart: 152.8, tEnd: 153.6 },
      { text: '(heartbreak) { ', cls: 'tok-var', tStart: 153.6, tEnd: 155.1 },
      { text: 'return ', cls: 'tok-kw', tStart: 155.1, tEnd: 155.8 },
      { text: 'i.am.stuckOn(you); }', cls: 'tok-fn', tStart: 155.8, tEnd: 157.2 },
    ],
  },
  {
    line: 42,
    lyric: 'I, I go on without you',
    segments: [
      { text: '  ', cls: 'tok-var', tStart: 157.4, tEnd: 157.5 },
      { text: '// I, I go on without you...', cls: 'tok-comment', tStart: 157.5, tEnd: 161.2 },
    ],
  },
  {
    line: 43,
    lyric: 'How could I ever go on without you now?',
    diag: { t: 166.5, type: 'ok', text: '✓ still stuck on you' },
    segments: [
      { text: '  ', cls: 'tok-var', tStart: 161.5, tEnd: 161.6 },
      { text: 'return ', cls: 'tok-kw', tStart: 161.6, tEnd: 162.4 },
      { text: 'i', cls: 'tok-var', tStart: 162.4, tEnd: 162.8 },
      { text: '.', cls: 'tok-punct', tStart: 162.8, tEnd: 162.9 },
      { text: 'am', cls: 'tok-prop', tStart: 162.9, tEnd: 163.5 },
      { text: '.', cls: 'tok-punct', tStart: 163.5, tEnd: 163.6 },
      { text: 'stuckOn', cls: 'tok-fn', tStart: 163.6, tEnd: 165.0 },
      { text: '(you);', cls: 'tok-var', tStart: 165.0, tEnd: 166.2 },
    ],
  },
  {
    line: 44,
    lyric: '♪',
    segments: [{ text: '}', cls: 'tok-punct', tStart: 167.0, tEnd: 167.5 }],
  },
];

// Terminal events synced across the full 3-minute song
const TERMINAL_EVENTS = [
  { t: 0.5, html: `<span class="term-prompt" data-user></span> <span class="term-path">~/LANY (main*)</span> $ bun run stuckOnYou.ts` },
  { t: 11.0, html: `<span class="term-info">info</span>  [0:11] Verse 1 · Take a deep breath, drive around town...` },
  { t: 31.0, html: `<span class="term-info">info</span>  [0:31] Pre-Chorus · Stayed home for the summer` },
  { t: 46.5, html: `<span class="term-err">err</span>   [0:46] ReferenceError: cannot detach reference "you"` },
  { t: 60.5, html: `<span class="term-ok">✓</span>     [1:00] Chorus 1 resolved · eternal reference` },
  { t: 67.0, html: `<span class="term-info">info</span>  [1:07] Verse 2 · Falling asleep, still on the phone...` },
  { t: 90.0, html: `<span class="term-warn">warn</span>  [1:30] Chorus 2 · infinite loop detected in stuckOn(you)` },
  { t: 109.0, html: `<span class="term-info">info</span>  [1:49] Bridge · Even if your love runs dry...` },
  { t: 128.6, html: `<span class="term-ok">✓</span>     [2:08] Object.freeze(my.mind) · promise locked` },
  { t: 148.0, html: `<span class="term-info">info</span>  [2:28] Outro · How could I ever go on without you now?` },
  { t: 167.5, html: `<span class="term-ok">✓ compiled in 3m 03s · Still stuck on you</span>` },
];

// DOM Elements
const app = document.getElementById('app');
const hud = document.getElementById('hud');
const playBtn = document.getElementById('playBtn');
const restartBtn = document.getElementById('restartBtn');
const ratioBtn = document.getElementById('ratioBtn');
const hideHudBtn = document.getElementById('hideHudBtn');
const recordBtn = document.getElementById('recordBtn');
const audioInput = document.getElementById('audioInput');
const usernameInput = document.getElementById('usernameInput');
const timeDisplay = document.getElementById('timeDisplay');
const seekBar = document.getElementById('seekBar');
const audioEl = document.getElementById('audioEl');

const stage = document.getElementById('stage');
const cameraRig = document.getElementById('cameraRig');
const gutter = document.getElementById('gutter');
const linesContainer = document.getElementById('linesContainer');
const linesList = document.getElementById('linesList');
const caret = document.getElementById('caret');
const autocomplete = document.getElementById('autocomplete');
const terminalBody = document.getElementById('terminalBody');
const lyricPill = document.getElementById('lyricPill');

const statusUser = document.getElementById('statusUser');
const statusLn = document.getElementById('statusLn');
const statusCol = document.getElementById('statusCol');
const secondaryTabName = document.getElementById('secondaryTabName');

// State
let isPlaying = false;
let elapsed = 0; // seconds from CLIP_START
let lastFrameTime = performance.now();
let lastTerminalKey = '';
let lastLyricText = '';
let lyricFadeTimer = null;
let mediaRecorder = null;
let recordedChunks = [];

// Smooth camera state (landscape default)
const cam = {
  x: 0,
  y: 0,
  scale: 1.05,
  rotX: 3.5,
  rotY: -5.0,
  rotZ: -0.6,
};

// Initialize Gutter & Lines
function initEditorDOM() {
  gutter.innerHTML = '';
  linesList.innerHTML = '';
  CODE_LINES.forEach((l) => {
    const g = document.createElement('div');
    g.className = 'gutter-line';
    g.textContent = String(l.line).padStart(2, '0');
    gutter.appendChild(g);

    const row = document.createElement('div');
    row.className = 'code-line';
    row.dataset.line = l.line;
    linesList.appendChild(row);
  });
}

// Compute typed state at relative time `t`
function renderAtTime(t) {
  let activeLineIdx = 0;
  let activeCol = 1;
  let currentLyric = '♪';

  CODE_LINES.forEach((lineObj, idx) => {
    const rowEl = linesList.children[idx];
    const gutterEl = gutter.children[idx];

    let lineStarted = false;
    let lineChars = 0;
    const parts = [];

    lineObj.segments.forEach((seg) => {
      if (t < seg.tStart) return;
      lineStarted = true;
      const progress = seg.tEnd === seg.tStart
        ? 1
        : Math.min(1, Math.max(0, (t - seg.tStart) / (seg.tEnd - seg.tStart)));
      const charCount = Math.floor(progress * seg.text.length);
      if (charCount > 0) {
        parts.push({ cls: seg.cls, text: seg.text.slice(0, charCount) });
        lineChars += charCount;
      }
    });

    const showDiag = Boolean(lineObj.diag && t >= lineObj.diag.t);
    const renderKey = `${lineChars}|${showDiag ? 1 : 0}`;

    if (rowEl.dataset.renderKey !== renderKey) {
      rowEl.dataset.renderKey = renderKey;
      rowEl.innerHTML = '';
      parts.forEach((p) => {
        const span = document.createElement('span');
        span.className = p.cls;
        span.textContent = p.text;
        rowEl.appendChild(span);
      });
      if (showDiag) {
        const pill = document.createElement('span');
        pill.className = `diag-pill ${lineObj.diag.type}`;
        pill.textContent = lineObj.diag.text;
        rowEl.appendChild(pill);
      }
    }

    rowEl.classList.remove('active-line');
    gutterEl.classList.remove('active');

    if (lineStarted) {
      activeLineIdx = idx;
      activeCol = lineChars + 1;
      if (lineObj.lyric) currentLyric = lineObj.lyric;
    }
  });

  // Mark active line
  const activeRow = linesList.children[activeLineIdx];
  const activeGutter = gutter.children[activeLineIdx];
  if (activeRow) activeRow.classList.add('active-line');
  if (activeGutter) activeGutter.classList.add('active');

  // Auto-scroll editor vertically so active line stays comfortably inside the 450px viewport
  const lineHeight = 30;
  const visibleLines = 13;
  const maxScrollLines = Math.max(0, CODE_LINES.length - visibleLines);
  const scrollLines = Math.min(maxScrollLines, Math.max(0, activeLineIdx - 7));
  const scrollY = scrollLines * lineHeight;
  linesContainer.style.transform = `translateY(${-scrollY}px)`;
  gutter.style.transform = `translateY(${-scrollY}px)`;

  // Measure exact caret position from the rendered token spans inside activeRow
  let caretX = 0;
  let caretY = activeLineIdx * lineHeight + 4;
  if (activeRow) {
    caretY = activeRow.offsetTop + 4;
    const tokSpans = activeRow.querySelectorAll('span:not(.diag-pill)');
    if (tokSpans.length > 0) {
      const lastSpan = tokSpans[tokSpans.length - 1];
      caretX = lastSpan.offsetLeft + lastSpan.offsetWidth;
    }
  }
  caret.style.left = `${caretX}px`;
  caret.style.top = `${caretY}px`;

  statusLn.textContent = activeLineIdx + 1;
  statusCol.textContent = activeCol;

  // Smooth lyric pill fade transition
  if (currentLyric !== lastLyricText) {
    lastLyricText = currentLyric;
    lyricPill.classList.add('fading');
    clearTimeout(lyricFadeTimer);
    lyricFadeTimer = setTimeout(() => {
      lyricPill.textContent = currentLyric;
      lyricPill.classList.remove('fading');
    }, 140);
  }

  // Section mood transitions (Chorus / Bridge glow & border)
  const inChorus =
    (t >= 42.5 && t <= 61.0) ||
    (t >= 90.0 && t <= 108.0) ||
    (t >= 129.5 && t <= 147.5);
  const inBridge = t >= 109.0 && t < 129.5;
  if (stage) {
    stage.classList.toggle('in-chorus', inChorus);
    stage.classList.toggle('in-bridge', inBridge);
  }

  // Autocomplete popup during Chorus 1 line 13 ("stuckOn") between 43.9s and 45.3s
  if (t >= 43.9 && t <= 45.3) {
    autocomplete.classList.remove('hidden');
    autocomplete.style.left = `${Math.max(20, caretX - 30)}px`;
    autocomplete.style.top = `${caretY + 26}px`;
  } else {
    autocomplete.classList.add('hidden');
  }

  // Terminal events (keep latest 5 lines, only re-render when changed)
  const user = usernameInput.value.trim() || 'lany.dev';
  const visibleEvents = TERMINAL_EVENTS.filter((ev) => t >= ev.t).slice(-5);
  const terminalKey = `${user}:${visibleEvents.map((e) => e.t).join(',')}`;
  if (terminalKey !== lastTerminalKey) {
    lastTerminalKey = terminalKey;
    terminalBody.innerHTML = '';
    visibleEvents.forEach((ev) => {
      const div = document.createElement('div');
      div.className = 'term-line';
      div.innerHTML = ev.html;
      const userSpan = div.querySelector('[data-user]');
      if (userSpan) userSpan.textContent = user;
      terminalBody.appendChild(div);
    });
  }

  // Update Camera Target (using viewport-relative Y)
  updateCamera(t, caretX, caretY - scrollY);
}

function lerp(a, b, f) {
  return a + (b - a) * f;
}

function updateCamera(t, caretX, caretY) {
  const isLandscape = app.classList.contains('ratio-16-9');

  let targetScale = isLandscape ? 1.06 : 0.72;
  let targetX = isLandscape ? Math.max(-70, Math.min(70, 140 - caretX * 0.35)) : 120 - caretX * 0.45;
  let targetY = isLandscape ? Math.max(-35, Math.min(35, 90 - caretY * 0.35)) : 80 - caretY * 0.45;
  let targetRotX = 3.5;
  let targetRotY = -5.5 + Math.sin(t * 0.35) * 2.2;
  let targetRotZ = -0.6;

  // Subtle focus-in during Choruses (0:42-1:01, 1:30-1:48, 2:09-2:27)
  const inChorus =
    (t >= 42.5 && t <= 61.0) ||
    (t >= 90.0 && t <= 108.0) ||
    (t >= 129.5 && t <= 147.5);

  if (t >= 166.5 || (t >= 61.5 && t <= 66.8)) {
    // Wide cinematic reveal on Chorus 1 end & Outro
    targetScale = isLandscape ? 0.94 : 0.6;
    targetX = 0;
    targetY = -10;
    targetRotX = 1.5;
    targetRotY = -2.5;
    targetRotZ = 0;
  } else if (inChorus) {
    targetScale = isLandscape ? 1.15 : 0.85;
    targetX = isLandscape ? Math.max(-85, Math.min(85, 160 - caretX * 0.4)) : 140 - caretX * 0.55;
    targetY = isLandscape ? Math.max(-45, Math.min(45, 110 - caretY * 0.4)) : 95 - caretY * 0.55;
    targetRotX = 4.2;
    targetRotY = -6.5 + Math.sin(t * 0.5) * 2.5;
  }

  cam.x = lerp(cam.x, targetX, 0.07);
  cam.y = lerp(cam.y, targetY, 0.07);
  cam.scale = lerp(cam.scale, targetScale, 0.06);
  cam.rotX = lerp(cam.rotX, targetRotX, 0.05);
  cam.rotY = lerp(cam.rotY, targetRotY, 0.05);
  cam.rotZ = lerp(cam.rotZ, targetRotZ, 0.05);

  cameraRig.style.transform = `
    scale(${cam.scale.toFixed(4)})
    rotateX(${cam.rotX.toFixed(2)}deg)
    rotateY(${cam.rotY.toFixed(2)}deg)
    rotateZ(${cam.rotZ.toFixed(2)}deg)
    translate3d(${cam.x.toFixed(1)}px, ${cam.y.toFixed(1)}px, 0)
  `;
}

function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = (sec % 60).toFixed(1).padStart(4, '0');
  return `${String(m).padStart(2, '0')}:${s}`;
}

function tick(now) {
  const dt = (now - lastFrameTime) / 1000;
  lastFrameTime = now;

  if (isPlaying) {
    if (audioEl.readyState >= 2 && !audioEl.paused) {
      elapsed = Math.max(0, audioEl.currentTime - CLIP_START);
    } else {
      elapsed += dt;
    }

    if (CLIP_START + elapsed >= CLIP_END) {
      pause();
    }
  }

  timeDisplay.textContent = formatTime(CLIP_START + elapsed);
  if (document.activeElement !== seekBar) {
    seekBar.value = elapsed.toFixed(1);
  }
  renderAtTime(elapsed);
  requestAnimationFrame(tick);
}

function play() {
  isPlaying = true;
  playBtn.textContent = '⏸ Pause';
  if (audioEl.src) {
    audioEl.currentTime = CLIP_START + elapsed;
    audioEl.play().catch(() => {});
  }
}

function pause() {
  isPlaying = false;
  playBtn.textContent = '▶ Play';
  audioEl.pause();
}

function restart() {
  elapsed = 0;
  audioEl.currentTime = CLIP_START;
  play();
}

// Sync duration when MP3 metadata loads
audioEl.addEventListener('loadedmetadata', () => {
  if (Number.isFinite(audioEl.duration) && audioEl.duration > 0) {
    CLIP_END = audioEl.duration;
    seekBar.max = audioEl.duration.toFixed(1);
  }
});

// Event Listeners
playBtn.addEventListener('click', () => (isPlaying ? pause() : play()));
restartBtn.addEventListener('click', restart);

seekBar.addEventListener('input', () => {
  elapsed = parseFloat(seekBar.value) || 0;
  if (audioEl.readyState >= 1) {
    audioEl.currentTime = CLIP_START + elapsed;
  }
  renderAtTime(elapsed);
});

ratioBtn.addEventListener('click', () => {
  const is916 = app.classList.toggle('ratio-9-16');
  app.classList.toggle('ratio-16-9', !is916);
  ratioBtn.textContent = is916 ? '9:16 TikTok' : '16:9 Wide';
});

hideHudBtn.addEventListener('click', () => hud.classList.toggle('hidden'));
window.addEventListener('keydown', (e) => {
  if (e.key.toLowerCase() === 'h' && document.activeElement !== usernameInput) {
    hud.classList.toggle('hidden');
  }
  if (e.code === 'Space' && document.activeElement !== usernameInput) {
    e.preventDefault();
    isPlaying ? pause() : play();
  }
});

usernameInput.addEventListener('input', () => {
  const val = usernameInput.value.trim() || 'lany.dev';
  statusUser.textContent = val;
  secondaryTabName.textContent = `${val}.d.ts`;
});

audioInput.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;
  audioEl.src = URL.createObjectURL(file);
  restart();
});

// Tab + Audio Capture Recorder (.webm)
recordBtn.addEventListener('click', async () => {
  if (mediaRecorder && mediaRecorder.state === 'recording') {
    mediaRecorder.stop();
    return;
  }
  try {
    const stream = await navigator.mediaDevices.getDisplayMedia({
      video: { frameRate: 60 },
      audio: true,
      preferCurrentTab: true,
    });
    recordedChunks = [];
    mediaRecorder = new MediaRecorder(stream, { mimeType: 'video/webm;codecs=vp9,opus' });
    mediaRecorder.ondataavailable = (e) => {
      if (e.data.size > 0) recordedChunks.push(e.data);
    };
    mediaRecorder.onstop = () => {
      stream.getTracks().forEach((tr) => tr.stop());
      const blob = new Blob(recordedChunks, { type: 'video/webm' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'stuck-lany-code-landscape.webm';
      a.click();
      recordBtn.classList.remove('recording');
      recordBtn.textContent = '● Record';
    };
    mediaRecorder.start();
    recordBtn.classList.add('recording');
    recordBtn.textContent = '■ Stop Rec';
    hud.classList.add('hidden');
    restart();
  } catch {
    // User cancelled screen capture
  }
});

initEditorDOM();
renderAtTime(0);
requestAnimationFrame(tick);
