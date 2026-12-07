import "dotenv/config";

let input, result1;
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

const solve = (permutations) => {
  const encountered = new Set();

  for (const p of permutations) {
    let current = "0";

    for (const i of p) {
      current = inputButtons[i](current);
    }

    encountered.add(Number(current));
    console.log({ current, p: p.join("") });
  }
  return [...encountered].reduce((acc, num) => acc + Number(num), 0);
};

input = await getInput();
// input = "[9] [*9] [/2] [1->9] [oct] [bksp]".split(" ");

const permutations1 = [
  ...getPermutationsWithReplacement(input, 1),
  ...getPermutationsWithReplacement(input, 2),
  ...getPermutationsWithReplacement(input, 3),
];
result1 = solve(permutations1);

console.log({ result1 });
