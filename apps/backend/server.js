import express from "express";
import cors from "cors";

const app = express();
const port = process.env.PORT || 4000;

const history = [];

const operationMap = {
  add: { symbol: "+", fn: (a, b) => a + b },
  subtract: { symbol: "-", fn: (a, b) => a - b },
  multiply: { symbol: "*", fn: (a, b) => a * b },
  divide: { symbol: "÷", fn: (a, b) => a / b },
};

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.post("/api/calculate", (req, res) => {
  const { a, b, operation } = req.body;
  const parsedA = Number(a);
  const parsedB = Number(b);
  const entry = operationMap[operation];

  if (!entry || Number.isNaN(parsedA) || Number.isNaN(parsedB)) {
    return res.status(400).json({ error: "Ungültige Eingaben." });
  }

  if (operation === "divide" && parsedB === 0) {
    return res.status(400).json({ error: "Division durch 0 ist nicht erlaubt." });
  }

  const result = Number(entry.fn(parsedA, parsedB).toFixed(2));
  const record = {
    a: parsedA,
    b: parsedB,
    operation,
    symbol: entry.symbol,
    result,
    timestamp: new Date().toISOString(),
  };

  history.unshift(record);
  res.json({ result, saved: true });
});

app.get("/api/history", (req, res) => {
  res.json({ history });
});

app.listen(port, () => {
  console.log(`API listening on http://localhost:${port}`);
});
