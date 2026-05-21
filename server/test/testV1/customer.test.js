const supertest = require("supertest");
const app = require("../../server.js");

describe("Customer API", () => {
  it("should get all customers", async () => {
    const response = await supertest(app)
      .get("/api/v1/customers/list")
      .expect(200);
  });

  it("should create customers", async () => {
    const response = await supertest(app)
      .post("/api/v1/customers/create-customer")
      .send({
        first_name: "lan",
        last_name: "pane",
        email: "lan@gmail.com",
        phone_no: "9507865448",
        username: "lan pane",
        password_hash: "123",
      })
      .expect(200);
  });

   it("should delete customers", async () => {
    const response = await supertest(app)
      .delete("/api/v1/customers/delete-customer")
      .send({
        "id":8
      })
      .expect(200);
  });

  it("should check active customers", async () => {
    const response = await supertest(app)
      .post("/api/v1/customers/customer-active")
      .send({
        "id":2,
        "isActive":1
      })
      .expect(200);
  });

  it("should get single customer details", async () => {
    const response = await supertest(app)
      .get("/api/v1/customers/customer-details")
      .send({ id: 2 })
      .expect(200);
  });

});


