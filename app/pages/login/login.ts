import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router'; 
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  email: string = "";
  password: string = "";

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  login(){

    const loginData = {
      email: this.email,
      password: this.password
    };

    this.http.post("https://localhost:7061/api/auth/login", loginData)
    .subscribe({

      next: (res:any) => {

        // console.log(res);

        localStorage.setItem("user", JSON.stringify(res));

        this.router.navigate(['/dashboard']);
      },

      error: (err) => {
        alert("Invalid credentials");
      }

    });

  }
  Create(){
    this.router.navigate(['/register']);
  }

}

