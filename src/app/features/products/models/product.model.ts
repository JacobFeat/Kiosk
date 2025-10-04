import { ProductCategory } from './product-category.model';

export interface Product {
  id: string;
  name: string;
  description?: string;
  price: number;
  image?: string;
  category: ProductCategory;
}
