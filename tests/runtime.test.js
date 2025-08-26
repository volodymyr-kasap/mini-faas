const http = require("http");
const supertest = require("supertest");

let server;
beforeAll(() => {
  server = require("../runtime");
});
afterAll(() => {
  server.close();
});

describe("runtime server", () => {
  it("should return hello function result", async () => {
    const response = await supertest(server)
      .post("/")
      .send({ functionName: "hello", event: { name: "Jest" } })
      .expect(200);

    expect(response.body).toEqual({
      statusCode: 200,
      body: "Hello, Jest"
    });
  });

  it("should return 500 for invalid function", async () => {
    const response = await supertest(server)
      .post("/")
      .send({ functionName: "doesNotExist", event: {} })
      .expect(500);

    expect(response.body.error).toBeDefined();
  });
});
