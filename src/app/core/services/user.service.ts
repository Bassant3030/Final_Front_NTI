import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { AuthService } from './auth.service';
import { IUsersResponse, IUser } from '../models/user.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  constructor(private _http: HttpClient, private _auth: AuthService) {}
  apiURL = environment.apiURL + '/user';

  // دوال موجودة بدون تعديل
  getUsers() {
    const token = this._auth.getToken();
    if (token) {
      const headers = new HttpHeaders({
        Authorization: `Bearer ${token}`
      });
      return this._http.get<IUsersResponse>(this.apiURL, { headers });
    }
    return null;
  }

  // دوال جديدة للتعديل والحذف
  updateUser(id: string, data: any): Observable<any> {
    const token = this._auth.getToken();
    const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });
    return this._http.put(`${this.apiURL}/${id}`, data, { headers });
  }

  deleteUser(): Observable<any> {
    const token = this._auth.getToken();
    const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });
    return this._http.delete(`${this.apiURL}/delete`, { headers });
  }
}
