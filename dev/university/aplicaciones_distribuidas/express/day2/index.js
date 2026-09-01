const express = require("express")
const app = express()
const PORT = 3000


app.get("/", function(req,res){
    res.send("Hola mundo")

})

app.get("api/", function(req,res){
    res.json({
        "day" : "2", 
        "status" : "success"
    })
})

app.listen(PORT, () => {
    console.log("Dia 2 - Working...")
})