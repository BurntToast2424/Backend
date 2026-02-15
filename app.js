const express = require("express")
const app = express()
const router = express.Router()

app.get("/jello", function(req,res) {
    res.send("<h2>I made a typo and found it funny.</h2>")
})

router.get("/songs", function(req,res) {
    const song = {
        title: "A Thousand Eyes",
        artist: "Mirical of Sound"
    }

    res.json(song)
})

app.use("/api", router)
app.listen(3000,function() {
    console.log("Listening on port 3000")
})
