import pkg from "pg";
const {Pool} = pkg;
import dotenv from "dotenv"
dotenv.config();


console.log(process.env.DB_USER);
console.log(process.env.DB_HOST);
console.log(process.env.DB_PASSWORD);
console.log(process.env.DB_NAME);
console.log(process.env.DB_PORT);

const pool = new Pool({
    user:process.env.DB_USER,
    host:process.env.DB_HOST,
    password:process.env.DB_PASSWORD,
    database:process.env.DB_NAME,
    port:process.env.DB_PORT
});

pool.on("connect",()=>{
    console.log("connection pool established with db")
})

export default pool;