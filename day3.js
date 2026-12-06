import "dotenv/config";

let input;
const inputUrl = "https://adventofcode.com/2026/day/3/input";
const getInput = async () => {
  try {
    const response = await fetch(inputUrl, {
      headers: {
        Cookie: `session=${process.env.SESSION}`,
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! Status ${response.status}.`);
    }

    return (await response.text()).split("\n");
  } catch (error) {
    console.error("Failed to Fetch Website", error.message);
  }

  return "";
};

const solve = (input) => {
  let result = 0;
  const trees = [];

  for (let y = 0; y < input.length; y++) {
    for (let x = 0; x < input[y].length; x++) {
      if (input[y][x] === "#") {
        trees.push({ x, y, neighbors: [] });

        for (let n = x + 1; n < input[y].length; n++) {
          if (input[y][n] === "#") {
            const s = n - x;
            trees[trees.length - 1].neighbors.push(s);
          }
        }
      }
    }
  }

  for (const tree of trees) {
    const { x, y, neighbors } = tree;

    for (const d of neighbors) {
      if (
        y + d < input.length &&
        x + d < input[0].length &&
        input[y + d][x] === "#" &&
        input[y + d][x + d] === "#"
      )
        result++;
    }
  }

  return result;
};

const solve2 = (input) => {
  let result = 0;
  const ROWS = input.length;
  const trees = [];

  for (let y = 0; y < input.length; y++) {
    for (let x = 0; x < input[y].length; x++) {
      if (input[y][x] === "#") {
        trees.push({ x, y });
      }
    }
  }

  const hasTree = (x, y) =>
    y >= 0 && y < ROWS && x >= 0 && x < input[y].length && input[y][x] === "#";

  for (let i = 0; i < trees.length; i++) {
    for (let j = i + 1; j < trees.length; j++) {
      const a = trees[i];
      const b = trees[j];

      const dx = b.x - a.x;
      const dy = b.y - a.y;

      if (dx === 0 || dy === 0) continue;

      const v1 = { x: -dx, y: dy };
      const v2 = { x: dx, y: -dy };

      // candidates
      const [c1x, c1y] = [a.x + v1.y, a.y + v1.x];
      const [d1x, d1y] = [b.x + v1.y, b.y + v1.x];

      if (hasTree(c1x, c1y) && hasTree(d1x, d1y)) result++;

      const [c2x, c2y] = [a.x + v2.y, a.y + v2.x];
      const [d2x, d2y] = [b.x + v2.y, b.y + v2.x];

      if (hasTree(c2x, c2y) && hasTree(d2x, d2y)) result++;
    }
  }

  return Math.ceil(result / 4);
};

input = await getInput();
// input = ["#.#.#", ".....", "#.#.#", ".....", "#.#.#"];
// input = [
//   "#######",
//   "#######",
//   "#######",
//   "#######",
//   "#######",
//   "#######",
//   "#######",
// ];
// input = ["#...#..", ".......", "...#..#", ".......", "#...#..", "...#..#"];
console.log(input.join("\n"));

const result1 = solve(input);
const result2 = solve2(input);
console.log({ result1, result2, total: result1 + result2 });
