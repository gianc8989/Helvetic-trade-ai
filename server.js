import express from "express";

const app = express();

app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  next();
});

app.get("/", (req, res) => {
  res.json({
    name: "HELVETIC TRADE AI",
    version: "1.0.1",
    status: "online"
  });
});

app.get("/api/quote", async (req, res) => {
  try {
    const symbol = req.query.symbol || "AAPL";
    const url = new URL("https://api.twelvedata.com/quote");
    url.searchParams.set("symbol", symbol);
    url.searchParams.set("apikey", process.env.TWELVE_DATA_API_KEY);
    const response = await fetch(url);
    res.json(await response.json());
  } catch {
    res.status(500).json({ error: "Market data unavailable" });
  }
});
app.get('/api/diagnostic', (req, res) => {
  const key = process.env.TWELVE_DATA_API_KEY || '';
  res.json({
    present: Boolean(key),
    length: key.length,
    spaces: /\s/.test(key)
  });
});
app.listen(process.env.PORT || 3000);


