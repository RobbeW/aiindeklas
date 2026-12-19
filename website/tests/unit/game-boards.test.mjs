import test from "node:test";
import assert from "node:assert/strict";
import { choose, hasWon, keyStates, moves, normalise, play, score, wordBoards } from "../../src/data/game-boards.ts";
import { classicGames } from "../../src/data/classic-games.ts";

test("letters score as in the Wordle games, double letters included", () => {
  assert.deepEqual(score("FILIA", "OCULI"), ["absent", "present", "present", "absent", "absent"]);
  assert.deepEqual(score("LOCUS", "OCULI"), ["present", "present", "present", "present", "absent"]);
  assert.deepEqual(score("ΝΟΜΟΣ", "ΔΗΜΟΣ"), ["absent", "absent", "correct", "correct", "correct"]);
  assert.deepEqual(score("ΗΔΕΩΣ", "ΔΗΜΟΣ"), ["present", "present", "absent", "absent", "correct"]);
  assert.equal(normalise("ς"), "Σ");
  assert.equal(normalise("ή"), "Η");
});

test("each word board can be solved with its own keys and the page never gives the answer away", () => {
  for (const [id, { answer, guesses }] of Object.entries(wordBoards)) {
    const keys = keyStates(guesses, answer);
    for (const letter of answer) assert.notEqual(keys.get(letter) ?? "absent", "absent", letter);
    for (const lang of ["nl", "en"])
      assert.ok(!JSON.stringify(classicGames(lang).find(game => game.id === id)).includes(answer), id);
  }
});

test("the Rota opponent wins when it can, blocks when it must and otherwise prefers the centre", () => {
  assert.deepEqual(choose({ you: [0, 1], them: [8, 2] }), { move: { to: 6 }, reason: "win" });
  assert.deepEqual(choose({ you: [8, 0], them: [1] }), { move: { to: 4 }, reason: "block" });
  assert.deepEqual(choose({ you: [0], them: [] }), { move: { to: 8 }, reason: "centre" });
  // Its pieces sit side by side, shut in by yours: no move, so it has to pass.
  assert.equal(choose({ you: [8, 0, 4], them: [1, 2, 3] }), undefined);
});

test("every Rota game stays legal, and thinking one move ahead usually wins", () => {
  let seed = 7;
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const pick = list => list[Math.floor(random() * list.length)];
  let won = 0;
  for (let game = 0; game < 400; game++) {
    let position = { you: [], them: [] };
    for (let turn = 0; turn < 80; turn++) {
      const mine = moves(position, "you");
      assert.ok(mine.length || moves(position, "them").length, "someone can always move");
      if (mine.length) {
        const win = mine.find(move => hasWon(play(position, "you", move).you));
        const safe = mine.filter(move => {
          const next = play(position, "you", move);
          return !moves(next, "them").some(reply => hasWon(play(next, "them", reply).them));
        });
        position = play(position, "you", win ?? pick(safe.length ? safe : mine));
        if (hasWon(position.you)) { won++; break; }
      }
      const answer = choose(position, random);
      if (answer) position = play(position, "them", answer.move);
      const all = [...position.you, ...position.them];
      assert.equal(new Set(all).size, all.length, "one piece per point");
      assert.ok(position.you.length <= 3 && position.them.length <= 3);
      if (hasWon(position.them)) break;
    }
  }
  assert.ok(won > 240, `${won} of 400`);
});
