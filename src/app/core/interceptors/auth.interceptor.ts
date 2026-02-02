import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent ,  HttpErrorResponse } from "@angular/common/http";
import { Observable  ,  throwError} from "rxjs";
import { AuthService } from '../services/auth/auth.service';
import { Injectable } from '@angular/core';
import { CookieService } from "ngx-cookie";
import { environment } from "src/environments/environment";
import { catchError } from 'rxjs/operators';
import { Router } from '@angular/router';
@Injectable({
    providedIn: 'root'
  })
  
export class AuthInterceptor implements HttpInterceptor {
    
    xSubdomain:any;
    constructor(private authService: AuthService,private cookieService:CookieService , private router : Router){
        this.xSubdomain = 'approvals.dlf.in'
    }

    intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {

        let requestOptions: any = {};
        let token = localStorage.getItem('authToken');
    console.log( token, 'checkToken')
      if(token){            
        console.log( token, 'checkToken2')
             for(var key in req.body){
                 if(typeof(req.body[key])=='string'){
                    req.body[key] = req.body[key].trim();
                 }
             }
        
            requestOptions.headers = req.headers.append('Authorization', token)
            .set('x-subdomain', this.xSubdomain)
         
        }        
        let copiedReq = req.clone(requestOptions);
        return next.handle(copiedReq).pipe(
          catchError((error: HttpErrorResponse) => {
            if (error.status === 401) {
                // this.cookieService.remove('authToken');
                localStorage.removeItem("authToken")
                this.router.navigate(['/login'])// Log out the user if the token is invalid
            }
            return throwError(error);
          })
        );
    }
}