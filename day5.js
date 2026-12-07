/**
 * USE BFS TO FIND ALL POSSIBLE COMBINATIONS OF BUTTONS
 */

import "dotenv/config";

const inputUrl = "https://adventofcode.com/2026/day/5/input";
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

    return (await response.text()).trim().split(" ");
  } catch (error) {
    console.error("Failed to Fetch Website", error.message);
  }

  return "";
};

// stolen from google
function getPermutationsWithReplacement(arr, r = arr.length) {
  if (r === 0) return [[]];
  if (r < 0) return [];

  const result = [];

  for (let i = 0; i < arr.length; i++) {
    const current = arr[i];
    const subPerms = getPermutationsWithReplacement(arr, r - 1);

    for (const perm of subPerms) {
      result.push([current, ...perm]);
    }
  }

  return result;
}

const inputButtons = {
  "[5]": (current) => (current === "0" ? "5" : current + "5"),
  "[9]": (current) => (current === "0" ? "9" : current + "9"),
  "[1->9]": (current) => String(current).replaceAll("1", "9"),
  "[0->1]": (current) => String(current).replaceAll("0", "1"),
  "[/3]": (current) => parseInt(Number(current) / 3).toString(),
  "[/2]": (current) => parseInt(Number(current) / 2).toString(),
  "[*7]": (current) => parseInt(Number(current) * 7).toString(),
  "[*9]": (current) => parseInt(Number(current) * 9).toString(),
  "[oct]": (current) => Number(current).toString(8),
  "[bksp]": (current) => {
    if (current.length > 1) return current.slice(0, -1);
    else return "0";
  },
};

const solveByBFS = (buttons, maxPresses, limit = Infinity) => {
  const visited = new Set(["0"]);
  let queue = ["0"];

  for (let step = 0; step < maxPresses; step++) {
    const nextQueue = [];

    for (const current of queue) {
      for (const btn of buttons) {
        const nextVal = inputButtons[btn](current);

        if ((Number(nextVal) < limit) & !visited.has(nextVal)) {
          visited.add(nextVal);
          nextQueue.push(nextVal);
        }
      }
    }

    if (nextQueue.length === 0) break;
    queue = nextQueue;
  }
  return [...visited].reduce((acc, num) => acc + Number(num), 0);
};

const solve = (permutations) => {
  const encountered = new Set();

  for (const p of permutations) {
    let current = "0";

    for (const i of p) {
      current = inputButtons[i](current);
    }

    encountered.add(Number(current));
  }
  return [...encountered].reduce((acc, num) => acc + Number(num), 0);
};

const solve2 = (permutations) => {
  const encountered = new Set();

  for (const p of permutations) {
    let current = "0";

    for (const i of p) {
      const newVal = inputButtons[i](current);
      if (newVal < 10000) current = newVal;
    }

    encountered.add(Number(current));
  }
  return [...encountered].reduce((acc, num) => acc + Number(num), 0);
};

const input = await getInput();
// const input = "[9] [*9] [/2] [1->9] [oct] [bksp]".split(" ");

const result1 = solveByBFS(input, 3);
const result2 = solveByBFS(input, 1000, 10000);

console.log({ result1, result2 });

// Not Efficient
// const permutations1 = Array.from({ length: 3 }, (_, i) =>
//   getPermutationsWithReplacement(input, i + 1),
// ).flat();
// result1 = solve(permutations1);

// const permutations2 = Array.from({ length: 8 }, (_, i) =>
//   getPermutationsWithReplacement(input, i + 1),
// ).flat();
// result2 = solve2(permutations2);
