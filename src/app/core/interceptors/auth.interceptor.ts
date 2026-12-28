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

    private readonly publicAuthPaths = [
      'user/login',
      'user/loginWithRecaptcha',
      'user/check-login',
      'user/forgot-password',
      'user/reset-password',
      'user/single-sign-on',
      'user/login-assistance'
    ];

    private readonly nonTrimFields = [
      'password',
      'oldPassword',
      'newPassword',
      'confirm_password',
      'recaptchaToken',
      'Authorization'
    ];

    intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
        const isPublicAuthRequest = this.publicAuthPaths.some(path => req.url.includes(path));
        let requestOptions: any = {};
        let token = localStorage.getItem('authToken');

        if (!isPublicAuthRequest && token) {
          if (req.body && typeof req.body === 'object' && !(req.body instanceof FormData)) {
            for (var key in req.body) {
              if (
                this.nonTrimFields.indexOf(key) === -1 &&
                typeof req.body[key] === 'string'
              ) {
                req.body[key] = req.body[key].trim();
              }
            }
          }

          requestOptions.headers = req.headers
            .set('Authorization', token)
            .set('x-subdomain', this.xSubdomain);
        }

        let copiedReq = req.clone(requestOptions);
        return next.handle(copiedReq).pipe(
          catchError((error: HttpErrorResponse) => {
            if (!isPublicAuthRequest && error.status === 401) {
              localStorage.removeItem('authToken');
              this.router.navigate(['/login']);
            }
            return throwError(error);
          })
        );
    }
}