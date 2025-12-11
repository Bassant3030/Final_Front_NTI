import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../core/services/product-service';
import { IProduct } from '../../core/models/product.model';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { environment } from '../../../environments/environment';
// أضف استيراد خدمات السلة
import { CartService } from '../../core/services/cart.service';
import { ICart } from '../../core/models/cart.model';

@Component({
  selector: 'app-product-details',
  imports: [RouterLink],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetails implements OnInit {
  constructor(
    private _productService: ProductService,
    private _activeRoute: ActivatedRoute,
    // أضف خدمة السلة
    private _cartService: CartService
  ) {}

  product!: IProduct;
  slug!: string | null;
  staticURL = environment.staticFilesURL;
  relatedProducts!: IProduct[];
  
  // أضف متغير للسلة
  cart!: ICart;

  ngOnInit(): void {
    // أحمل بيانات السلة
    this.loadCart();

    this._activeRoute.paramMap.subscribe(params=>{
 const mySlug = params.get('slug')

  if(mySlug){ 

    this._productService.getProductBySlug(mySlug).subscribe(res=>{
    this.product=res.data
    
   })
  
  this._productService.getRelatedProducts(mySlug).subscribe(res=>{
    this.relatedProducts= res.data;
  })

  }
})}

  // دالة لتحميل السلة
  loadCart() {
    this._cartService.getCart().subscribe(res => {
      this.cart = res.data;
    });
  }

  // دالة للتحقق إذا المنتج في السلة
  isInCart(product: IProduct) {
    return this.cart?.items.some(item => item.product._id === product._id);
  }

  // دالة لإضافة المنتج للسلة
  addToCart(product: IProduct) {
    if (product._id) {
      this._cartService.addToCart(product._id).subscribe(res => {
        this.cart = res.data;
      });
    }
  }

  // دالة لحذف المنتج من السلة
  removeFromCart(product: IProduct) {
    if (product._id) {
      this._cartService.removeFromCart(product._id).subscribe(res => {
        this.cart = res.data;
      });
    }
  }
}