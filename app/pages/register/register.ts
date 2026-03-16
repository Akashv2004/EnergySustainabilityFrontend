import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  name: string = "";
  email: string = "";
  password: string = "";

  constructor(
    private http: HttpClient,
    private router: Router
  ) { }

  register() {

    const user = {
      name: this.name,
      email: this.email,
      password: this.password
    };

    this.http.post("https://localhost:7061/api/auth/register", user)
      .subscribe({

        next: (res) => {
          alert("Registration successful");
          this.router.navigate(['/login']);
        },

        error: (err) => {
          alert("Registration failed");
        }

      });

  }

  login(){
    this.router.navigate(['/login']);
  }

}
