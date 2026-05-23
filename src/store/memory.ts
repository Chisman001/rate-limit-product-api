import { UserRateData } from "../types";
import { Product, ProductMedia } from "../types";

export const rateLimitStore = new Map<string, UserRateData>();

export const productsStore =
  new Map<string, Product>();

export const productMediaStore =
  new Map<string, ProductMedia>();

// sku -> productId
export const skuIndexStore =
  new Map<string, string>();