import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { map, Observable, of } from 'rxjs';
import { Student } from 'src/app/model/student';
import { NetCallService } from 'src/app/services/net-call.service';

@Component({
  selector: 'app-view-all',
  templateUrl: './view-all.component.html',
  styleUrls: ['./view-all.component.css']
})
export class ViewAllComponent implements OnInit{
  data$:Observable<Student[]>=of([])
  finalData$:Observable<Student[]>=of([])
  idValue!:string
  constructor(private sc:NetCallService, private route:Router, private ar:ActivatedRoute){

  }
  ngOnInit(): void {
    this.idValue=String(this.ar.snapshot.paramMap.get('id'))
    if(this.idValue){
      this.deleteRec(this.idValue)
    }
    this.getData();
  }
  getData(){
    this.data$=this.sc.viewAll()
    this.finalData$=this.data$
    .pipe(map((d)=> d.sort((a:Student, b:Student)=> a.stName.localeCompare(b.stName))));
  }

  searchValue(e: any){
    const valGiven=e.target.value
    if(!valGiven){
      this.finalData$=this.data$
      return
    }
    else{
      this.finalData$=this.data$.pipe(
        map((students)=>{
          return students.filter((st=>
            st.id.toString().includes(valGiven) ||
            st.stName.toString().includes(valGiven)
          ))
        })
      )
    }
  }

  deleteRec(id:any){
    this.sc.deleteById(id).subscribe((d)=>{
      this.route.navigate(['/view'])
    })
  }
}
