const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(cors());

app.get("/news", async (req, res) => {
    const city = req.query.city;
    const lang = req.query.lang;
    const apiKey = process.env.NEWS_API_KEY || "06360bbab3d648adbb3dc1417ccf6577";


    const url = `https://newsapi.org/v2/everything?q=${city}&language=${lang}&apiKey=${apiKey}`;

    try {
        const response = await axios.get(url);
        res.json(response.data);
    } catch (error) {
        res.json({ error: "Failed to fetch news" });
    }
});

app.listen(5000, () => console.log("🔥 Backend running on http://localhost:5000"));
