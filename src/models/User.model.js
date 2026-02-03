const { Schema, model } = require("mongoose");

const userSchema = new Schema({
    firstname: {
        type: String,
        required: [true, 'Firstname is required !'],
        trim: true
    },
    lastname: {
        type: String,
        required: [true, 'Lastname is required !'],
        trim: true
    },
    age: {
        type: Number,
        required: true,
    },
    gender: {
        type: String,
        enum: {
            values: ['male', 'female'],
            massage: "Invalid gender"
        },
        required: true,
        trim: true,
    },
    phone_num: {
        type: String,
        match: [/^9989[012345789][0-9]{7}$/, 'Invalid phone number'],
        required: true,
        trim: true,
    },
    email: {
        type: String,
        trim: true,
        match: [
        /^(([^<>()[\]\.,;:\s@\"]+(\.[^<>()[\]\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()[\]\.,;:\s@\"]+\.)+[^<>()[\]\.,;:\s@\"]{2,})$/i,
        'Invalid email format'    
        ],
        required: true,
    },
    password : {
        type: String,
        minlength: 3,
        required: true
    },
},{
    versionKey: false,
    timestamps: true
});

module.exports = model("users", userSchema)