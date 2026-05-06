
import { Component, inject } from '@angular/core';
import { EmployeeService } from '../employee-service';
import { Employee } from '../../models/Employee';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-employee-component',
  imports: [CommonModule,FormsModule],
  templateUrl: './employee-component.html',
  styleUrl: './employee-component.css',
})
export class EmployeeComponent {

  private empSvc:EmployeeService=inject(EmployeeService);
  emps:Employee[];
  errMsg:string;
  emp:Employee;
  constructor(){
   this.emps=[];
    this.errMsg='';
    this.emp=new Employee(0,"",0,0);
    this.showAllEmployees();
  }
  showAllEmployees(){
    this.empSvc.getAllEmployees().subscribe({
      next:(response:any)=>{
        this.emps=response;
        this.errMsg='';
      },
      error:(err)=>{
        this.errMsg=err.message;
      }
    });
  }
  showEmployee(){
    this.empSvc.getEmployee(this.emp.empId).subscribe({
      next:(response:any)=>{
        this.emp=response;
        this.errMsg="";
      },
      error:(err)=>{
        console.log(err);
        this.errMsg=err.message;
      }
    });
  }
  saveEmployee(){
    this.empSvc.PostEmployee(this.emp).subscribe({
      next:(response:any)=>{
        this.emp=response;
        this.errMsg="";
        alert("Employee saved successfully");
        this.showAllEmployees();
      },
      error:(err)=>{
        this.errMsg=err.message;
      }
    });
  }
  newEmployee(){
    this.emp=new Employee(0,"",0,0);
  }
  updateEmployee(){
    this.empSvc.putEmployee(this.emp.empId,this.emp).subscribe({
      next:(response:any)=>{ 
        this.emp=response;
        this.errMsg="";
        alert("Employee updated successfully");
        this.showAllEmployees();
      },
      error:(err)=>{
        this.errMsg=err.message;
      }
    });   

}
deleteEmployee(){
  this.empSvc.deleteEmployee(this.emp.empId).subscribe({
    next:(response:any)=>{
      this.errMsg="";
      alert("Employee deleted successfully");
      this.showAllEmployees();
    },
    error:(err)=>{
      this.errMsg=err.message;
    }
  });
}
}