import z from "zod";

export const videoSchema = z.object({
  title: z.string().min(1, { message: "Title is required" }),
  videoUrl: z.string().min(1, {
    message: "Videourl is required",
  }),
  imageUrl: z.string().min(1, { message: "Imageurl is required" }),
});

export type videoData = z.infer<typeof videoSchema>;

export function validate(body: videoData) {
  return videoSchema.safeParse(body);
}
