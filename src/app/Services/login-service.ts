import { Injectable, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';
import { LoginRequest } from '../Model/login-request';
import { Observable } from 'rxjs';
import { LoginResponse } from '../Model/login-response';

@Injectable({
  providedIn: 'root'
})
export class LoginService {

     http = inject(HttpClient);

    //  url:string = "Http://localhost:8081";
    url:string = "https://upi-transaction-management-springboot.onrender.com";


     loginService(login:LoginRequest):Observable<LoginResponse> {
       return this.http.post<LoginResponse>(`${this.url}/auth/login`,login,{});
     }
}
