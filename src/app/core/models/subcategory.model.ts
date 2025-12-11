export interface ISubCategory {
  _id?: string;
  name: string;
  description: string;
  category: string;     // ObjectId
  image?: string;
  isDeleted?: boolean;
}

export interface ISubCategoriesResponse {
  message: string;
  data: ISubCategory[];
}

export interface ISubCategoryResponse {
  message: string;
  data: ISubCategory;
}
