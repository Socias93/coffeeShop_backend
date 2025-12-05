import express from "express";
import { categories } from "./fakeCategoryService";

const app = express();

const PORT = 5555;

app.get("/api/categories", (req, res) => {
  return res.send(categories);
});

app.listen(PORT, () => console.log(`Listening on port  ${PORT}`));
