import { UpdateCategoryComponent } from './dashboard/update-category/update-category';
import { UserPurchasesComponent } from './layout/user-purchases/user-purchases';
import { RegisterComponent } from './register/register';
import { Routes } from '@angular/router';
import { Layout } from './layout/layout';
import { Home as LayoutHome } from './layout/home/home';
import { Products as LayoutProducts } from './layout/products/products';
import { Dashboard } from './dashboard/dashboard';
import { Home } from './dashboard/home/home';
import { AddProductComponent } from './dashboard/add-product/add-product';
import { LoginComponent } from './login/login';
import { NotFound } from './not-found/not-found';
import { ProductDetails } from './layout/product-details/product-details';
import { userGuard } from './core/guards/user-guard';
import { adminGuard } from './core/guards/admin-guard';
import { AddCategoryComponent } from './dashboard/add-category/add-category';
import { AddSubCategoryComponent } from './dashboard/add-sub-category/add-sub-category';
import { CartComponent } from './layout/cart/cart';


import { CategoryListComponent } from './layout/category-list/category-list';
import { AdminPurchasesComponent } from './dashboard/admin-purchases/admin-purchases';
import { UserHomeComponent } from './layout/user-home/user-home';
import { AdminHomeComponent } from './dashboard/admin-home/admin-home';
import { UpdateProductComponent } from './dashboard/update-product/update-product';
import { UpdateSubcategoryComponent } from './dashboard/update-subcategory/update-subcategory';
import { UpdatePurchaseComponent } from './dashboard/update-purchase/update-purchase';
import { AdminTestimonialsComponent } from './dashboard/admin-testimonial/admin-testimonial';
import { UserTestimonialsComponent } from './layout/user-testimonial/user-testimonial';
import { UsersComponent } from './dashboard/users/users';
import { AccountComponent } from './layout/account/account';
import { ContactUsComponent } from './layout/contact-us/contact-us';
import { AboutUsComponent } from './layout/about-us/about-us';


export const routes: Routes = [
    {path:"",component:Layout,children:[
    {path:"", redirectTo:"home",pathMatch:"full"},
    {path:"home",component:LayoutHome},
     { path: "user-home", component: UserHomeComponent },
    {path:"products",component:LayoutProducts},
    {path:"contact-us",component:ContactUsComponent},
    {path:"about-us",component:AboutUsComponent},
    {path:"account",component:AccountComponent, canActivate:[userGuard]},
    {path:"cart", component: CartComponent, canActivate:[userGuard]},
    {path:"testimonial", component: UserTestimonialsComponent, canActivate:[userGuard]},
    { path: 'categories', component: CategoryListComponent },
    { path: 'my-purchases', component: UserPurchasesComponent, canActivate: [userGuard] },
    {path:"products/:slug",component:ProductDetails}

//mydomain.com/products/product1
    ]},
    {path:"dashboard",component:Dashboard, canActivate:[adminGuard] , children:[
        {path:"home", component:Home},
        { path: 'update-product', component: UpdateProductComponent, canActivate: [adminGuard] },
        { path: 'update-purchase', component: UpdatePurchaseComponent, canActivate: [adminGuard] },
        { path: 'update-category', component: UpdateCategoryComponent, canActivate: [adminGuard] },
        { path: 'update-subcategory', component: UpdateSubcategoryComponent, canActivate: [adminGuard] },
         { path: "admin-home", component: AdminHomeComponent },
        {path:"products",component:AddProductComponent},
        { path: 'add-category', component: AddCategoryComponent, canActivate: [adminGuard] },
        { path: 'sub-category/add', component: AddSubCategoryComponent, canActivate: [adminGuard] },
        {path:'testimonials', component: AdminTestimonialsComponent, canActivate:[adminGuard]},
{ path: 'purchases', component: AdminPurchasesComponent, canActivate: [adminGuard] },
        {path:'users',component:UsersComponent}
    ]},
    {path:"login",component:LoginComponent},
    { path: "register", component:  RegisterComponent },
    {
        path:"**",component:NotFound
    }
];


// // داخل Layout (User)
// { path: 'my-purchases', component: UserPurchasesComponent, canActivate: [userGuard] },

// // داخل Dashboard (Admin)
// { path: 'purchases', component: AdminPurchasesComponent, canActivate: [adminGuard] },
