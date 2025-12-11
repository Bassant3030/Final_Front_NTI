

import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { AuthService } from '../core/services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-layout',
  imports: [RouterOutlet,RouterLink,CommonModule],
  templateUrl: './layout.html',
  styleUrl: './layout.css',
})
export class Layout implements OnInit {
  name = '';
  isAdmin = false;
  isUser = false;

  constructor(private _authService: AuthService) {}

  ngOnInit(): void {
    this._authService.getUserData().subscribe((data) => {
      if (data) {
        this.name = data.name;

        this.isAdmin = data.role === 'Admin';
        this.isUser = data.role === 'User';
      } else {
        this.name = '';
        this.isAdmin = false;
        this.isUser = false;
      }
    });
  }

  logout() {
    this._authService.logOut();
  }
}



// import { Component, OnInit } from '@angular/core';
// import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
// import { AuthService } from '../core/services/auth.service';

// @Component({
//   selector: 'app-layout',
//   imports: [RouterOutlet,RouterLink,RouterLinkActive],
//   templateUrl: './layout.html',
//   styleUrl: './layout.css',
// })
// export class Layout implements OnInit{
// constructor(private _authService:AuthService){}
//   ngOnInit(): void {
//     this._authService.getUserData().subscribe((data)=>{
//       if(data){
//         this.name = data.name;
//         console.log(this.name);
//       }
//       else{
//         this.name='';
//       }
//     })
//   }

//   logout(){
//     this._authService.logOut();
//   }
// name='';

// }


