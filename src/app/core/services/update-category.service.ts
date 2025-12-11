import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { AuthService } from './auth.service';
import { Observable } from 'rxjs';
import { ICategoriesResponse, ICategoryResponse } from '../models/category.model';

@Injectable({
  providedIn: 'root'
})
export class UpdateCategoryService {
  private api = environment.apiURL + '/category';

  constructor(private http: HttpClient, private auth: AuthService) {}

  private headers(): { headers: HttpHeaders } {
    const token = this.auth.getToken();
    return { headers: new HttpHeaders({ Authorization: `Bearer ${token || ''}` }) };
  }

  getAllCategories(): Observable<ICategoriesResponse> {
    // public endpoint in your backend, no auth required, but safe to pass headers
    return this.http.get<ICategoriesResponse>(this.api, this.headers());
  }

  updateCategory(id: string, data: FormData) {
    return this.http.put<ICategoryResponse>(`${this.api}/${id}`, data, this.headers());
  }

  deleteCategory(id: string) {
    return this.http.delete<{ message: string }>(`${this.api}/${id}`, this.headers());
  }
}
