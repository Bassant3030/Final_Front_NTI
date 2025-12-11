import { Component, OnInit } from '@angular/core';
import { AccountService } from '../../core/services/account.service';
import { IUser } from '../../core/models/user.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-account',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './account.html',
  styleUrls: ['./account.css']
})
export class AccountComponent implements OnInit {
  user!: IUser;
  editMode = false;
  formData: any = {};

  constructor(private accountService: AccountService) {}

  ngOnInit(): void {
    this.loadProfile();
  }

  loadProfile() {
    this.accountService.getProfile().subscribe({
      next: (res) => {
        this.user = res.data;           // <--- مهم جداً
        this.formData = { ...res.data }; // جاهز للتعديل
      },
      error: (err) => console.error(err)
    });
  }

  toggleEdit() {
    this.editMode = !this.editMode;
  }

  // saveChanges() {
  //   if (!this.user || !this.user._id) {
  //     console.error('User data not loaded yet!');
  //     return;
  //   }

  //   this.accountService.updateProfile(this.user._id, this.formData).subscribe({
  //     next: (res) => {
  //       this.user = res;
  //       this.editMode = false;
  //     },
  //     error: (err) => console.error(err)
  //   });
  // }
saveChanges() {
  if (!this.user || !this.user._id) {
    console.error('User data not loaded yet!');
    return;
  }

  // استنسخ formData لكن بدون الباسورد
  const updateData = { ...this.formData };
  delete updateData.password; // <--- تجاهل الباسورد

  this.accountService.updateProfile(this.user._id, updateData).subscribe({
    next: (res) => {
      this.user = res;
      this.editMode = false;
    },
    error: (err) => console.error(err)
  });
}

  deleteAccount() {
    if (confirm('Are you sure you want to delete your account?')) {
      this.accountService.deleteAccount().subscribe({
        next: () => {
          alert('Account deleted successfully');
          // إعادة توجيه أو تسجيل خروج بعد الحذف
          window.location.href = '/login';
        },
        error: (err) => console.error(err)
      });
    }
  }
}
