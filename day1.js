import "dotenv/config";

const input = [];
const inputUrl = "https://adventofcode.com/2026/day/1/input";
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

    (await response.text()).split("\n").forEach((line) => {
      if (line.trim() !== "") {
        input.push(line.trim());
      }
    });
  } catch (error) {
    console.error("Failed to Fetch Website", error.message);
  }
};

const solve = () => {
  const records = {};
  let top3 = [];
  let bottom3 = [];

  for (const num of input) {
    records[num] = (records[num] || 0) + 1;
  }

  for (const [num, count] of Object.entries(records)) {
    if (top3.length < 3) {
      top3.push({ num, count });
    } else {
      const minCount = Math.min(...top3.map((item) => item.count));
      if (count > minCount) {
        const minIndex = top3.findIndex((item) => item.count === minCount);
        top3[minIndex] = { num, count };
      }
    }

    if (bottom3.length < 3) {
      bottom3.push({ num, count });
    } else {
      const maxCount = Math.max(...bottom3.map((item) => item.count));
      if (count < maxCount) {
        const maxIndex = bottom3.findIndex((item) => item.count === maxCount);
        bottom3[maxIndex] = { num, count };
      }
    }
  }

  console.log(
    "Part 1:",
    top3.reduce((product, item) => product * Number(item.num), 1),
  );
  console.log(
    "Part 2:",
    bottom3.reduce((product, item) => product * Number(item.num), 1),
  );
  console.log(bottom3);
};

await getInput();
solve();
