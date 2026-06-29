import { inject, Injectable} from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { DepositModel } from '../Model/deposit';



@Injectable({
  providedIn: 'root'
})
export class UserService {

    http = inject(HttpClient); 
    
    // url:string = "Http://localhost:8081";
    url: string = "https://upi-transaction-management-springboot.onrender.com";

    transferService(userData: DepositModel) {

        const token = localStorage.getItem('upitoken');
        if(!token){
            throw new Error('Token not found');
        }
        const payload = token.split('.')[1];
        const decoded = JSON.parse(atob(payload));
        const email = decoded.sub;
        return this.http.post(`${this.url}/transaction/send/${email}/${userData.accountNo}/${userData.balance}`,{},{responseType:'text'});
    }

}
