import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Student } from '../model/student';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class NetCallService {
  apiUrl = "https://ec2-15-206-185-215.projects.wecreateproblems.com/proxy/3000/student"
  constructor(private hCall:HttpClient) { }

  addStudent(st:Student):Observable<any>{
    return this.hCall.post(this.apiUrl, st)
  }
  viewAll():Observable<any>{
    return this.hCall.get(this.apiUrl)
  }
  viewById(id:any):Observable<any>{
    return this.hCall.get(this.apiUrl+'/'+id)
  }
  deleteById(id: any):Observable<any>{
    return this.hCall.delete(this.apiUrl+'/'+id)
  }
  updateById(id: any, st:Student):Observable<any>{
    return this.hCall.put(this.apiUrl+'/'+id, st)
  }
}
