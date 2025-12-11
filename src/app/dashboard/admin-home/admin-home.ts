import { Component, OnInit } from '@angular/core';
import { TestimonialService } from '../../core/services/testimonial.service';
import { ITestimonial } from '../../core/models/testimonial.model';
import { CommonModule } from '@angular/common';
import { UserService } from '../../core/services/user.service';
import { UpdateProductService } from '../../core/services/update-product.service';
import { UpdatePurchaseService } from '../../core/services/update-purchase.service';
import { IProduct } from '../../core/models/product.model';
import { IUser } from '../../core/models/user.model';
import { IPurchase } from '../../core/models/purchase.model';

@Component({
  selector: 'app-admin-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-home.html',
  styleUrls: ['./admin-home.css']
})
export class AdminHomeComponent implements OnInit {

 
   testimonials: ITestimonial[] = [];
   loading = true;
 
   // إحصائيات الداشبورد
   userCount: number = 0;
   activeProductCount: number = 0;
   purchaseCount: number = 0;
   cancelledByUserCount: number = 0;
   cancelledByAdminCount: number = 0;
   pendingProcessingCount: number = 0;
   returnedCount: number = 0;
   pendingCount: number = 0;
   processingCount: number = 0;
 
   constructor(
     private _testimonialService: TestimonialService,
     private _userService: UserService,
     private _productService: UpdateProductService,
     private _purchaseService: UpdatePurchaseService
   ) {}
 
   ngOnInit(): void {
     this.loadTestimonials();
     this.loadUserCount();
     this.loadActiveProductCount();
     this.loadPurchaseStats();
   }
 
   // تحميل testimonials
   loadTestimonials() {
     this.loading = true;
 
     this._testimonialService.adminGetAll().subscribe({
       next: res => {
         this.testimonials = res.data.filter(
           t => !t.isDeleted && t.isShown
         );
         this.loading = false;
       },
       error: err => {
         console.error(err);
         this.loading = false;
       }
     });
   }
 
   toggleShow(t: ITestimonial) {
     if (!t._id) return;
 
     this._testimonialService.toggleShow(t._id).subscribe({
       next: res => {
         alert(res.message);
         this.loadTestimonials();
       },
       error: err => console.error(err)
     });
   }
 
   // عدد المستخدمين النشطين
   loadUserCount() {
     const obs = this._userService.getUsers();
     if (!obs) return;
 
     obs.subscribe({
       next: res => {
         const users: IUser[] = res.data;
         this.userCount = users.filter(u => !u.isDeleted).length;
       },
       error: err => console.error(err)
     });
   }
 
   // عدد المنتجات النشطة
   loadActiveProductCount() {
     this._productService.getAllProducts().subscribe({
       next: res => {
         const products: IProduct[] = res.data;
         this.activeProductCount = products.filter(p => p.isActive).length;
       },
       error: err => console.error(err)
     });
   }
 
   // إحصائيات المشتريات
   loadPurchaseStats() {
     this._purchaseService.getAll().subscribe({
       next: res => {
         const purchases: IPurchase[] = res.data;
         this.purchaseCount = purchases.length;
 
         this.cancelledByUserCount = purchases.filter(p => p.status === 'Cancelled by Customer').length;
         this.cancelledByAdminCount = purchases.filter(p => p.status === 'Cancelled by Admin').length;
         this.pendingProcessingCount = purchases.filter(p => p.status === 'Pending' || p.status === 'Processing').length;
         this.returnedCount = purchases.filter(p => p.status === 'Returned').length;
         this.pendingCount = purchases.filter(p => p.status === 'Pending').length;
         this.processingCount = purchases.filter(p => p.status === 'Processing').length;
       },
       error: err => console.error(err)
     });
   }
}
