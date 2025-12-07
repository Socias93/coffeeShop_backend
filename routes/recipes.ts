import express from "express";
import { validate } from "./schemas/RecipesSchema";
import { PrismaClient } from "@prisma/client";

const router = express.Router();

const prisma = new PrismaClient();

const RECIPES_API = "/";
const RECIPES_API_ID = "/:id";
const NOT_FOUND = "Recipe not found";
const CATEGORY_NOT_FOUND = "Category id not found";

router.get(RECIPES_API, async (req, res) => {
  const recipes = await prisma.recipe.findMany({ include: { category: true } });
  return res.send(recipes);
});

router.get(RECIPES_API_ID, async (req, res) => {
  const recipe = await prisma.recipe.findFirst({
    where: { id: req.params.id },
    include: { category: true },
  });

  if (!recipe) return res.status(400).send(NOT_FOUND);

  return res.status(200).send(recipe);
});

router.post(RECIPES_API, async (req, res) => {
  const validation = validate(req.body);
  if (!validation.success)
    return res.status(400).send(validation.error.issues[0].message);

  const category = await prisma.category.findFirst({
    where: { id: req.body.categoryId },
  });

  if (!category) return res.status(400).send(CATEGORY_NOT_FOUND);

  const newRecipe = await prisma.recipe.create({
    data: {
      title: req.body.title,
      description: req.body.description,
      categoryId: req.body.categoryId,
      ingredients: req.body.ingredients,
      imageUrl: req.body.imageUrl,
    },
  });

  return res.status(200).send(newRecipe);
});

router.put(RECIPES_API_ID, async (req, res) => {
  const recipe = await prisma.recipe.findFirst({
    where: { id: req.params.id },
  });
  if (!recipe) return res.status(400).send(NOT_FOUND);

  const validation = validate(req.body);
  if (!validation.success)
    return res.status(400).send(validation.error.issues[0].message);

  const category = await prisma.category.findFirst({
    where: { id: req.body.categoryId },
  });
  if (!category) return res.status(400).send(CATEGORY_NOT_FOUND);

  const newRecipe = await prisma.recipe.update({
    where: { id: req.params.id },
    data: {
      title: req.body.title,
      description: req.body.description,
      categoryId: req.body.categoryId,
      ingredients: req.body.ingredients,
      imageUrl: req.body.imageUrl,
    },
  });

  return res.status(200).send(newRecipe);
});

router.delete(RECIPES_API_ID, async (req, res) => {
  const recipe = await prisma.recipe.findFirst({
    where: { id: req.params.id },
  });
  if (!recipe) return res.status(400).send(NOT_FOUND);

  const deletedRecipe = await prisma.recipe.delete({
    where: { id: req.params.id },
  });

  return res.send(deletedRecipe);
});

export default router;
