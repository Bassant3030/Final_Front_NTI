import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CategoryService } from '../../core/services/category.service';
import { SubCategoryService } from '../../core/services/subcategory.service';

@Component({
  selector: 'app-add-sub-category',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './add-sub-category.html',
  styleUrls: ['./add-sub-category.css']
})
export class AddSubCategoryComponent implements OnInit {
  subCategoryForm!: FormGroup;
  categories: any[] = [];
  selectedImage!: File;

  constructor(
    private fb: FormBuilder,
    private categoryService: CategoryService,
    private subCategoryService: SubCategoryService
  ) {}

  ngOnInit(): void {
    this.subCategoryForm = this.fb.group({
      name: ['', Validators.required],
      description: [''],
      category: ['', Validators.required],
      img: [null, Validators.required]
    });

    this.loadCategories();
  }

  loadCategories() {
    this.categoryService.getAllCategories().subscribe(res => {
      this.categories = res.data;
    });
  }

  onImageChange(event: any) {
    const file = event.target.files?.[0];
    if (file) {
      this.selectedImage = file;
      this.subCategoryForm.patchValue({ img: file });
    }
  }

  submit() {
    if (this.subCategoryForm.invalid) {
      alert('Please fill all required fields and select an image.');
      return;
    }

    const formData = new FormData();
    formData.append('name', this.subCategoryForm.value.name);
    formData.append('description', this.subCategoryForm.value.description);
    formData.append('category', this.subCategoryForm.value.category);
    formData.append('image', this.selectedImage);

    this.subCategoryService.createSubCategory(formData).subscribe(res => {
      alert('SubCategory Added Successfully!');
      this.subCategoryForm.reset();
    });
  }
}
