export interface ICartItem {
  product: {
    _id: string;
    name: string;
    price: number;
    stock: number;
    img?: string;
  };
  quantity: number;
  price: number;
}

export interface ICart {
  _id: string;
  user: string;
  items: ICartItem[];
  totalPrice: number;
}
