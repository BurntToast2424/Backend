const express = require("express")
var cors = require('cors')

const app = express()
app.use(cors())
const router = express.Router()

app.get("/jello", function(req,res) {
    res.send("<h2>I made a typo and found it funny.</h2>")
})

router.get("/songs", function(req,res) {
    const songs = [
        {
            title: "A Thousand Eyes",
            artist: "Mirical of Sound"
        },
        {
            title: "Compass",
            artist: "Mili"
        }
    ]

    res.json(songs)
})

app.use("/api", router)
app.listen(3000,function() {
    console.log("Listening on port 3000")
})
