import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Student } from 'src/app/model/student';
import { NetCallService } from 'src/app/services/net-call.service';

@Component({
  selector: 'app-view-by-id',
  templateUrl: './view-by-id.component.html',
  styleUrls: ['./view-by-id.component.css']
})
export class ViewByIdComponent implements OnInit{
  stud!:Student
  constructor(private ar:ActivatedRoute, private sc:NetCallService){}
  ngOnInit(): void {
    const id=this.ar.snapshot.paramMap.get('id')
    this.sc.viewById(id).subscribe((data)=>{
      this.stud=data
    })
  }
}
