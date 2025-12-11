import { Component, OnInit } from '@angular/core';
import { TestimonialService } from '../../core/services/testimonial.service';
import { ITestimonial } from '../../core/models/testimonial.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-user-testimonials',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-testimonial.html',
  styleUrls: ['./user-testimonial.css']
})
export class UserTestimonialsComponent implements OnInit {

  mine: ITestimonial | null = null;
  others: ITestimonial[] = [];
  loading = true;

  // Adding new testimonial
  comment = '';
  rating = 5;
  adding = false;

  constructor(private _testimonialService: TestimonialService) {}

  ngOnInit(): void {
    this.loadTestimonials();
  }

  loadTestimonials() {
    this.loading = true;

    this._testimonialService.getUserTestimonials().subscribe(res => {

      // لو المستخدم مسح التستيمونيال → mine = null
      this.mine = (res.data.mine && !res.data.mine.isDeleted) ? res.data.mine : null;

      // Others = اللي ظاهرين و متناسبين
      this.others = res.data.others.filter(t => t.isShown && !t.isDeleted);

      this.loading = false;
    });
  }

  addTestimonial() {
    if (!this.comment.trim()) return;

    this.adding = true;

    this._testimonialService.addTestimonial(this.comment, this.rating).subscribe({
      next: res => {
        alert(res.message);
        this.comment = '';
        this.rating = 5;
        this.adding = false;
        this.loadTestimonials();
      },
      error: err => {
        alert(err.error.message || "Error adding testimonial");
        this.adding = false;
      }
    });
  }

 deleteTestimonial() {
  console.log("🟡 زر الديليت اتضغط");

  this._testimonialService.deleteTestimonial().subscribe({
    next: res => {
      console.log("🟢 السيرفر رد:", res);
      alert("تم الحذف");
      this.mine = null;
      this.loadTestimonials();
    },
    error: err => {
      console.log("🔴 حصل خطأ:", err);
      alert("Error: " + (err.error?.message || err.message));
    }
  });
}

}
