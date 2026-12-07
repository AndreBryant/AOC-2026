import "dotenv/config";

const inputUrl = "https://adventofcode.com/2026/day/6/input";
const fetchInput = async () => {
  try {
    const response = await fetch(inputUrl, {
      headers: {
        Cookie: `session=${process.env.SESSION}`,
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! Status ${response.status}.`);
    }

    return (await response.text()).trim().split("\n");
  } catch (error) {
    console.error("Failed to Fetch Website", error.message);
  }

  return "";
};

const getInput = async () => {
  const input = await fetchInput();
  const graph = {};

  const addEdge = (u, v) => {
    if (!graph[u]) graph[u] = new Set();
    graph[u].add(v);
  };

  for (const i of input) {
    const [node, neighborStr] = i.trim().split("-");
    const neighbors = neighborStr.split(",");

    for (const neighbor of neighbors) {
      addEdge(node, neighbor);
      addEdge(neighbor, node);
    }
  }

  return graph;
};

const getDistancesFrom = (graph, startNode) => {
  const distances = { [startNode]: 0 };
  const queue = [startNode];
  let head = 0;

  while (head < queue.length) {
    const current = queue[head++];
    const currentDist = distances[current];

    for (const neighbor of graph[current]) {
      if (!distances[neighbor]) {
        distances[neighbor] = currentDist + 1;
        queue.push(neighbor);
      }
    }
  }

  return distances;
};

const solve = (graph) => {
  const corners = Object.keys(graph).filter((node) => graph[node].size === 2);

  if (corners.length !== 4) console.log("Didnt find 4 corners");

  const cornerDistanceMaps = corners.map((corner) =>
    getDistancesFrom(graph, corner),
  );

  for (const node of Object.keys(graph)) {
    const [d1, d2, d3, d4] = cornerDistanceMaps.map((distMap) => distMap[node]);

    if (
      d1 === d2 &&
      d1 === d3 &&
      d1 === d4 &&
      d2 === d3 &&
      d2 === d4 &&
      d3 === d4
    )
      return node;
  }

  return null;
};

const input = await getInput();
const result1 = solve(input);

console.log({ result1 });
