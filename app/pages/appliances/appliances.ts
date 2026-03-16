import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Navbar } from '../../layout/navbar/navbar';

@Component({
  selector: 'app-appliances',
  imports: [FormsModule,Navbar],
  templateUrl: './appliances.html',
  styleUrl: './appliances.css',
})
export class Appliances {

  kitchen = [
    { name: 'Smart Fridge', watts: 120, on: true },
    { name: 'Convection Oven', watts: 0, on: false },
    { name: 'Dishwasher', watts: 0, on: false }
  ];

  livingRoom = [
    { name: 'Smart LED Strip', watts: 15, on: true },
    { name: 'UltraHD OLED TV', watts: 85, on: true },
    { name: 'Air Purifier', watts: 45, on: true },
    { name: 'HVAC System', watts: 850, on: true }
  ];
}
