import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-about-us',
  templateUrl: './about-us.html',
  styleUrls: ['./about-us.css'],
  standalone: true,
  imports: [CommonModule, RouterModule]
})
export class AboutUsComponent {}
