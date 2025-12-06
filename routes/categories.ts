import { PrismaClient } from "@prisma/client";
import express from "express";

export interface Category {
  id: string;
  name: string;
}

export const categories: Category[] = [
  { id: "espresso", name: "Espresso" },
  { id: "milk", name: "Milk Based" },
  { id: "cold", name: "Cold" },
  { id: "specialty", name: "Specialty" },
];

export function getCategories(): Category[] {
  return categories;
}
const prisma = new PrismaClient();

const router = express.Router();

const CATEGORY_API = "/";

router.get(CATEGORY_API, async (req, res) => {
  const categories = await prisma.category.findMany();

  return res.send(categories);
});

export default router;
