import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Navbar } from "../../layout/navbar/navbar";

@Component({
  selector: 'app-settings',
  imports: [FormsModule, Navbar],
  templateUrl: './settings.html',
  styleUrl: './settings.css',
})
export class Settings {
  user = {
    firstName: "Alex",
    lastName: "Chen",
    email: "alex.chen@ecopilot.com"
  };

  twoFactor = true;
}
