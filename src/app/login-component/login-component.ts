import { Component, inject, StreamingResourceOptions } from '@angular/core';
import { UserService } from '../user-service';
import { User } from '../../models/User';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Role } from '../../models/Role';

@Component({
  selector: 'app-login-component',
  imports: [FormsModule],
  templateUrl: './login-component.html',
  styleUrl: './login-component.css',
})
export class LoginComponent {
  private userSvc: UserService = inject(UserService);
  username: string;
  password: string;
  user: User;
  errMsg: string;
  router: Router = new Router();
  roles: Role[] = [];
  constructor() {
    this.username = "";
    this.password = "";
    this.errMsg = "";
    this.user = new User(0, "", 0, "");
  }
  login() {
    this.userSvc.login(this.username, this.password).subscribe({
        next: (response: any) => {
          this.user = response;
          this.errMsg = "";
          alert("Login successful");
          this.userSvc.getRoles().subscribe({
            next: (response: any) => {
              this.roles = response;
              let role = this.roles.find(r => r.roleId == this.user.roleId);
              let roleName: string | null = role!.roleName;
              sessionStorage.setItem("username", this.user.userName);
              sessionStorage.setItem("rolename", roleName);
              let secretkey = "I am Bond, James Bond. I am the best spy in the world. I am invincible.";
              this.userSvc.getToken(this.user.userName, roleName, secretkey).subscribe({
                next: (response: any) => {
                  console.log(response);
                  let token: string = response;
                  sessionStorage.setItem("token", token);
                },
                error: (err) => {
                  console.log(err);
                  this.errMsg = err.error;
                }
              });
              this.router.navigateByUrl('/home');
            }
          });  
        },
        error: (err) => {
          this.errMsg = err.error;
        }
      });
  }
}
