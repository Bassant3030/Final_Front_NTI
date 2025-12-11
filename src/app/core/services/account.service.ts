import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { AuthService } from './auth.service';
import { Observable } from 'rxjs';
import { IUser } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AccountService {
  apiURL = environment.apiURL + '/user';

  constructor(private _http: HttpClient, private _auth: AuthService) {}

  getProfile(): Observable<{ message: string, data: IUser }> {
    const token = this._auth.getToken();
    const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });
    return this._http.get<{ message: string, data: IUser }>(`${this.apiURL}/profile`, { headers });
  }

  updateProfile(id: string, data: any): Observable<IUser> {
    const token = this._auth.getToken();
    const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });
    return this._http.put<IUser>(`${this.apiURL}/${id}`, data, { headers });
  }

  deleteAccount(): Observable<any> {
    const token = this._auth.getToken();
    const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });
    return this._http.delete(`${this.apiURL}/delete`, { headers });
  }
}
