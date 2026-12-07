import "dotenv/config";

let input, result1, result2;
const inputUrl = "https://adventofcode.com/2026/day/4/input";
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

    return (await response.text()).trim().split(/\r?\n/);
  } catch (error) {
    console.error("Failed to Fetch Website", error.message);
  }

  return "";
};

const solve = (input) => {
  let answer = 0;

  for (const barcode of input) {
    for (let l = 1; l <= barcode.length; l++) {
      let isInvalid = false;

      for (let i = 0; i < l; i++) {
        let n = i;
        let pChar = "";

        while (n < barcode.length) {
          const char = barcode[n];

          if (char === "?") {
            n += l;
            continue;
          }

          if (!pChar) {
            pChar = char;
          } else if (char !== pChar) {
            isInvalid = true;
            break;
          }

          n += l;
        }

        if (isInvalid) break;
      }

      if (!isInvalid) {
        answer += l;
        break;
      }
    }
  }
  return answer;
};

const solve2 = (input) => {
  const largeBarcode = input.join("");
  return solve([largeBarcode]);
};

input = await getInput();
// input = ["rgbrgbrgbr", "?rv", "o??v???y", "??bg?v??", "??b?????", "???"];
result1 = solve(input);
result2 = solve2(input);
console.log({ Part1: result1, Part2: result2 });
