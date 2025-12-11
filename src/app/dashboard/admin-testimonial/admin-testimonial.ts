import { Component, OnInit } from '@angular/core';
import { TestimonialService } from '../../core/services/testimonial.service';
import { ITestimonial } from '../../core/models/testimonial.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-testimonials',
  standalone: true,      // مهم جدًا
  imports: [CommonModule],
  templateUrl: './admin-testimonial.html',
  styleUrls: ['./admin-testimonial.css']
})
export class AdminTestimonialsComponent implements OnInit {
  testimonials: ITestimonial[] = [];
  loading = true;

  // Pagination
  currentPage = 1;
  itemsPerPage = 6;
  totalPages = 1;

  constructor(private _testimonialService: TestimonialService) {}

  ngOnInit(): void {
    this.loadTestimonials();
  }

  loadTestimonials() {
    this.loading = true;
    this._testimonialService.adminGetAll().subscribe(res => {
      this.testimonials = res.data;
      this.totalPages = Math.ceil(this.testimonials.length / this.itemsPerPage);
      this.loading = false;
    });
  }

  toggleShow(t: ITestimonial) {
    if (!t._id) return;
    this._testimonialService.toggleShow(t._id).subscribe(res => {
      alert(res.message);
      this.loadTestimonials();
    });
  }

  get paginatedTestimonials() {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    const end = start + this.itemsPerPage;
    return this.testimonials.slice(start, end);
  }

  goToPage(page: number) {
    if (page < 1 || page > this.totalPages) return;
    this.currentPage = page;
  }
}
