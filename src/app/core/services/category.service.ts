import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ICategoryResponse, ICategoriesResponse } from '../models/category.model';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {
  apiURL = environment.apiURL + '/category';

  constructor(private http: HttpClient) {}

  getAllCategories(): Observable<ICategoriesResponse> {
    return this.http.get<ICategoriesResponse>(this.apiURL);
  }

  createCategory(formData: FormData): Observable<ICategoryResponse> {
    return this.http.post<ICategoryResponse>(this.apiURL, formData, {
      headers: { Authorization: 'Bearer ' + localStorage.getItem('token') }
    });
  }
}
