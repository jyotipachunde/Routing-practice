import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
//import { AppComponent } from './app.component';
import { HomedashComponent } from './component/homedash/homedash.component';
import { UsersdashComponent } from './component/usersdash/usersdash.component';
import { ProductsdashComponent } from './component/productsdash/productsdash.component';
import { FairsdashComponent } from './component/fairsdash/fairsdash.component';
import { PageNotFoundComponent } from './component/page-not-found/page-not-found.component';
import { UserfComponent } from './component/userf/userf.component';
import { UserdetailsComponent } from './component/userdetails/userdetails.component';
 const appRoutes:Routes=[
  {
    path:"",
    component:HomedashComponent
  },
  {
    path:"home",
    component:HomedashComponent
  },
  {
    path:"users",
    component:UsersdashComponent
  },
  {
    path:"users/adduser",
    component:UserfComponent
  },
  {
    path:"users/:userid",
    component:UserdetailsComponent
  },
  {
    path:"users/:userid/edit",
    component:UserfComponent
  },
  {
    path:"products",
    component:ProductsdashComponent
  },
  {
    path:"fairs",
    component:FairsdashComponent
  },
  {
    path:"pagenotfound",
    component:PageNotFoundComponent
  },
  {
    path:'**',
    redirectTo:"pagenotfound",

  }
 ]

@NgModule({
 imports :[RouterModule.forRoot(appRoutes)],
 exports:[RouterModule]
})
export class AppRoutingModule {
 
}
