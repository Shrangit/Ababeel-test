const supertest = require("supertest");
const app = require("../../server.js");

describe("Query API", () => {
  it("should get all queries", async () => {
     await supertest(app)
      .get("/api/v1/query/query-list")
      .expect(200);
  });

  it("should create query", async () => {
     await supertest(app)
      .post("/api/v1/query/create")
      .send({
        user_id: 1, 
        query: "This is a test query",
        status: 1 
      })
      .expect(201);
  });
    it("should create query with inactive status", async () => {
    await supertest(app)
      .post("/api/v1/query/create")
      .send({
        user_id: 1, 
        query: "This is test for inactive query",
        status: 0
      })
      .expect(201);
  });



    it("should Return An Error When Status is Invalid", async () => {
     await supertest(app)
      .post("/api/v1/query/create")
      .send({
        user_id: 100, 
        query: "This is test for inactive query",
        status: 100000
      })
      .expect(500);
  });

   it("should create a user", async () => {
     await supertest(app)
      .post("/api/v1/query/create")
      .send({
        user_id: "100", 
        query: "This is test for inactive query",
        status: 100000
      })
      .expect(201);
  });

  
  it("should Should return an error when query is empty ", async () => {
    const response = await supertest(app)
      .post("/api/v1/query/create")
      .send({
        user_id: 1, 
        query: "",
        status: 100000
      })
      .expect(400);
  });

    it("should Should return an error when status is empty ", async () => {
    const response = await supertest(app)
      .post("/api/v1/query/create")
      .send({
        user_id: 1, 
        query: "",
        status: ""
      })
      .expect(400);
  });

  
    it("should Should return an error when All fields are empty ", async () => {
    const response = await supertest(app)
      .post("/api/v1/query/create")
      .send({
        user_id: "", 
        query: "",
        status: ""
      })
      .expect(400);
  });

  it("should delete query with the given id", async () => {
    await supertest(app)
    .post('/api/v1/query/delete-query')
    .send({"id": 2})
    .expect(200)
  })

  it("it should update status of query make it enable or disable", async () => {
    await supertest(app)
    .post('/api/v1/query/update-status')
    .send({
        "id":1,
        "status": 1
    })
    .expect(200)
  })

});
