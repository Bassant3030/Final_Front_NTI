import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators, FormsModule } from '@angular/forms';
import { ProductService } from '../../core/services/product-service';
import { CategoryService } from '../../core/services/category.service';
import { SubCategoryService } from '../../core/services/subcategory.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-product',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './add-product.html',
  styleUrls: ['./add-product.css']
})
export class AddProductComponent implements OnInit {

  productForm!: FormGroup;
  categories: any[] = [];
  subCategories: any[] = [];
  selectedImage!: File | undefined; // ممكن تكون undefined

  constructor(
    private fb: FormBuilder,
    private productService: ProductService,
    private categoryService: CategoryService,
    private subCategoryService: SubCategoryService
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.loadCategories();
    this.loadSubCategories();
  }

  initForm() {
    this.productForm = this.fb.group({
      name: ['', Validators.required],
      desc: [''],
      price: ['', Validators.required],
      stock: ['', Validators.required],
      slug: ['', Validators.required],
      category: ['', Validators.required],
      subCategory: ['', Validators.required],
      isActive: [true],
      img: [null, Validators.required]
    });
  }

  loadCategories() {
    this.categoryService.getAllCategories().subscribe((res: any) => {
      this.categories = res.data;
    });
  }

  loadSubCategories() {
    this.subCategoryService.getAllSubCategories().subscribe((res: any) => {
      this.subCategories = res.data;
    });
  }

  onImageChange(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.selectedImage = file;
      this.productForm.patchValue({ img: file });
    }
  }

  submit() {
    if (this.productForm.invalid || !this.selectedImage) {
      alert('Please fill all required fields and select an image.');
      return;
    }

    const formData = new FormData();
    Object.keys(this.productForm.value).forEach(key => {
      if (key !== 'img') {
        formData.append(key, this.productForm.value[key]);
      }
    });

    formData.append('img', this.selectedImage);

    this.productService.createProduct(formData).subscribe(res => {
      alert('Product Added Successfully!');
      this.productForm.reset();
      this.selectedImage = undefined; // امسح الصورة بعد الإرسال
    });
  }
}
