export interface IUser{
  _id: string;
  name: string;
  role: string;
  email: string;
  phone?: string;
  address?: string;
  isDeleted?: boolean;
  userImgURL?: string;
}

export interface IUsersResponse{
    message:string;
    data: IUser[]
}

