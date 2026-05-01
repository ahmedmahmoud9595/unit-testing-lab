const request = require("supertest");
const app = require("..");

const userModel = require("../models/user");
const todosModel = require("../models/todo");

describe("lab testing:", () => {
  let testAgent = request(app);

  describe("users routes:", () => {
    it("(GET /user/search) should respond with the correct user with the name requested", async () => {
      const fakeUser = { _id: "1", name: "cabos" };

      spyOn(userModel, "findOne").and.returnValue(Promise.resolve(fakeUser));

      const res = await testAgent.get("/user/search?name=cabos");

      expect(res.status).toBe(200);
      expect(res.body.data).toEqual(fakeUser);
      expect(userModel.findOne).toHaveBeenCalledWith({ name: "cabos" });
    });

    it("GET /user/search with invalid name should respond with status 404 and the message", async () => {
      spyOn(userModel, "findOne").and.returnValue(Promise.resolve(null));

      const res = await testAgent.get("/user/search?name=unknown");

      expect(res.status).toBe(404);
      expect(res.body.message).toMatch(/there is no user/i);
    });
  });

  describe("todos routes:", () => {
    beforeEach(() => {
      spyOn(require("../middlewares/auth"), "bind").and.callFake(
        () => (req, res, next) => {
          req.id = "user123";
          next();
        },
      );
    });

    it("(PATCH /todo) without title with id only should respond with res status 400 and a message", async () => {
      const res = await testAgent
        .patch("/todo/123")
        .set("Authorization", "fakeToken")
        .send({});

      expect(res.status).toBe(400);
      expect(res.body.message).toMatch(/must provide title and id/i);
    });

    it("(PATCH /todo) with id and title should respond with status 200 and the new todo", async () => {
      const updatedTodo = { _id: "123", title: "new title" };

      spyOn(todosModel, "findOneAndUpdate").and.returnValue(
        Promise.resolve(updatedTodo),
      );

      const res = await testAgent
        .patch("/todo/123")
        .set("Authorization", "fakeToken")
        .send({ title: "new title" });

      expect(res.status).toBe(200);
      expect(res.body.data).toEqual(updatedTodo);
      expect(todosModel.findOneAndUpdate).toHaveBeenCalled();
    });

    it("(GET /todo/user) should respond with the user's all todos", async () => {
      const fakeTodos = [{ title: "todo1" }, { title: "todo2" }];

      spyOn(todosModel, "find").and.returnValue(Promise.resolve(fakeTodos));

      const res = await testAgent
        .get("/todo/user")
        .set("Authorization", "fakeToken");

      expect(res.status).toBe(200);
      expect(res.body.data).toEqual(fakeTodos);
    });

    it("(GET /todo/user) for a user hasn't any todo, should respond with status 200 and a message", async () => {
      spyOn(todosModel, "find").and.returnValue(Promise.resolve([]));

      const res = await testAgent
        .get("/todo/user")
        .set("Authorization", "fakeToken");

      expect(res.status).toBe(200);
      expect(res.body.message).toMatch(/couldn't find any todos/i);
    });
  });
});
