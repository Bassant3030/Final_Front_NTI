import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CategoryService } from '../../core/services/category.service';

@Component({
  selector: 'app-add-category',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './add-category.html',
  styleUrls: ['./add-category.css']
})
export class AddCategoryComponent implements OnInit {
  categoryForm!: FormGroup;
  selectedImage!: File;

  constructor(private fb: FormBuilder, private categoryService: CategoryService) {}

  ngOnInit(): void {
    this.categoryForm = this.fb.group({
      name: ['', Validators.required],
      slug: ['', Validators.required],
      description: [''],
      img: [null, Validators.required]
    });
  }

  onImageChange(event: any) {
  const file = event.target.files?.[0];
  if (file) {
    this.selectedImage = file;
    // لتأكيد أن الفورم يعرف أن الحقل غير فارغ
    this.categoryForm.patchValue({ img: file });
  }
}


  submit() {
    if (this.categoryForm.invalid || !this.selectedImage) {
      alert('Please fill all required fields and select an image.');
      return;
    }

    const formData = new FormData();
    formData.append('name', this.categoryForm.value.name);
    formData.append('slug', this.categoryForm.value.slug);
    formData.append('description', this.categoryForm.value.description);
    formData.append('img', this.selectedImage);

    this.categoryService.createCategory(formData).subscribe({
      next: res => {
        alert('Category Added Successfully!');
        this.categoryForm.reset();
      },
      error: err => {
        console.error(err);
        alert('Error adding category. Check console.');
      }
    });
  }
}
