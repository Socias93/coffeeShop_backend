import express from "express";
import categories from "./routes/categories";
import recipes from "./routes/recipes";

const app = express();

const PORT = 5555;

app.use(express.json());

app.use("/api/categories", categories);

app.use("/api/recipes", recipes);

app.listen(PORT, () => console.log(`Listening on port  ${PORT}`));
