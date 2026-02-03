const { globalError, ClientError } = require("shokhijakhon-error-handler");
const { registerValidator, loginValidator } = require("../utils/validator/user.validator");
const hashService = require("../lib/hash.service");
const jwtService = require("../lib/jwt.service");
const UserModel = require("../models/User.model");


module.exports = {
    async REGISTER(req, res){
        try{
            let newUser = req.body;
            await registerValidator.validateAsync(newUser);
            newUser.password =await hashService.hashPassword(newUser.password)
            let insertUser = await UserModel.create(newUser);
            let accessToken = jwtService.createToken({user_id: insertUser._id}) ;
            return res.json({massage: "User succesfully registered ! ", status:201, accessToken})
        }catch(err){
            return globalError(err, res);
        }
    },
    async LOGIN(req, res){
        try{
            let user = req.body;
            await loginValidator.validateAsync(user);
            const findUser = await UserModel.findOne({email: user.email});
            if(!findUser) throw new ClientError('User not found', 404);
            let checkPassword = await hashService.comparePassword(user.password, findUser.password);
            if(!checkPassword) throw new ClientError ('User not found', 404);
            let accessToken = jwtService.createToken({user_id: findUser._id});
            return res.json({massage: "User succesfully logged in ", status:200, accessToken})
        }catch(err){
            return globalError(err, res);
        }
    }
}