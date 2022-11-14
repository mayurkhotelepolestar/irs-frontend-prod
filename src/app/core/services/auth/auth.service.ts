import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs'
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../environments/environment';
import * as _ from 'underscore';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  userInfo = new BehaviorSubject(null);
  userRole = new BehaviorSubject(null);
  isDesktop = new BehaviorSubject(true);
  completeUrl = new BehaviorSubject(null);
  headerData = new BehaviorSubject(null);
  constructor(private httpClient: HttpClient) {
  }

  validateToken() {
    return new Promise((resolve, reject) => {
      this.httpClient.get(environment.apiUrl + 'user/get-user-details').subscribe(
        (res:any) => {
          console.log(res, 'USER')
           if(res && res.sc==1){

            let roles = [
             'ADMIN',
            'USER',
            'IT_PROCUREMENT',
            'IT_HELPDESK',
            'VENDOR'
            ]
            console.log()
            //  res['result'].role=1
            let role = roles[(+(res['result'] && res['result'].role))-1];
            res['result'].role_name= role;
             this.userInfo.next(res.result)
             
          let ua = navigator.userAgent;
          if (/Android|webOS|iPhone|iPod|BlackBerry|IEMobile|Opera Mini|Mobile|mobile|CriOS/i.test(ua))
            this.isDesktop.next(false);
          else
            this.isDesktop.next(true);

          resolve({ isValidToken: true })
           }
        },
        err => {
          reject({ isValidToken: false });
        }
      )
    })
  }
}
