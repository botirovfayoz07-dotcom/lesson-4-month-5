const { default: mongoose } = require("mongoose")

async function dbConnection(){
    try{
        await mongoose.connect(process.env.dbUri);
        console.log("DB succesfully connected !");
    }catch(err){
        console.log(`DB connection error: ${err.massage} `)
        throw new Error(`DB connection error: ${err.massage} `)
    }
};

module.exports = dbConnection;