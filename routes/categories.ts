import { PrismaClient } from "@prisma/client";
import express from "express";

const prisma = new PrismaClient();

const router = express.Router();

const CATEGORY_API = "/";

router.get(CATEGORY_API, async (req, res) => {
  const categories = await prisma.category.findMany();

  return res.send(categories);
});

export default router;
