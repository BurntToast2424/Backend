const express = require("express")
const app = express()
const router = express.Router()


app.listen(3000,function() {
    console.log("Listening on port 3000")
})

app.get("/jello", function(req,res) {
    res.send("<h2>I made a typo and found it funny.</h2>")
})

