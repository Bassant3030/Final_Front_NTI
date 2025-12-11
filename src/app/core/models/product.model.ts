export interface IProduct {
  _id?: string;
  name: string;
  desc: string;
  price: number;
  stock: number;
  slug: string;
  imgURL?: string;
  category: string;
  subCategory: string;
  isActive: boolean;
  isDeleted?: boolean;
}

export interface IProductsResponse {
  message: string;
  data: IProduct[];
}

export interface IProductResponse {
  message: string;
  data: IProduct;
}
