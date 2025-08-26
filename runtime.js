const http = require("http");
const { invokeFunction } = require("./workerInvoke");

const allowedFunctions = ["hello"];

function validateFunction(funcName) {
  if (!allowedFunctions.includes(funcName)) {
    throw new Error("Invalid function");
  }

  if (!/^[a-zA-Z0-9_-]+$/.test(funcName)) {
    throw new Error("Invalid function name");
  }

  return true;
};

const server = http.createServer(async (req, res) => {
  if (req.method === "POST") {

    let body = "";

    req.on("data", (chunk) => (body += chunk));
    req.on("end", async () => {
      const { functionName, event } = JSON.parse(body);

      try {
        validateFunction(functionName);

        const result = await invokeFunction(functionName, event);
        res.writeHead(result.statusCode || 200, { "Content-Type": "application/json" });
        res.end(JSON.stringify(result));
      } catch (err) {
        res.writeHead(500, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: err.message }));
      }
    });
  } else {  
    res.writeHead(404);
    res.end("Not Found");
  }
});

if (require.main === module) {
  server.listen(3000, () =>
    console.log("Mini serverless running on http://localhost:3000")
  );
}

module.exports = server;