import "dotenv/config";

let input;
const waypoints = "roygbv";
const inputUrl = "https://adventofcode.com/2026/day/2/input";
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

    return (await response.text()).trim();
  } catch (error) {
    console.error("Failed to Fetch Website", error.message);
  }

  return "";
};

const solve = (input, added = 0) => {
  let wIndex = 0; // start at r waypoint
  let distance = 0;
  let pIndex = 0;

  while (pIndex < input.length) {
    const char = input[pIndex];
    if (char === waypoints[wIndex]) {
      pIndex++;
    }
    wIndex = (wIndex + 1) % waypoints.length;
    distance++;
  }
  distance--;

  console.log("Part 1:", { distance: distance + added });
};

const solve2 = (input) => {
  const scheme = "rvbgyo"; // i reversed the waypoint scheme haha

  const sorted = [...input]
    .sort((a, b) => scheme.indexOf(a) - scheme.indexOf(b))
    .join("");

  solve(sorted, 6);
};

input = await getInput();
solve2(input);
