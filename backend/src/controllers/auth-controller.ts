import type { Request, Response } from "express";
import { z } from "zod";
import { loginUser, registerUser } from "../services/auth-service.js";

const registerSchema = z.object({
  name: z.string(),
  email: z.string().email(),
  password: z.string().min(8),
  company: z.string().optional()
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
});

export function postRegister(request: Request, response: Response) {
  const parsed = registerSchema.safeParse(request.body);
  if (!parsed.success) {
    response.status(400).json(parsed.error.flatten());
    return;
  }
  response.status(201).json(registerUser(parsed.data));
}

export function postLogin(request: Request, response: Response) {
  const parsed = loginSchema.safeParse(request.body);
  if (!parsed.success) {
    response.status(400).json(parsed.error.flatten());
    return;
  }
  response.json(loginUser(parsed.data.email));
}
