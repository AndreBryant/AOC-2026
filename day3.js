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

  console.log({ result });
};

input = await getInput();
// input = ["#.#.#", ".....", "#.#.#", ".....", "#.#.#"];
// input = ["#####", "#####", "#####", "#####", "#####"];
// input = ["#...#..", ".......", "...#..#", ".......", "#...#..", "...#..#"];
console.log(input.join("\n"));
solve(input);
