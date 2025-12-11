import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-admin-purchases',
  templateUrl: './admin-purchases.html',
  imports: [CommonModule, FormsModule],
  styleUrls: ['./admin-purchases.css']
})
export class AdminPurchasesComponent implements OnInit {
  purchases: any[] = [];
  paginatedPurchases: any[] = [];
  apiURL = environment.apiURL + '/purchase';

  // Pagination
  currentPage = 1;
  itemsPerPage = 4;
  totalPages = 1;

  constructor(private _http: HttpClient, private _auth: AuthService) {}

  ngOnInit(): void {
    this.loadPurchases();
  }

  private getHeaders() {
    const token = this._auth.getToken();
    return { headers: { Authorization: `Bearer ${token}` } };
  }

  loadPurchases() {
    this._http.get(this.apiURL, this.getHeaders()).subscribe({
      next: (res: any) => {
        this.purchases = res.data || [];
        this.totalPages = Math.ceil(this.purchases.length / this.itemsPerPage);
        this.setPaginatedPurchases();
      },
      error: err => console.error(err)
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

  updatePurchase(purchase: any) {
    this._http.put(`${this.apiURL}/${purchase._id}/status`, { status: purchase.status }, this.getHeaders())
      .subscribe({
        next: (res: any) => {
          alert(res.message);
          this.loadPurchases();
        },
        error: err => alert(err.error.message)
      });
  }

  trackById(index: number, purchase: any) {
    return purchase._id;
  }
}
