import { Component, OnInit } from '@angular/core';
import { UserService } from '../../core/services/user.service';
import { IUser } from '../../core/models/user.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './users.html',
  styleUrls: ['./users.css']
})
export class UsersComponent implements OnInit {
  users: IUser[] = [];
  loading = true;

  // Pagination
  currentPage = 1;
  itemsPerPage = 6;
  totalPages = 1;

  // Edit form
  editingUser: IUser | null = null;
  editName = '';
  editEmail = '';
  editPhone = '';
  editAddress = '';

  constructor(private _userService: UserService) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers() {
    this.loading = true;
    const obs = this._userService.getUsers();
    if (!obs) return;
    obs.subscribe(res => {
      this.users = res.data.filter(u => !u.isDeleted); // فقط غير المحذوفين
      this.totalPages = Math.ceil(this.users.length / this.itemsPerPage);
      this.loading = false;
    });
  }

  get paginatedUsers() {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    const end = start + this.itemsPerPage;
    return this.users.slice(start, end);
  }

  goToPage(page: number) {
    if (page < 1 || page > this.totalPages) return;
    this.currentPage = page;
  }

  startEdit(user: IUser) {
    this.editingUser = { ...user };
    this.editName = user.name;
    this.editEmail = user.email;
    this.editPhone = (user as any).phone || '';
    this.editAddress = (user as any).address || '';
  }

  cancelEdit() {
    this.editingUser = null;
  }

  saveEdit() {
    if (!this.editingUser) return;

    const data = {
      name: this.editName,
      email: this.editEmail,
      phone: this.editPhone,
      address: this.editAddress
    };

    this._userService.updateUser((this.editingUser as any)._id, data).subscribe({
      next: res => {
        alert(res.message);
        this.editingUser = null;
        this.loadUsers();
      },
      error: err => {
        alert(err.error.message || 'Error updating user');
      }
    });
  }

  deleteUser(user: IUser) {
    if (!confirm('Are you sure you want to delete this user?')) return;
    this._userService.deleteUser().subscribe({
      next: res => {
        alert(res.message);
        this.loadUsers();
      },
      error: err => {
        alert(err.error.message || 'Error deleting user');
      }
    });
  }
}
