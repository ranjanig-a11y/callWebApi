export class Employee{
    empId:number;
    empName:string;
    salary:number;
    deptNo:number;
    constructor(eid:number,ename:string,sal:number,dno:number){
        this.empId=eid;
        this.empName=ename;
        this.salary=sal;
        this.deptNo=dno;
    }
}