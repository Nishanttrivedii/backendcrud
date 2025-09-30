import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import pool from "./config/db.js";
import userRoutes from "./routes/userRouter.js"
import errorHandling from "./middlewares/errorHandler.js";
import createUserTable from "./data/createUserTable.js";
dotenv.config();

const app = express()
const port = process.env.PORT ||3001
console.log("port is",process.env.PORT)
//Middlewares
app.use(express.json())
  app.use(cors());
  app.use("/api",userRoutes)

  app.get("/",async (req,res) => {
    console.log("start")
    const result = await pool.query("SELECT current_database()");
    console.log("end")
    console.log("result",result);
    res.send(`the database name is ${result.rows[0].current_database}`);
    console.log(result.rows[0])
  })
    app.use(errorHandling)
createUserTable()
//Routes

//Error handling middlewares

//Server running

app.listen(port, ()=>{
    console.log(`server is running on the port ${port}`)
})