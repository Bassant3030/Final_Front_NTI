import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { RouterLink } from '@angular/router';
import { environment } from '../../../environments/environment';

interface ICategory {
  _id: string;
  name: string;
  description: string;
  slug: string;
  image?: string;
}

@Component({
  selector: 'app-category-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './category-list.html',
  styleUrls: ['./category-list.css'],
})
export class CategoryListComponent implements OnInit {
  categories: ICategory[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadCategories();
  }

  loadCategories() {
    this.http.get<{ message: string; data: ICategory[] }>(`${environment.apiURL}/category`)
      .subscribe(res => {
        this.categories = res.data;
      }, err => {
        console.error('Error fetching categories', err);
      });
  }

  getImageUrl(filename: string) {
    return `${environment.apiURL}/uploads/${filename}`;
  }
}
