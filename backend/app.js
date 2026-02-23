const express = require('express')
const app = express()
const port = 3000

const database = require("./dbconnector.js")

app.get('/', (req, res) => {
  res.send('Welcome Traveler')
})

app.get("/spill", async (req, res) => {
    //res.send("Spill kommer her")

    let query = "Select * From gamelib;";

    try {
        let games  = await database.query(query);

        res.send(games)
    } catch (error) {
        res.send(error)
    }
})

app.use(express.json())
app.use(express.static('public'))

app.post("/addGame", async (req, res) => {
    const nyttSpill = req.body;

    let query = "INSERT INTO gamelib (name, platform, genre, developer, release_date, multiplayer) VALUES (?, ?, ?, ?, ?, ?);";

    try {
        const result = await database.query(query, [
            nyttSpill.name,
            nyttSpill.platform,
            nyttSpill.genre,
            nyttSpill.developer,
            nyttSpill.release_date,
            nyttSpill.multiplayer
        ]);
        res.status(201).send({
            message: 'Game added',
            gameID: Number(result.insertId)
        });
    } catch (err) {
        res.status(500).send({ err: err.message });
    }

})


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
