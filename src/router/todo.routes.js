const { Router } = require("express");
const todoController = require("../controller/todo.controller");
const authGuard = require("../guard/auth.guard");

const todoRouter = Router();

todoRouter.get("/all", authGuard, todoController.GET_TODOS)
todoRouter.post("/create",authGuard, todoController.CREATE_TODO)
todoRouter.put("/:id",authGuard, todoController.UPDATE_TODO)
todoRouter.delete("/:id", authGuard, todoController.DELETE_TODO)

module.exports = todoRouter;