// Rules for the playable boards on the classics game pages. They follow the games themselves:
// scoring from RobbeW/latijn_wordle src/Game.vue, moves and winning lines from RobbeW/rota index.html.

export type LetterState = "correct" | "present" | "absent";

/** Two guesses are already on the board. Together they leave the visitor one word to find. Never use a launch-mark word (VERBA, ΛΟΓΟΣ). */
export const wordBoards = {
  latin: { lang: "la", answer: "OCULI", guesses: ["FILIA", "LOCUS"] },
  greek: { lang: "grc", answer: "ΔΗΜΟΣ", guesses: ["ΝΟΜΟΣ", "ΗΔΕΩΣ"] }
} as const;

export function score(guess: string, answer: string): LetterState[] {
  const left = [...answer];
  const states: LetterState[] = [...guess].map(() => "absent");
  // Exact hits claim their letter first, so a double letter is never counted twice.
  [...guess].forEach((letter, i) => {
    if (answer[i] === letter) { states[i] = "correct"; left[i] = ""; }
  });
  [...guess].forEach((letter, i) => {
    const at = left.indexOf(letter);
    if (states[i] === "absent" && at >= 0) { states[i] = "present"; left[at] = ""; }
  });
  return states;
}

/** Best state per letter, in the order the letters appeared: the keys under the board. */
export function keyStates(guesses: readonly string[], answer: string) {
  const rank = { absent: 0, present: 1, correct: 2 };
  const keys = new Map<string, LetterState>();
  for (const guess of guesses) score(guess, answer).forEach((state, i) => {
    const known = keys.get(guess[i]);
    if (!known || rank[state] > rank[known]) keys.set(guess[i], state);
  });
  return keys;
}

export const normalise = (key: string) =>
  key.normalize("NFD").replace(/\p{M}/gu, "").toUpperCase().replace("ς", "Σ");

// Points 0–7 run clockwise around the wheel from the top; 8 is the centre.
export const centre = 8;
export type Side = "you" | "them";
export type Position = Record<Side, number[]>;

export const neighbours = (point: number) =>
  point === centre ? [0, 1, 2, 3, 4, 5, 6, 7] : [(point + 1) % 8, (point + 7) % 8, centre];
export const isFree = (position: Position, point: number) => !position.you.includes(point) && !position.them.includes(point);
export const targets = (position: Position, from: number) => neighbours(from).filter(point => isFree(position, point));
export const hasWon = (pieces: number[]) =>
  pieces.includes(centre) && pieces.some(point => point !== centre && pieces.includes((point + 4) % 8));

/** Without `from` a new piece is placed. Once a side has three pieces, it slides one instead. */
export type Move = { from?: number; to: number };
export const moves = (position: Position, side: Side): Move[] => position[side].length < 3
  ? [0, 1, 2, 3, 4, 5, 6, 7, 8].filter(to => isFree(position, to)).map(to => ({ to }))
  : position[side].flatMap(from => targets(position, from).map(to => ({ from, to })));
export const play = (position: Position, side: Side, { from, to }: Move): Position => ({
  ...position, [side]: from === undefined ? [...position[side], to] : position[side].map(point => point === from ? to : point)
});
const canWin = (position: Position, side: Side) => moves(position, side).some(move => hasWon(play(position, side, move)[side]));

/**
 * The computer opponent follows three rules and looks one turn ahead. It does not learn.
 * 1. Win if you can. 2. Leave the other player no winning move. 3. Take the centre, or pick a free spot.
 * Simulated: a player who thinks one move ahead beats it in about four games out of five. Careless play loses.
 */
export type Reason = "win" | "block" | "centre" | "free";
export function choose(position: Position, random = Math.random): { move: Move; reason: Reason } | undefined {
  const options = moves(position, "them").map(move => ({ move, next: play(position, "them", move) }));
  if (!options.length) return;
  const win = options.find(({ next }) => hasWon(next.them));
  if (win) return { move: win.move, reason: "win" };
  const safe = options.filter(({ next }) => !canWin(next, "you"));
  const pool = safe.length ? safe : options;
  const central = pool.filter(({ next }) => next.them.includes(centre));
  const picks = central.length ? central : pool;
  const { move } = picks[Math.floor(random() * picks.length)];
  const reason = move.to === centre ? "centre" : safe.length && canWin(position, "you") ? "block" : "free";
  return { move, reason };
}
