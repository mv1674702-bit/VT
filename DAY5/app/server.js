const express=require("express");
const cors=require("cors");
const bodyparser=require("body-parser");

const app=express();
require("dotenv").config();

const connectDB=require("./config/db");

app.use(cors());
app.use(bodyparser.json());

//connect to database
connectDB();

app.get("/user",(req,res)=>{
    console.log("api done!",req.body);
    return res.send({
        status:500,
        data:req.body
    });
})
// app.get("/user",(req,res)=>{
//     console.log("api done");
//     return res.send({
//         status:200,
//         data:"api is working"
//     });
// });
const port = process.env.PORT || 5000;
app.listen(port,()=>{
    console.log(`server is running on port ${port}`);
});