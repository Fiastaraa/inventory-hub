import { z } from "zod";

export const transferSchema = z.object({
  senderId: z.number(),
  receiverId: z.number(),
  amount: z.number().positive("Amount harus lebih dari 0"),
});