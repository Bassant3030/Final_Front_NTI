import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { AuthService } from './auth.service';
import { Observable } from 'rxjs';
import { ISubCategoriesResponse, ISubCategoryResponse } from '../models/subcategory.model';

@Injectable({
  providedIn: 'root'
})
export class UpdateSubcategoryService {
  private api = environment.apiURL + '/subCategory';

  constructor(private http: HttpClient, private auth: AuthService) {}

  private headers(): { headers: HttpHeaders } {
    const token = this.auth.getToken();
    return { headers: new HttpHeaders({ Authorization: `Bearer ${token || ''}` }) };
  }

  getAll(): Observable<ISubCategoriesResponse> {
    return this.http.get<ISubCategoriesResponse>(this.api, this.headers());
  }

  update(id: string, data: FormData): Observable<ISubCategoryResponse> {
    return this.http.put<ISubCategoryResponse>(`${this.api}/${id}`, data, this.headers());
  }

  delete(id: string): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${this.api}/${id}`, this.headers());
  }
}
