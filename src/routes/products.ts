import express from "express";

import {
  productsStore,
  productMediaStore,
} from "../store/memory";

import { createProduct } from "../services/productService";

import {
  validateUrlArray,
} from "../utils/validators";

const router = express.Router();

router.post("/products", (req, res) => {
  const {
    name,
    sku,
    image_urls = [],
    video_urls = [],
  } = req.body;

  // Validation
  if (
    !name ||
    typeof name !== "string" ||
    name.trim() === ""
  ) {
    return res.status(400).json({
      error: "name is required",
    });
  }

  if (
    !sku ||
    typeof sku !== "string" ||
    sku.trim() === ""
  ) {
    return res.status(400).json({
      error: "sku is required",
    });
  }

  if (
    !validateUrlArray(image_urls) ||
    !validateUrlArray(video_urls)
  ) {
    return res.status(400).json({
      error: "Invalid media URLs",
    });
  }

  const result = createProduct(
    name,
    sku,
    image_urls,
    video_urls
  );

  if (result.error) {
    return res.status(409).json({
      error: result.error,
    });
  }

  return res.status(201).json({
    ...result.product,
    image_urls,
    video_urls,
  });
});

router.get("/products", (req, res) => {
  const limit = Math.min(
    Number(req.query.limit) || 20,
    100
  );

  const offset =
    Number(req.query.offset) || 0;

  const products =
    Array.from(productsStore.values());

  const paginated = products.slice(
    offset,
    offset + limit
  );

  const response = paginated.map((product) => {
    const media =
      productMediaStore.get(product.id);

    return {
      id: product.id,
      name: product.name,
      sku: product.sku,
      created_at: product.createdAt,
      image_count:
        media?.imageUrls.length || 0,
      video_count:
        media?.videoUrls.length || 0,
      thumbnail_url:
        media?.imageUrls[0] || null,
    };
  });

  return res.json({
    total: products.length,
    limit,
    offset,
    data: response,
  });
});

router.get("/products/:id", (req, res) => {
  const product =
    productsStore.get(req.params.id);

  if (!product) {
    return res.status(404).json({
      error: "Product not found",
    });
  }

  const media =
    productMediaStore.get(product.id);

  return res.json({
    ...product,
    image_urls:
      media?.imageUrls || [],
    video_urls:
      media?.videoUrls || [],
  });
});

router.post(
  "/products/:id/media",
  (req, res) => {
    const product =
      productsStore.get(req.params.id);

    if (!product) {
      return res.status(404).json({
        error: "Product not found",
      });
    }

    const {
      image_urls = [],
      video_urls = [],
    } = req.body;

    if (
      image_urls.length === 0 &&
      video_urls.length === 0
    ) {
      return res.status(400).json({
        error:
          "At least one media URL is required",
      });
    }

    if (
      !validateUrlArray(image_urls) ||
      !validateUrlArray(video_urls)
    ) {
      return res.status(400).json({
        error: "Invalid media URLs",
      });
    }

    const existingMedia =
      productMediaStore.get(product.id);

    if (!existingMedia) {
      return res.status(500).json({
        error: "Media storage missing",
      });
    }

    existingMedia.imageUrls.push(
      ...image_urls
    );

    existingMedia.videoUrls.push(
      ...video_urls
    );

    return res.json({
      message:
        "Media added successfully",
    });
  }
);

export default router;