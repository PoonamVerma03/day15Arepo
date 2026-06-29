const express = require("express")
const mongoose = require("mongoose")
require("dotenv").config();

const authRoutes = require("./routes/authRoutes");
const app = express();
app.use(express.json());
mongoose.connect(process.env.MONGODB_URI)
.then(()=> console.log("DB Connected successfully"))
.catch((err)=>{console.log("Unable to connect to DB",err)});

app.use("/api/auth",authRoutes)

const PORT = process.env.PORT || 5001;
app.listen 

