const { globalError, ClientError } = require("shokhijakhon-error-handler");
const { todoValidator, todoUpdateValidator } = require("../utils/validator/todo.validator");
const TodoModel = require("../models/Todo.model");

module.exports = {
    async GET_TODOS(req, res){
        try{
            const userId = req.user.user_id;
            const todos = await TodoModel.find({user_id: userId}).sort({ creadted_at: -1});
            return res.json({ massage: "todo retrived succesfully !", status: 200, data: todos, count: todos.length})
        }catch(err){
            return globalError(err, res)
        }
    },
    async CREATE_TODO(req, res){
        try{
            const todoData = req.body;
            const userId = req.user.user_id;
            await todoValidator.validateAsync(todoData);
            todoData. user_id = userId;
            const newTodo = await TodoModel.create(todoData);
            return res.json({massage: "Todo succesfully created !", status: 201, data:newTodo})
        }catch(err){
            return globalError(err, res)
        }
    },
    async UPDATE_TODO(req, res){
        try{
            const {id} = req.params;
            const updateData = req.body;
            const userId = req.user.user_id;
            await todoUpdateValidator.validateAsync(updateData);
            const updateTodo = await TodoModel.findOneAndUpdate({_id: id, user_id: userId}, {new: true, runValidators: true});
            if(!updateTodo) throw new ClientError("Todo not found", 404);
            return res.json({massage: "Todo updated succesfully !", status:200, data:updateTodo});
        }catch(err){
            return globalError(err, res)
        }
    },
    async DELETE_TODO (req, res){
        try{
            const {id} = req.params;
            const userId = req.user.user_id;
            const deleteTodo = await TodoModel.findOneAndDelete({_id:id, user_id: userId});
            if(!deleteTodo) throw new ClientError ("Todo not found",404);
            return res.json({massage: "Todo succesfully deleted !", status: 200, data: deleteTodo});
        }catch(err){
            return globalError(err, res)
        }
    }
}