import { Component, inject } from '@angular/core';
import { User } from '../../models/User';
import { UserService } from '../user-service';
import { Role } from '../../models/Role';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-register-component',
  imports: [FormsModule],
  templateUrl: './register-component.html',
  styleUrl: './register-component.css',
})
export class RegisterComponent {
  private userSvc: UserService = inject(UserService);
  user: User;
  errMsg: string;
  roles: Role[];
  confirmPassword: string;
  constructor() {
    this.user = new User(0, "", 0, "");
    this.errMsg = "";
    this.roles = [];
    this.confirmPassword = "";
    this.getRoles();
  }
  getRoles() {
    this.userSvc.getRoles().subscribe({
      next: (response: any) => {
        this.roles = response;
        this.errMsg = "";
      },
      error: (err) => {
        this.errMsg = err.error;
      }
    });
  }
  register() {
    if (this.user.password == this.confirmPassword) {
      this.userSvc.register(this.user).subscribe({
        next: (response: any) => {
          this.user = response;
          this.errMsg = "";
          alert("User successfully registered");
        },
        error: (err) => {
          this.errMsg = err.error;
        }
      });
    }
    else {
      alert("Passwords not matching");
    }
  }
}
