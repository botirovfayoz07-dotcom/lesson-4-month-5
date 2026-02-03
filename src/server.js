require("dotenv").config();
const express = require("express");
const mainRouter = require("./router/main.routes");
const dbConnection = require("./lib/db.service");
const cors = require('cors');

dbConnection().catch(() => process.exit(1));

const app = express();
app.use(express.json());

app.use('/api', mainRouter)

app.use(cors({
    origin: 'http://localhost:3000',
    credentials: true
}));


const PORT = process.env.PORT || 3000
app.listen(PORT, ()=> console.log(`Server is running on ${PORT}-port`));