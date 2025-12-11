import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { IPurchase } from '../../core/models/purchase.model';
import { AuthService } from '../../core/services/auth.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-user-purchases',
  templateUrl: './user-purchases.html',
  styleUrls: ['./user-purchases.css'],
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink]
})
export class UserPurchasesComponent implements OnInit {

  purchases: IPurchase[] = [];
  paginatedPurchases: IPurchase[] = [];
  apiURL = environment.apiURL + '/purchase';
  isLoading = false;

  // Pagination
  currentPage = 1;
  itemsPerPage = 4;
  totalPages = 1;

  constructor(private _http: HttpClient, private _auth: AuthService) {}

  ngOnInit(): void {
    this.loadPurchases();
  }

  private getHeaders(): { headers: HttpHeaders } {
    const token = this._auth.getToken();
    return {
      headers: new HttpHeaders({ Authorization: `Bearer ${token}` })
    };
  }

  loadPurchases(): void {
    this.isLoading = true;
    this._http.get<{ message: string, data: IPurchase[] }>(`${this.apiURL}/user`, this.getHeaders())
      .subscribe({
        next: (res) => {
          this.purchases = res.data || [];
          this.totalPages = Math.ceil(this.purchases.length / this.itemsPerPage);
          this.setPaginatedPurchases();
          this.isLoading = false;
        },
        error: (err) => {
          console.error(err);
          this.isLoading = false;
        }
      });
  }

  setPaginatedPurchases(): void {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    this.paginatedPurchases = this.purchases.slice(start, start + this.itemsPerPage);
  }

  changePage(page: number): void {
    if (page < 1 || page > this.totalPages) return;
    this.currentPage = page;
    this.setPaginatedPurchases();
  }

  canCancel(status: IPurchase['status']): boolean {
    return ['Pending', 'Processing'].includes(status);
  }

  cancelPurchase(id: string): void {
    if (!confirm('Are you sure you want to cancel this purchase?')) return;

    this._http.put<{ message: string, data: IPurchase }>(
      `${this.apiURL}/${id}/user-update`,
      { status: 'Cancelled by Customer' },
      this.getHeaders()
    ).subscribe({
      next: (res) => {
        alert(res.message);
        this.loadPurchases();
      },
      error: (err) => {
        alert(err.error?.message || 'Error cancelling purchase');
      }
    });
  }

  getTotalAmount(purchase: IPurchase): number {
    return purchase.products.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }

  getStatusBadgeClass(status: string): string {
    switch(status.toLowerCase()) {
      case 'delivered': return 'bg-success';
      case 'pending': return 'bg-warning text-dark';
      case 'processing': return 'bg-info';
      case 'cancelled': return 'bg-danger';
      case 'shipped': return 'bg-secondary';
      default: return 'bg-light text-dark';
    }
  }

  trackById(index: number, purchase: IPurchase) {
    return purchase._id;
  }
}
