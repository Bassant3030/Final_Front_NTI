import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { IProductsResponse, IProductResponse, IProduct } from '../models/product.model';
import { AuthService } from './auth.service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UpdateProductService {
  apiURL = environment.apiURL + '/product';

  constructor(private _http: HttpClient, private _auth: AuthService) {}

  private getHeaders(): HttpHeaders {
    const token = this._auth.getToken();
    return new HttpHeaders({
      Authorization: `Bearer ${token || ''}`
    });
  }

  getAllProducts(): Observable<IProductsResponse> {
    return this._http.get<IProductsResponse>(this.apiURL);
  }

  updateProduct(id: string, data: FormData): Observable<IProductResponse> {
    return this._http.put<IProductResponse>(`${this.apiURL}/${id}`, data, { headers: this.getHeaders() });
  }

  deleteProduct(id: string): Observable<IProductResponse> {
    return this._http.delete<IProductResponse>(`${this.apiURL}/${id}`, { headers: this.getHeaders() });
  }
}
