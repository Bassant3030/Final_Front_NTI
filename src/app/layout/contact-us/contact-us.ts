import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact-us',
  templateUrl: './contact-us.html',
  styleUrls: ['./contact-us.css'],
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class ContactUsComponent {
  formData = { name: '', email: '', message: '' };

  sendMessage() {
    alert(`Thank you ${this.formData.name}, your message has been sent!`);
    this.formData = { name: '', email: '', message: '' };
  }
}
