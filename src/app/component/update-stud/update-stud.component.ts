import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ValidationErrors, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NetCallService } from 'src/app/services/net-call.service';

@Component({
  selector: 'app-update-stud',
  templateUrl: './update-stud.component.html',
  styleUrls: ['./update-stud.component.css']
})
export class UpdateStudComponent implements OnInit{
  fg!: FormGroup
  successMsg=false
  idValues!:string
  constructor(private fb:FormBuilder, private sc:NetCallService, private route:Router, private ar:ActivatedRoute){
    
    
    this.fg=this.fb.group({
      stName:['', [Validators.required, Validators.pattern('^[a-zA-Z0-9_]{3,16}$')]],
      mobNo:['', [Validators.required, Validators.pattern('^[6-9]{1}\\d{9}$')]],
      email:['', [Validators.required, Validators.pattern('^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$')]],
      dob:['', [Validators.required, this.dateValid]],
      salary:['', [Validators.required, this.isPositive]]
    })
  }
  ngOnInit(): void {
    this.idValues=String(this.ar.snapshot.paramMap.get('id'))

    if(this.idValues){
      this.sc.viewById(this.idValues).subscribe((d)=>{
        this.fg.patchValue(d)
      })
    }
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
  updateInfo(){
    if(this.fg.valid){
      this.sc.updateById(this.idValues, this.fg.value).subscribe((data)=>{
        this.successMsg=true
        this.fg.reset()
        this.route.navigate(['/view'])
      })
    }
  }
}
