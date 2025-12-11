import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UpdateSubcategoryService } from '../../core/services/update-subcategory.service';
import { CategoryService } from '../../core/services/category.service';
import { ISubCategory } from '../../core/models/subcategory.model';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';

@Component({
  selector: 'app-update-subcategory',
  templateUrl: './update-subcategory.html',
  imports: [CommonModule, FormsModule, ReactiveFormsModule]
})
export class UpdateSubcategoryComponent implements OnInit {

  subcategories: ISubCategory[] = [];
  categories: any[] = []; // عرض اسم الكاتيجوري

  loading = false;

  editId: string | null = null;
  current: ISubCategory | null = null;
  editForm!: FormGroup;

  selectedImage: File | null = null;
  preview: string | null = null;

  currentPage = 1;
  itemsPerPage = 6;

  constructor(
    private subService: UpdateSubcategoryService,
    private categoryService: CategoryService,
    private fb: FormBuilder
  ) {
    this.editForm = this.fb.group({
      name: ['', Validators.required],
      description: [''],
      category: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.load();
    this.loadCategories(); // تحميل الكاتيجوريز
  }

  loadCategories() {
    this.categoryService.getAllCategories().subscribe({
      next: res => {
        this.categories = res.data;
      }
    });
  }

  load() {
    this.loading = true;

    this.subService.getAll().subscribe({
      next: res => {
        this.subcategories = res.data.filter(x => !x.isDeleted);
        this.loading = false;
      },
      error: () => this.loading = false
    });
  }

  /** إرجاع اسم الكاتيجوري */
  getCategoryName(id: string) {
    return this.categories.find(c => c._id === id)?.name || 'Unknown';
  }

  startEdit(sub: ISubCategory) {
    this.editId = sub._id || null;
    this.current = sub;

    this.editForm.patchValue({
      name: sub.name,
      description: sub.description,
      category: sub.category
    });

    this.selectedImage = null;
    this.preview = null;
  }

  cancelEdit() {
    this.editId = null;
    this.current = null;
    this.editForm.reset();
    this.selectedImage = null;
    this.preview = null;
  }

  onFileChange(event: any) {
    const file = event.target.files?.[0];
    if (file) {
      this.selectedImage = file;

      const reader = new FileReader();
      reader.onload = e => this.preview = e.target?.result as string;
      reader.readAsDataURL(file);
    }
  }

  saveEdit() {
    if (!this.editId) return;

    const fd = new FormData();
    fd.append('name', this.editForm.value.name);
    fd.append('description', this.editForm.value.description || '');
    fd.append('category', this.editForm.value.category);

    if (this.selectedImage) fd.append('image', this.selectedImage);

    this.subService.update(this.editId, fd).subscribe({
      next: res => {
        const index = this.subcategories.findIndex(s => s._id === this.editId);
        if (index > -1) this.subcategories[index] = res.data;

        this.cancelEdit();
      }
    });
  }

  deleteSub(id?: string) {
    if (!id) return;
    if (!confirm("هل أنتِ متأكدة من الحذف؟")) return;

    this.subService.delete(id).subscribe({
      next: () => {
        this.subcategories = this.subcategories.filter(s => s._id !== id);
        if (this.currentPage > this.totalPages)
          this.currentPage = this.totalPages || 1;
      }
    });
  }

  get paginated() {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    return this.subcategories.slice(start, start + this.itemsPerPage);
  }

  get totalPages() {
    return Math.ceil(this.subcategories.length / this.itemsPerPage);
  }

  changePage(page: number) {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
    }
  }
}
