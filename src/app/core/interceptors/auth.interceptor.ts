import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent } from "@angular/common/http";
import { Observable } from "rxjs";
import { AuthService } from '../services/auth/auth.service';
import { Injectable } from '@angular/core';
import { CookieService } from "ngx-cookie";
import { environment } from "src/environments/environment";

@Injectable({
    providedIn: 'root'
  })
export class AuthInterceptor implements HttpInterceptor {
    xSubdomain:any;
    constructor(private authService: AuthService,private cookieService:CookieService){
        this.xSubdomain = environment.apiUrl.split('.').slice(0, -2).join('.').slice(environment.apiUrl.indexOf(':') + 3)
    }

    intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {

        let requestOptions: any = {};
        let token = 'authToken';
      if(this.cookieService.get(token)){            
           
             for(var key in req.body){
                 if(typeof(req.body[key])=='string'){
                    req.body[key] = req.body[key].trim();
                 }
             }
            requestOptions.headers = req.headers.append('Authorization', this.cookieService.get(token))
            .append('x-subdomain', this.xSubdomain)
         
        }        
        let copiedReq = req.clone(requestOptions)
        return next.handle(copiedReq);
    }
}