import { Component, OnInit } from '@angular/core';
import { UpdatePurchaseService } from '../../core/services/update-purchase.service';
import { IPurchase } from '../../core/models/purchase.model';
import { FormBuilder, FormGroup, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-update-purchase',
  templateUrl: './update-purchase.html',
  imports: [CommonModule, FormsModule, ReactiveFormsModule]
})
export class UpdatePurchaseComponent implements OnInit {

  purchases: IPurchase[] = [];
  loading = false;

  editId: string | null = null;
  editForm!: FormGroup;

  currentPage = 1;
  itemsPerPage = 4; // تعديل عدد العناصر لكل صفحة

  constructor(private purchaseService: UpdatePurchaseService, private fb: FormBuilder) {
    this.editForm = this.fb.group({
      status: ['', Validators.required],
      userSnapshot: this.fb.group({
        name: ['', Validators.required],
        phone: [''],
        address: ['']
      })
    });
  }

  ngOnInit(): void {
    this.load();
  }

  load() {
    this.loading = true;
    this.purchaseService.getAll().subscribe({
      next: res => {
        this.purchases = res.data;
        this.loading = false;
      },
      error: () => this.loading = false
    });
  }

  startEdit(p: IPurchase) {
    this.editId = p._id;
    this.editForm.patchValue({
      status: p.status,
      userSnapshot: p.userSnapshot
    });
  }

  cancelEdit() {
    this.editId = null;
    this.editForm.reset();
  }

  saveEdit(asAdmin = true) { // نسمح بتعديل أي بيانات
    if (!this.editId) return;
    if (this.editForm.invalid) return;

    const updatedData = this.editForm.value;

    this.purchaseService.updatePurchase(this.editId, updatedData, asAdmin)
      .subscribe({
        next: res => {
          const idx = this.purchases.findIndex(p => p._id === this.editId);
          if (idx > -1) this.purchases[idx] = res.data;
          this.cancelEdit();
        },
        error: err => {
          console.error(err);
          alert('خطأ أثناء التحديث');
        }
      });
  }

  get paginated() {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    return this.purchases.slice(start, start + this.itemsPerPage);
  }

  get totalPages() {
    return Math.ceil(this.purchases.length / this.itemsPerPage);
  }

  changePage(page: number) {
    if (page >= 1 && page <= this.totalPages) this.currentPage = page;
  }
}
