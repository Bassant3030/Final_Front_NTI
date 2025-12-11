import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';
import { IProductResponse, IProductsResponse } from '../models/product.model';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  constructor(private _http:HttpClient){}
apiURL = environment.apiURL + '/product';
  getAllProducts():Observable<IProductsResponse>{
   return this._http.get<IProductsResponse>(this.apiURL)
  }

  getProductBySlug(slug:string):Observable<IProductResponse>{
    return this._http.get<IProductResponse>(this.apiURL +'/'+ slug)
  }

  getRelatedProducts(slug:string):Observable<IProductsResponse>{
    return this._http.get<IProductsResponse>(this.apiURL + '/related/' + slug);
  }

  createProduct(formData: FormData): Observable<IProductResponse> {
  return this._http.post<IProductResponse>(this.apiURL, formData, {
    headers: {
      Authorization: 'Bearer ' + localStorage.getItem('token')
    }
  });
}

}
