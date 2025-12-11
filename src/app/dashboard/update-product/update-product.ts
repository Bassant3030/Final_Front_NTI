// update-product.component.ts
import { Component, OnInit } from '@angular/core';
import { UpdateProductService } from '../../core/services/update-product.service';
import { CategoryService } from '../../core/services/category.service';
import { SubCategoryService } from '../../core/services/subcategory.service';
import { IProduct } from '../../core/models/product.model';
import { ICategory } from '../../core/models/category.model';
import { ISubCategory } from '../../core/models/subcategory.model';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-update-product',
  templateUrl: './update-product.html',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule]
})
export class UpdateProductComponent implements OnInit {
  products: IProduct[] = [];
  categories: ICategory[] = [];
  subCategories: ISubCategory[] = [];

  currentPage = 1;
  itemsPerPage = 6;

  editForm: FormGroup;
  editProductId: string | null = null;
  selectedImage: File | null = null;

  loadingCategories = false;
  loadingSubCategories = false;

  constructor(
    private productService: UpdateProductService,
    private categoryService: CategoryService,
    private subCategoryService: SubCategoryService,
    private fb: FormBuilder
  ) {
    this.editForm = this.fb.group({
      name: ['', Validators.required],
      desc: [''],
      price: [0, Validators.required],
      stock: [0, Validators.required],
      slug: ['', Validators.required],
      category: ['', Validators.required],
      subCategory: ['', Validators.required],
      isActive: [true]
    });
  }

  ngOnInit(): void {
    this.loadProducts();
    this.loadCategories();
    this.loadSubCategories();
  }

  loadProducts() {
    this.productService.getAllProducts().subscribe(res => {
      this.products = res.data.filter(p => !p.isDeleted);
    });
  }

  loadCategories() {
    this.loadingCategories = true;
    this.categoryService.getAllCategories().subscribe(res => {
      this.categories = res.data;
      this.loadingCategories = false;
    });
  }

  loadSubCategories() {
    this.loadingSubCategories = true;
    this.subCategoryService.getAllSubCategories().subscribe(res => {
      this.subCategories = res.data;
      this.loadingSubCategories = false;
    });
  }

  startEdit(product: IProduct) {
    if (this.loadingCategories || this.loadingSubCategories) return; // تأكد القوائم جاهزة
    this.editProductId = product._id!;
    this.editForm.patchValue({
      name: product.name,
      desc: product.desc,
      price: product.price,
      stock: product.stock,
      slug: product.slug,
      category: this.getCategoryName(product.category),
      subCategory: this.getSubCategoryName(product.subCategory),
      isActive: product.isActive
    });
    this.selectedImage = null;
  }

  cancelEdit() {
    this.editProductId = null;
    this.editForm.reset();
    this.selectedImage = null;
  }

  onFileSelected(event: any) {
    if (event.target.files && event.target.files.length > 0) {
      this.selectedImage = event.target.files[0];
    }
  }

  saveEdit() {
    if (!this.editProductId) return;

    const formData = new FormData();

    const categoryObj = this.categories.find(c => c.name === this.editForm.value.category);
    const subCategoryObj = this.subCategories.find(sc => sc.name === this.editForm.value.subCategory);

    formData.append('name', this.editForm.value.name);
    formData.append('desc', this.editForm.value.desc);
    formData.append('price', this.editForm.value.price);
    formData.append('stock', this.editForm.value.stock);
    formData.append('slug', this.editForm.value.slug);
    formData.append('category', categoryObj?._id || '');
    formData.append('subCategory', subCategoryObj?._id || '');
    formData.append('isActive', this.editForm.value.isActive);

    if (this.selectedImage) formData.append('img', this.selectedImage);

    this.productService.updateProduct(this.editProductId, formData).subscribe(res => {
      const index = this.products.findIndex(p => p._id === this.editProductId);
      if (index > -1) this.products[index] = res.data;
      this.cancelEdit();
    });
  }

  deleteProduct(id: string) {
    if (!confirm('هل أنتِ متأكدة من حذف المنتج؟')) return;
    this.productService.deleteProduct(id).subscribe(() => {
      this.products = this.products.filter(p => p._id !== id);
    });
  }

  getCategoryName(id: string): string {
    if (!this.categories) return '';
    const cat = this.categories.find(c => c._id === id);
    return cat ? cat.name : '';
  }

  getSubCategoryName(id: string): string {
    if (!this.subCategories) return '';
    const sub = this.subCategories.find(sc => sc._id === id);
    return sub ? sub.name : '';
  }

  get paginatedProducts() {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    return this.products.slice(start, start + this.itemsPerPage);
  }

  totalPages() {
    return Math.ceil(this.products.length / this.itemsPerPage);
  }

  changePage(page: number) {
    this.currentPage = page;
  }
}
