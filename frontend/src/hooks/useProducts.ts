import { useQuery } from "@tanstack/react-query";
import { z } from "zod";

const productSchema = z.object({
  id: z.number().int().positive(),
  name: z.string(),
  description: z.string(),
  price: z.number().nonnegative(),
  image: z.string(),
  images: z.array(z.string()).optional(),
  category: z.string(),
  featured: z.boolean(),
  available: z.boolean(),
});

const responseSchema = z.object({
  ok: z.literal(true),
  data: z.array(productSchema),
});

const apiUrl = (import.meta.env.VITE_API_URL ?? "http://localhost:3000").replace(/\/+$/, "");

async function fetchProducts() {
  const response = await fetch(`${apiUrl}/api/storefront/products`);
  const payload: unknown = await response.json();
  if (!response.ok) {
    const errorPayload = z.object({ error: z.string().optional() }).safeParse(payload);
    throw new Error(errorPayload.success && errorPayload.data.error
      ? errorPayload.data.error
      : "No se pudo cargar el catálogo");
  }

  return responseSchema.parse(payload).data;
}

export function useProducts() {
  return useQuery({
    queryKey: ["products"],
    queryFn: fetchProducts,
    staleTime: 1000 * 60 * 5,
  });
}
