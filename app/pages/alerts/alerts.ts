import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Navbar } from '../../layout/navbar/navbar';

@Component({
  selector: 'app-alerts',
  standalone: true,
  imports: [CommonModule,Navbar],
  templateUrl: './alerts.html',
})
export class alerts {

alerts = [
{
title:"Unusual Water Flow Detected",
location:"Master Bathroom",
time:"12 mins ago",
type:"critical"
},
{
title:"High Peak Energy Demand",
location:"Kitchen",
time:"48 mins ago",
type:"warning"
},
{
title:"Software Update Available",
location:"System",
time:"2 hours ago",
type:"info"
},
{
title:"Battery Low: Window Sensor",
location:"Front Porch",
time:"5 hours ago",
type:"warning"
}
];

}
