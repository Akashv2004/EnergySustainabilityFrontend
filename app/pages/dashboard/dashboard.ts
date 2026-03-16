import { Component,AfterViewInit, OnInit } from '@angular/core';
import { Sidenavbar } from '../../layout/sidenavbar/sidenavbar';
import { Navbar } from '../../layout/navbar/navbar';
import Chart from 'chart.js/auto';

@Component({
  selector: 'app-dashboard',
  imports: [Navbar],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements AfterViewInit {
  
ngAfterViewInit(){

new Chart("energyChart",{
type:"bar",

data:{
labels:["08:00","10:00","12:00","14:00","16:00","18:00","20:00"],

datasets:[
{
label:"Energy",
data:[5,8,14,11,15,20,16],
backgroundColor:"#22c55e"
},
{
label:"Water",
data:[6,7,13,12,14,18,17],
backgroundColor:"#94a3b8"
}
]
}

});

}

}
