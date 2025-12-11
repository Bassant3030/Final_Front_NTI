import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ISubCategoryResponse, ISubCategoriesResponse } from '../models/subcategory.model';

@Injectable({
  providedIn: 'root'
})
export class SubCategoryService {
  apiURL = environment.apiURL + '/subCategory';

  constructor(private _http: HttpClient) {}

  getAllSubCategories(): Observable<ISubCategoriesResponse> {
    return this._http.get<ISubCategoriesResponse>(this.apiURL);
  }

  createSubCategory(formData: FormData): Observable<ISubCategoryResponse> {
    return this._http.post<ISubCategoryResponse>(this.apiURL, formData, {
      headers: { Authorization: 'Bearer ' + localStorage.getItem('token') }
    });
  }
}
