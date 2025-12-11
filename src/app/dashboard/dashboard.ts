import { Component, OnInit } from '@angular/core';
import { RouterOutlet, RouterLink, Router } from '@angular/router';
import { AuthService } from '../core/services/auth.service';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  imports: [RouterOutlet,RouterLink, HttpClientModule,ReactiveFormsModule,CommonModule,FormsModule  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit{
name=''
constructor(private _auth:AuthService,private _router:Router){}
  ngOnInit(): void {
  this._auth.getUserData().subscribe(data=>{
    if(data){
      this.name = data.name;
    }
    else{
//
      this.name=''
    }
  })
  }
logout(){
  this._router.navigate(['/home'])
this._auth.logOut();
}
}
