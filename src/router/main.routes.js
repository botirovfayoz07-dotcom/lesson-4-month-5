const { Router } = require("express");
const authRouter = require("./auth.routes");
const authGuard = require("../guard/auth.guard");
const todoRouter = require("./todo.routes");

const mainRouter = Router();

mainRouter.use('/auth', authRouter);

mainRouter.use(authGuard)

mainRouter.get("/test", (req, res)=> res.send("Ishladi"))

mainRouter. use("/users", todoRouter)

module.exports = mainRouter;