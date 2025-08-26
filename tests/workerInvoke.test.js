// tests/workerInvoke.test.js
const { invokeFunction } = require("../workerInvoke");

describe("workerInvoke", () => {
  it("should invoke a function and return a response", async () => {
    const result = await invokeFunction("hello", { name: "Tester" });

    expect(result).toEqual({
      statusCode: 200,
      body: "Hello, Tester"
    });
  });

  it("should handle errors gracefully", async () => {
    await expect(invokeFunction("nonexistent", {}))
      .rejects.toThrow();
  });
});
