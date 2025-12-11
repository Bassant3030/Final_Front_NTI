// login.component.ts
import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../core/services/auth.service';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterLink],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {

  loginForm: FormGroup = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required])
  });

  constructor(private auth: AuthService) {}

  login() {
    if (this.loginForm.invalid) {
      console.log('Form invalid');
      return;
    }

    // نستخدم getRawValue + التأكد إن القيم موجودة
    const formValue = this.loginForm.getRawValue();
    const loginData = {
      email: formValue.email || '',
      password: formValue.password || ''
    };

    this.auth.login(loginData).subscribe({
      next: (res) => {
        console.log('Login successful', res);
      },
      error: (err) => {
        console.error('Login error', err);
      }
    });
  }

  // اختياري: getters لتسهيل الوصول للأخطاء في التمبليت
  get email() { return this.loginForm.get('email'); }
  get password() { return this.loginForm.get('password'); }
}
