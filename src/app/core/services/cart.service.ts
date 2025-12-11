import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { AuthService } from './auth.service';
import { Observable } from 'rxjs';
import { ICart } from '../models/cart.model';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  apiURL = environment.apiURL + '/cart';

  constructor(private _http: HttpClient, private _auth: AuthService) {}

  private getHeaders(): HttpHeaders {
    const token = this._auth.getToken();
    let headers = new HttpHeaders();
    if (token) {
      headers = headers.set('Authorization', `Bearer ${token}`);
    }
    return headers;
  }

  getCart(): Observable<any> {
    return this._http.get<ICart>(this.apiURL, { headers: this.getHeaders() });
  }

  addToCart(productId: string, quantity: number = 1): Observable<any> {
    return this._http.post(this.apiURL + '/add', { productId, quantity }, { headers: this.getHeaders() });
  }

  removeFromCart(productId: string): Observable<any> {
    return this._http.post(this.apiURL + '/remove', { productId }, { headers: this.getHeaders() });
  }

  updateCartItem(productId: string, quantity: number): Observable<any> {
    return this._http.put(this.apiURL + '/update', { productId, quantity }, { headers: this.getHeaders() });
  }

  resetCart(): Observable<any> {
    return this._http.post(this.apiURL + '/reset', {}, { headers: this.getHeaders() });
  }

  checkoutCart(): Observable<any> {
    return this._http.post(this.apiURL + '/checkout', {}, { headers: this.getHeaders() });
  }
}
