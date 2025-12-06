import express from "express";
import categories from "./routes/categories";
import recipes from "./routes/recipes";
import inspo from "./routes/inspo";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const app = express();

const PORT = 5555;

app.use(express.json());
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

app.use("/api/categories", categories);

app.use("/api/recipes", recipes);

app.use("/api/inspo", inspo);

app.listen(PORT, () => console.log(`Listening on port  ${PORT}`));

//createInspo("Dialing in Espresso");
