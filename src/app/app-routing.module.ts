import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddStudentComponent } from './component/add-student/add-student.component';
import { ViewByIdComponent } from './component/view-by-id/view-by-id.component';
import { ViewAllComponent } from './component/view-all/view-all.component';
import { UpdateStudComponent } from './component/update-stud/update-stud.component';

const routes: Routes = [
  {path:'', redirectTo:'addStudent', pathMatch:'full'},
  {path:'addStudent', component:AddStudentComponent},
  {path:'viewById/:id', component:ViewByIdComponent},
  {path:'view', component:ViewAllComponent},
  {path:'view/:id', component:ViewAllComponent}, //Delete
  {path:'update/:id', component:UpdateStudComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
