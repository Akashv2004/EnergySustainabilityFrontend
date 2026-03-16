import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class Service {
  private api='https://localhost:7061/api'

  constructor(private http:HttpClient){}

  register(data:any){
  return this.http.post(`${this.api}/auth/register`,data);
}

login(data:any){
  return this.http.post(`${this.api}/auth/login`,data);
}
}
