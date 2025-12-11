import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TestimonialService } from '../../core/services/testimonial.service';
import { ITestimonial } from '../../core/models/testimonial.model';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule,RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
 testimonials: ITestimonial[] = [];
  loading = true;

  constructor(private _testimonialService: TestimonialService) {}

  ngOnInit(): void {
    this.loadTestimonials();
  }

  loadTestimonials() {
    this.loading = true;
    this._testimonialService.getUserTestimonials().subscribe(res => {
      // فقط testimonials المعروضة وغير المحذوفة
      this.testimonials = res.data.others.filter(t => t.isShown && !t.isDeleted);
      this.loading = false;
    });
  }
  
}
