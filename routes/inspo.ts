import express from "express";
import { validate } from "./schemas/InspoSchema";
import { PrismaClient } from "@prisma/client";

const router = express.Router();

export type InspoVideo = {
  id: string;
  title: string;
  videoUrl: string;
  imageUrl?: string;
};

const prisma = new PrismaClient();

const INSPO_API = "/";
const INSPO_API_ID = "/:id";
const NOT_FOUND = "Inspo not found";

router.get(INSPO_API, async (req, res) => {
  const videos = await prisma.inspo.findMany();
  return res.send(videos);
});

router.get(INSPO_API_ID, async (req, res) => {
  const video = await prisma.inspo.findFirst({ where: { id: req.params.id } });

  if (!video) return res.status(400).send(NOT_FOUND);

  return res.status(200).send(video);
});

router.post(INSPO_API, async (req, res) => {
  const validation = validate(req.body);
  if (!validation.success)
    return res.status(400).send(validation.error.issues[0].message);

  const newVideo = await prisma.inspo.create({
    data: {
      title: req.body.title,
      videoUrl: req.body.videoUrl,
      imageUrl: req.body.imageUrl,
    },
  });

  return res.send(newVideo);
});

router.delete(INSPO_API_ID, async (req, res) => {
  const video = await prisma.inspo.findFirst({ where: { id: req.params.id } });
  if (!video) return res.status(400).send(NOT_FOUND);

  const deletedVideo = await prisma.inspo.delete({
    where: { id: req.params.id },
  });

  return res.send(deletedVideo);
});

export default router;
