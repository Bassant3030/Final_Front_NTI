// products.component.ts
import { Component, OnInit } from '@angular/core';
import { IProduct } from '../../core/models/product.model';
import { ProductService } from '../../core/services/product-service';
import { CartService } from '../../core/services/cart.service';
import { ICart } from '../../core/models/cart.model';
import { environment } from '../../../environments/environment';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './products.html',
  styleUrls: ['./products.css']
})
export class Products implements OnInit {

  products: IProduct[] = [];
  paginatedProducts: IProduct[] = [];
  cart!: ICart;

  staticURL = environment.staticFilesURL;

  currentPage = 1;
  itemsPerPage = 6;
  totalPages = 1;

  constructor(
    private _productService: ProductService,
    private _cartService: CartService
  ) {}

  ngOnInit(): void {
    this.loadProducts();
    this.loadCart();
  }

  loadProducts() {
    this._productService.getAllProducts().subscribe({
      next: res => {
        // هنا نطبق الشرطين: isActive && !isDeleted
        this.products = res.data.filter(p => p.isActive && !p.isDeleted);
        this.totalPages = Math.ceil(this.products.length / this.itemsPerPage);
        this.setPaginatedProducts();
      },
      error: err => console.error(err)
    });
  }

  loadCart() {
    this._cartService.getCart().subscribe({
      next: res => {
        this.cart = res.data;
      },
      error: err => console.error(err)
    });
  }

  setPaginatedProducts() {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    this.paginatedProducts = this.products.slice(start, start + this.itemsPerPage);
  }

  changePage(page: number) {
    if (page < 1 || page > this.totalPages) return;
    this.currentPage = page;
    this.setPaginatedProducts();
  }

  isInCart(product: IProduct) {
    if (!this.cart || !this.cart.items) return false;
    return this.cart.items.some(item => item.product._id === product._id);
  }

  addToCart(product: IProduct) {
    if (product._id) {
      this._cartService.addToCart(product._id).subscribe({
        next: res => this.cart = res.data
      });
    }
  }

  removeFromCart(product: IProduct) {
    if (product._id) {
      this._cartService.removeFromCart(product._id).subscribe({
        next: res => this.cart = res.data
      });
    }
  }

  onImgError(event: any) {
    event.target.src = environment.staticFilesURL + '/no-image.png';
    event.target.onerror = null;
  }

  trackById(index: number, product: IProduct) {
    return product._id;
  }
}
