export interface Link {
  id: string;
  name: string;
  url: string;
  createdBy: number;
  categoryId: number;
  createdAt: Date | string;
  updatedAt: Date | string;
}
