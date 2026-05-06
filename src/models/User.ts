export class User{
    userId:number;
    userName:string;
    roleId:number;
    password:string;


constructor(uid:number,uname:string,rid:number,pwd:string){
    this.userId=uid;
    this.userName=uname;
    this.roleId=rid;
    this.password=pwd;
 

}
}
