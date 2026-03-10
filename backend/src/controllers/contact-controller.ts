import type { Request, Response } from "express";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string(),
  company: z.string().optional(),
  email: z.string().email(),
  message: z.string().min(10)
});

export function postContact(request: Request, response: Response) {
  const parsed = contactSchema.safeParse(request.body);
  if (!parsed.success) {
    response.status(400).json(parsed.error.flatten());
    return;
  }
  response.status(201).json({
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    ...parsed.data
  });
}
