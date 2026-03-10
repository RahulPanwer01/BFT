import type { Request, Response } from "express";
import { getPages, getProductBySlug, listCategories, listProducts } from "../services/catalog-service.js";

export function getProducts(_request: Request, response: Response) {
  response.json(listProducts());
}

export function getProduct(request: Request, response: Response) {
  const slug = Array.isArray(request.params.slug) ? request.params.slug[0] : request.params.slug;
  const product = getProductBySlug(slug);
  if (!product) {
    response.status(404).json({ message: "Product not found" });
    return;
  }
  response.json(product);
}

export function getCategories(_request: Request, response: Response) {
  response.json(listCategories());
}

export function getPagesController(_request: Request, response: Response) {
  response.json(getPages());
}
