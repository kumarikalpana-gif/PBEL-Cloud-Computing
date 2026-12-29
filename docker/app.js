const express= require('express');
const app= express();
app.get("/", (req,res)=>{
res.send("Hello docker");
});
app.listen(7001,()=>{
console.log("Hello, I'm Kalpana");
})