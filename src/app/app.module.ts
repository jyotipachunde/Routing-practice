import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import {HttpClientModule} from '@angular/common/http'
import {MatCardModule} from'@angular/material/card'
import {MatChipsModule} from'@angular/material/chips'
import {MatButtonModule} from'@angular/material/button';
import {MatDialogModule} from'@angular/material/dialog'



import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { UsersdashComponent } from './component/usersdash/usersdash.component';
import { ProductsdashComponent } from './component/productsdash/productsdash.component';
import { HomedashComponent } from './component/homedash/homedash.component';
import { FairsdashComponent } from './component/fairsdash/fairsdash.component';
import { NavbarComponent } from './component/navbar/navbar.component';
import { AppRoutingModule } from './app-routing.module';
import { RouterModule } from '@angular/router';
import { PageNotFoundComponent } from './component/page-not-found/page-not-found.component';
import { UserfComponent } from './component/userf/userf.component';
import { UserdetailsComponent } from './component/userdetails/userdetails.component';
import { ReactiveFormsModule } from '@angular/forms';
import { GetcComponent } from './component/getc/getc.component';

@NgModule({
  declarations: [
    AppComponent,
    UsersdashComponent,
    ProductsdashComponent,
    HomedashComponent,
    FairsdashComponent,
    NavbarComponent,
    PageNotFoundComponent,
    UserfComponent,
    UserdetailsComponent,
    GetcComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    RouterModule,
    ReactiveFormsModule,
    HttpClientModule,
    MatCardModule,
    MatChipsModule,
    MatButtonModule,
    MatDialogModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
