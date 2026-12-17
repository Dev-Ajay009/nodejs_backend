const express = require("express");
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ status: "ok", message: "My first deployed API" });
});

app.get("/health", (req, res) => {
  res.json({ healthy: true, msg: "API is healthy" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
