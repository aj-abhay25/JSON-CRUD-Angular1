import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { AddStudentComponent } from './component/add-student/add-student.component';
import { ViewAllComponent } from './component/view-all/view-all.component';
import { ViewByIdComponent } from './component/view-by-id/view-by-id.component';
import { HttpClientModule } from '@angular/common/http';
import { ReactiveFormsModule } from '@angular/forms';
import { UpdateStudComponent } from './component/update-stud/update-stud.component';

@NgModule({
  declarations: [
    AppComponent,
    AddStudentComponent,
    ViewAllComponent,
    ViewByIdComponent,
    UpdateStudComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    ReactiveFormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
