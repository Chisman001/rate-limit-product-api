export type UserRateData = {
  acceptedTimestamps: number[];
  rejectedCount: number;
};

export type Product = {
  id: string;
  name: string;
  sku: string;
  createdAt: string;
};

export type ProductMedia = {
  imageUrls: string[];
  videoUrls: string[];
};