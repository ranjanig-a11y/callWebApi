import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { EmployeeComponent } from "./employee-component/employee-component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,RouterLink,RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'callWebApi';
  username:string|null;
  constructor(){
    this.username=sessionStorage.getItem("username");
  }
}
