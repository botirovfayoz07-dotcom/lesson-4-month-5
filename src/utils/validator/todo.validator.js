const Joi = require('joi');

const todoValidator = Joi.object({
    title: Joi.string().required().min(3).max(200),
    description: Joi.string().optional().max(1000),
});

const todoUpdateValidator = Joi.object({
    title: Joi.string().min(3).max(200),
    description: Joi.string().optional().max(1000),
});

module.exports = { todoValidator, todoUpdateValidator };