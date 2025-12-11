import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { ILoginData, ILoginRes, ITokenDecode } from '../models/auth.model';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, tap } from 'rxjs';
import { jwtDecode } from 'jwt-decode';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  private userData = new BehaviorSubject<ITokenDecode | null>(null);

  // ✅ تعديل هنا فقط
  apiURL = environment.apiURL + '/auth';

  constructor(private _http: HttpClient, private _router: Router) {}

  login(data: ILoginData) {
    return this._http.post<ILoginRes>(`${this.apiURL}/login`, data).pipe(
      tap((res) => {
        console.log('res', res);

        // 1- get token from res
        const token = res.data;

        // 2- save token in localstorage
        this.setToken(token);

        // 3- decode token
        const decode = this.tokenDecode(token);

        if (decode) {

          if (decode.role === 'admin') {
            this._router.navigate(['/dashboard']);
          } else {
            this._router.navigate(['/home']);
          }

          // store data to observable
          this.userData.next(decode);
        }

      })
    );
  }

  checkToken() {
    const token = this.getToken();
    if (token) {
      if (this.isValidToken(token)) {
        const decode = this.tokenDecode(token);
        this.userData.next(decode);
      } else {
        this.logOut();
      }
    }
  }

  isValidToken(token: string) {
    if (token) {
      const decode = this.tokenDecode(token);
      if (decode) {
        const exp = decode.exp * 1000;
        if (Date.now() < exp) {
          return true;
        }
      }
    }
    return false;
  }

  isAuthanticateUser() {
    const token = this.getToken();
    if (token) {
      if (this.isValidToken(token)) {
        const decode = this.tokenDecode(token);
        if (decode?.role === 'user') {
          return true;
        }
      }
    }
    return false;
  }

  isAuthanticateAdmin() {
    const token = this.getToken();
    if (token) {
      if (this.isValidToken(token)) {
        const decode = this.tokenDecode(token);
        if (decode?.role === 'admin') {
          return true;
        }
      }
    }
    return false;
  }

  logOut() {
    localStorage.removeItem(this.TOKEN_KEY);
    this.userData.next(null);
  }

  getUserData() {
    return this.userData.asObservable();
  }

  private TOKEN_KEY: string = 'token';

  private setToken(token: string) {
    localStorage.setItem(this.TOKEN_KEY, token);
  }

  public getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  private tokenDecode(token: string): ITokenDecode | null {
    try {
      const decode = jwtDecode<ITokenDecode>(token);
      return decode;
    } catch (err) {
      return null;
    }
  }
}
