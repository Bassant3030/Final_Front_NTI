import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';
import { IPurchase, IPurchaseItem } from '../models/purchase.model';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class UpdatePurchaseService {
  private api = environment.apiURL + '/purchase';

  constructor(private http: HttpClient, private auth: AuthService) {}

  private headers(): { headers: HttpHeaders } {
    const token = this.auth.getToken();
    return { headers: new HttpHeaders({ Authorization: `Bearer ${token || ''}` }) };
  }

  getAll(): Observable<{ message: string; data: IPurchase[] }> {
    return this.http.get<{ message: string; data: IPurchase[] }>(this.api, this.headers());
  }

  getUserPurchases(): Observable<{ message: string; data: IPurchase[] }> {
    return this.http.get<{ message: string; data: IPurchase[] }>(`${this.api}/userpurchases`, this.headers());
  }

  updatePurchase(id: string, data: any, asAdmin = false): Observable<{ message: string; data: IPurchase }> {
    const url = asAdmin ? `${this.api}/${id}/status` : `${this.api}/${id}/user-update`;
    return this.http.put<{ message: string; data: IPurchase }>(url, data, this.headers());
  }
}
