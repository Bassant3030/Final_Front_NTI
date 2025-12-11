import { Component, OnInit } from '@angular/core';
import { ICategory } from '../../core/models/category.model';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { UpdateCategoryService } from '../../core/services/update-category.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-update-category',
  templateUrl: './update-category.html',
  imports: [FormsModule,ReactiveFormsModule,CommonModule],
})
export class UpdateCategoryComponent implements OnInit {
  categories: ICategory[] = [];
  editId: string | null = null;
  editForm!: FormGroup;
  selectedImage: File | null = null;

  // pagination
  currentPage = 1;
  itemsPerPage = 6;

  loading = false;

  constructor(private catService: UpdateCategoryService, private fb: FormBuilder) {
    this.editForm = this.fb.group({
      name: ['', Validators.required],
      slug: ['', Validators.required],
      description: ['']
    });
  }

  ngOnInit(): void {
    this.loadCategories();
  }

  loadCategories() {
    this.loading = true;
    this.catService.getAllCategories().subscribe({
      next: res => {
        this.categories = res.data.filter(c => !c.isDeleted);
        this.loading = false;
      },
      error: () => { this.loading = false; }
    });
  }

  // show edit form populated
 currentCategory: ICategory | null = null;

startEdit(cat: ICategory) {
  this.editId = cat._id || null;
  this.currentCategory = cat;

  this.editForm.patchValue({
    name: cat.name,
    slug: cat.slug,
    description: cat.description
  });

  this.selectedImage = null;
}


  cancelEdit() {
    this.editId = null;
    this.editForm.reset();
    this.selectedImage = null;
  }

  onFileChange(e: Event) {
    const input = e.target as HTMLInputElement;
    if (input.files && input.files.length) this.selectedImage = input.files[0];
  }

  saveEdit() {
    if (!this.editId) return;
    if (this.editForm.invalid) {
      this.editForm.markAllAsTouched();
      return;
    }

    const fd = new FormData();
    fd.append('name', this.editForm.value.name);
    fd.append('slug', this.editForm.value.slug);
    fd.append('description', this.editForm.value.description || '');
    if (this.selectedImage) fd.append('img', this.selectedImage);

    this.catService.updateCategory(this.editId, fd).subscribe({
      next: res => {
        // replace item in list
        const idx = this.categories.findIndex(c => c._id === this.editId);
        if (idx > -1) this.categories[idx] = res.data;
        this.cancelEdit();
      },
      error: err => {
        console.error(err);
        alert('حدث خطأ أثناء التحديث');
      }
    });
  }

  deleteCategory(id?: string) {
    if (!id) return;
    if (!confirm('هل أنتِ متأكدة من حذف هذه الفئة؟')) return;
    this.catService.deleteCategory(id).subscribe({
      next: () => {
        this.categories = this.categories.filter(c => c._id !== id);
        // adjust page if needed
        const totalPages = this.totalPages;
        if (this.currentPage > totalPages) this.currentPage = totalPages || 1;
      },
      error: err => {
        console.error(err);
        alert('خطأ أثناء الحذف');
      }
    });
  }

  // pagination helpers
  get paginated() {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    return this.categories.slice(start, start + this.itemsPerPage);
  }

  get totalPages() {
    return Math.ceil(this.categories.length / this.itemsPerPage);
  }

  changePage(page: number) {
    if (page < 1 || page > this.totalPages) return;
    this.currentPage = page;
  }
}
