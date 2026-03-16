import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [FormsModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar implements OnInit {
  username: string = "";
  constructor(private router: Router) { }

  ngOnInit() {
    const user = localStorage.getItem("user");
    if (user) {
      const parsedUser = JSON.parse(user);
      this.username = parsedUser.name;
      console.log(this.username);
    }
  }
  dashboard() {
    this.router.navigate(['/dashboard'])
  }
  appliances() {
    this.router.navigate(['/appliances']);
  }

  sensors() {
    this.router.navigate(['/sensors'])
  }
  alerts() {
    this.router.navigate(['/alerts'])
  }
  settings(){
    this.router.navigate(['/settings'])
  }


}
