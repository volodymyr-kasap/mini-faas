const { Worker } = require("worker_threads");
const path = require("path");

function invokeFunction(funcName, event) {
  return new Promise((resolve, reject) => {
    const worker = new Worker(path.join(__dirname, "workerRunner.js"), {
      workerData: { funcName, event }
    });

    worker.on("message", resolve);
    worker.on("error", reject);
    worker.on("exit", (code) => {
      if (code !== 0) reject(new Error(`Worker stopped with code ${code}`));
    });
  });
}

module.exports = { invokeFunction };
