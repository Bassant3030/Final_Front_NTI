import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';
import { ITestimonial, IUserTestimonialsResponse } from '../models/testimonial.model';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class TestimonialService {
  apiURL = environment.apiURL + '/testimonial';

  constructor(private _http: HttpClient, private _auth: AuthService) {}

  private getHeaders(): HttpHeaders {
    const token = this._auth.getToken();
    return new HttpHeaders({ Authorization: `Bearer ${token}` });
  }

  addTestimonial(comment: string, rating: number): Observable<any> {
    return this._http.post(this.apiURL, { comment, rating }, { headers: this.getHeaders() });
  }

  deleteTestimonial(): Observable<any> {
    return this._http.delete(this.apiURL, { headers: this.getHeaders() });
  }

  getUserTestimonials(): Observable<{ message: string, data: IUserTestimonialsResponse }> {
    return this._http.get<{ message: string, data: IUserTestimonialsResponse }>(
      this.apiURL + '/mytestimonials',
      { headers: this.getHeaders() }
    );
  }

  adminGetAll(): Observable<{ message: string, data: ITestimonial[] }> {
    return this._http.get<{ message: string, data: ITestimonial[] }>(this.apiURL, {
      headers: this.getHeaders()
    });
  }

  toggleShow(id: string): Observable<any> {
    return this._http.patch(this.apiURL + `/${id}/show`, {}, { headers: this.getHeaders() });
  }

  getHomeTestimonials(): Observable<{ message: string, data: ITestimonial[] }> {
  return this._http.get<{ message: string, data: ITestimonial[] }>(
    this.apiURL + '/home'
  );
}

}
