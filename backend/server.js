const express = require("express");
const dotenv = require("dotenv")
const cors = require("cors");
const path = require("path");
const {open} = require("sqlite");
const sqlite3 = require("sqlite3"); 


const app = express()

const dbPath = path.join(__dirname, "qwipo.db");
let db = null;
dotenv.config()

app.use(express.json())
app.use(cors())

const port = process.env.PORT || 5000;

const intializeDbAndServer = async () => {
    try {
        db = await open({
            filename:dbPath,
            driver:sqlite3.Database
        });
        app.listen(port, () => {
            console.log(`Server is running on port ${port}`)
        });

    } catch (error){
        console.log(`DB Error: ${error.message}`);
        process.exit(1);
    }
}

intializeDbAndServer()



module.exports = app;