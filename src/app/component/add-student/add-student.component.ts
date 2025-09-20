import { Component } from '@angular/core';
import { AbstractControl, FormBuilder, FormControl, FormGroup, ValidationErrors, Validators } from '@angular/forms';
import { NetCallService } from 'src/app/services/net-call.service';

@Component({
  selector: 'app-add-student',
  templateUrl: './add-student.component.html',
  styleUrls: ['./add-student.component.css']
})
export class AddStudentComponent {
  fg!: FormGroup
  successMsg=false
  constructor(private fb:FormBuilder, private sc:NetCallService){
    this.fg=this.fb.group({
      stName:['', [Validators.required, Validators.pattern('^[a-zA-Z0-9_]{3,16}$')]],
      mobNo:['', [Validators.required, Validators.pattern('^[6-9]{1}\\d{9}$')]],
      email:['', [Validators.required, Validators.pattern('^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$')]],
      dob:['', [Validators.required, this.dateValid]],
      start:['', [Validators.required, this.dateValid]],
      end:['', [Validators.required, this.dateValid]],
      salary:['', [Validators.required, this.isPositive]]
    },{validators:this.dateRangeCheck})
  }

  dateRangeCheck(group:FormGroup): ValidationErrors | null {
    const startD=group.get('start')?.value
    const endD=group.get('end')?.value
    if(startD && endD && endD<startD){
      return {rangeCheck : true}
    }
    return null
  }

  isPositive(cont: AbstractControl): ValidationErrors|null{
    const val = cont.value
    if(val<0){
      return {negVal:true}
    }
    return null;
  }
  dateValid(cont:AbstractControl):ValidationErrors | null{
    const d=/^\d{4}-\d{2}-\d{2}$/
    if(!d.test(cont.value)){
      return {retVal:true}
    }
    return null
  }
  addInfo(){
    if(this.fg.valid){
      this.sc.addStudent(this.fg.value).subscribe(()=>{
        this.successMsg=true
        this.fg.reset()
      })
    }
  }
}
