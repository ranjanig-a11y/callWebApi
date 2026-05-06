import { Injectable ,inject} from '@angular/core';
import { HttpClient} from '@angular/common/http';
import { Observable } from 'rxjs';
import { Employee } from '../models/Employee';
@Injectable({
  providedIn: 'root',
})
export class EmployeeService {
  private http:HttpClient=inject(HttpClient);
  private baseUrl:string='http://localhost:5144/api/Employee/';
  // // private headers:HttpHeaders;
  // // token:string | null;
  // // constructor(){
  // //     this.token=sessionStorage.getItem("token");
  // //   this.headers=new HttpHeaders({'Authorization':'Bearer '+this.token});

  //   //this.headers.append("Authorization","Bearer "+token);
  // }
  getAllEmployees():Observable<Employee[]>{  //{headers: this.headers}
    return this.http.get<Employee[]>(this.baseUrl);
  }
  getEmployee(eid:number):Observable<Employee>{
    return this.http.get<Employee>(this.baseUrl+eid);
  }
  PostEmployee(emp:Employee):Observable<Employee>{
    return this.http.post<Employee>(this.baseUrl,emp);
}
putEmployee(eid:number,emp:Employee):Observable<Employee>{
  return this.http.put<Employee>(this.baseUrl+eid,emp);
}
deleteEmployee(eid:number):Observable<any>{
  return this.http.delete(this.baseUrl+eid);  
}
}