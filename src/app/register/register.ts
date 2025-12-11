import { Component } from '@angular/core';
import { FormGroup, FormControl, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../core/services/auth.service';
import { HttpClient } from '@angular/common/http';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-register',
  templateUrl: './register.html',
  styleUrls: ['./register.css'],
  imports: [ReactiveFormsModule , RouterLink],
})
export class RegisterComponent {
  registerForm = new FormGroup({
    name: new FormControl(''),
    email: new FormControl(''),
    password: new FormControl(''),
    phone: new FormControl(''),
    address: new FormControl(''),
  });

  constructor(private http: HttpClient) {}

  register() {
    if (this.registerForm.invalid) return;

    this.http.post('http://localhost:3000/user', this.registerForm.value).subscribe({
      next: (res) => {
        console.log('User registered successfully', res);
      },
      error: (err) => {
        console.error('Registration error:', err.error?.message || err.message);
      },
    });
  }
}
