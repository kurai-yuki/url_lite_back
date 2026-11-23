export interface Link {
  id: string;
  originalLink: string;
  shortLink: string;
  createdBy: number;
  categoryId: number;
  createdAt: Date | string;
  updatedAt: Date | string;
}
