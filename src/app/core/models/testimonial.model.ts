export interface ITestimonial {
  _id?: string;
  userId?: string;
  name: string;
  comment: string;
  rating: number;
  image?: string;
  isShown?: boolean;
  isDeleted?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface IUserTestimonialsResponse {
  mine: ITestimonial | null;
  others: ITestimonial[];
}
