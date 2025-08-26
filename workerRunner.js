// workerRunner.js
const { parentPort, workerData } = require("worker_threads");
const path = require("path");

(async () => {
  try {
    const { funcName, event } = workerData;
    const funcPath = path.join(__dirname, "functions", funcName + ".js");
    const { handler } = require(funcPath);
    const result = await handler(event, {});
    parentPort?.postMessage(result);
  } catch (err) {
    throw err;
  }
})();
