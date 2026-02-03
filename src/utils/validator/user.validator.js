const Joi = require("joi");

const registerValidator = Joi.object({
    firstname: Joi.string().required().trim()
    .messages({
        "string_base": "firstname must be a string",
        "string.empty": "firstname must not be empty ",
        "any.required": "firstname is required !",
    })
    ,
    lastname: Joi.string().required().trim()
    .messages({
        "string_base": "lastname must be a string",
        "string.empty": "lastname must not be empty ",
        "any.required": "lastname is required !",
    })
    ,
    age: Joi.number().required()
    .messages({
        "string_base" : "age must be a number",
        "any.required": "Number is required !",
    })
    ,
    gender: Joi.string().valid("male", "female").required()
    .messages({
        "string_base": "Gender must be a string",
        "string.empty": "Gender must not be empty ",
        "any.required": "Gender is required !",
        "any.only": "Gender is not true"
    })
    ,
    phone_num: Joi.string().regex(/^9989[012345789][0-9]{7}$/).required()
    .messages({
        "string_base": "phone number must be a string",
        "string.empty": "phone number must not be empty ",
        "any.required": "phone number is required !",
    })
    ,
    email: Joi.string().email().required()
    .messages({
        "string_base": "Email must be a string",
        "string.empty": "Email must not be empty ",
        "any.required": "Email is required !",
        "string.email": "Email is not true"
    })
    ,
    password: Joi.string().min(3).required().messages({
        "string_base": "Password must be a string",
        "string.empty": "password must not be empty ",
        "any.required": "Password is required !",
    })
});

const loginValidator = Joi.object({
    email: Joi.string().email().required()
    .messages({
        "string_base": "Email must be a string",
        "string.empty": "Email must not be empty ",
        "any.required": "Email is required !",
        "string.email": "Email is not true"
    })
    ,
    password: Joi.string().min(3).required().messages({
        "string_base": "Password must be a string",
        "string.empty": "Password must not be empty ",
        "any.required": "Password is required !",
    })
});

module.exports = {registerValidator, loginValidator};