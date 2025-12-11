export interface IPurchaseItem {
  product: {
    _id: string;
    name: string;
    price: number;
  };
  quantity: number;
  price: number;
  category?: string;
  subCategory?: string;
}

export interface IUserSnapshot {
  name: string;
  phone?: string;
  address?: string;
}

export interface IPurchase {
  _id: string;
  user: string;
  userSnapshot: IUserSnapshot;
  products: IPurchaseItem[];
  status: 'Pending' | 'Processing' | 'Shipped' | 'Delivered' | 
          'Cancelled by Customer' | 'Cancelled by Admin' |
          'Customer Did Not Receive' | 'Returned';
  purchaseAt: string;
  createdAt: string;
  updatedAt: string;
}
