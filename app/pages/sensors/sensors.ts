import { Component } from '@angular/core';
import { Navbar } from "../../layout/navbar/navbar";
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sensors',
  imports: [Navbar,FormsModule,CommonModule],
  templateUrl: './sensors.html',
  styleUrl: './sensors.css',
})
export class Sensors {
 sensors = [
    {
      status: "ONLINE",
      name: "Main Intake Flow",
      id: "SN-001",
      location: "Basement",
      value: "42.5 L/min"
    },
    {
      status: "ONLINE",
      name: "Server Rack A1",
      id: "SN-002",
      location: "Data Center",
      value: "24.2 °C"
    },
    {
      status: "WARNING",
      name: "Office Humidity",
      id: "SN-003",
      location: "Floor 2 East",
      value: "68%"
    },
    {
      status: "ONLINE",
      name: "HVAC Voltage",
      id: "SN-004",
      location: "Rooftop",
      value: "238 V"
    },
    {
      status: "OFFLINE",
      name: "Lobby Sensor",
      id: "SN-005",
      location: "Ground Floor",
      value: "0.0 °C"
    }
  ];
}
