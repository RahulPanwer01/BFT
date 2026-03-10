import type { Request, Response } from "express";
import { z } from "zod";
import { createOrder, listOrders } from "../services/order-service.js";

const orderSchema = z.object({
  items: z.array(
    z.object({
      sku: z.string(),
      quantity: z.number().int().positive()
    })
  ),
  customer: z.object({
    name: z.string(),
    email: z.string().email(),
    company: z.string().optional()
  }),
  notes: z.string().optional()
});

export function postOrder(request: Request, response: Response) {
  const parsed = orderSchema.safeParse(request.body);
  if (!parsed.success) {
    response.status(400).json(parsed.error.flatten());
    return;
  }
  response.status(201).json(createOrder(parsed.data));
}

export function getOrders(_request: Request, response: Response) {
  response.json(listOrders());
}
