import { v4 as uuidv4 } from "uuid";

import {
  productsStore,
  productMediaStore,
  skuIndexStore,
} from "../store/memory";

import { Product } from "../types";

export function createProduct(
  name: string,
  sku: string,
  imageUrls: string[],
  videoUrls: string[]
) {
  // Check duplicate SKU
  if (skuIndexStore.has(sku)) {
    return {
      error: "SKU already exists",
    };
  }

  const id = uuidv4();

  const product: Product = {
    id,
    name,
    sku,
    createdAt: new Date().toISOString(),
  };

  productsStore.set(id, product);

  productMediaStore.set(id, {
    imageUrls,
    videoUrls,
  });

  skuIndexStore.set(sku, id);

  return {
    product,
  };
}