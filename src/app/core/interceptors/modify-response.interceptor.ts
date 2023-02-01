import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent, HttpResponse } from "@angular/common/http";
import { Observable } from "rxjs";
import { tap } from 'rxjs/operators';
import { ToasterService } from "../services/toaster/toaster.service";
import { Injectable } from "@angular/core";
import { Router } from "@angular/router";
import { AuthService } from "../services/auth/auth.service";
import Swal from 'sweetalert2';
@Injectable()
export class ModifyResponseInterceptor implements HttpInterceptor {

    constructor(private toaster: ToasterService,
        private router: Router,private authService:AuthService) { }

    intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
        return next.handle(req).pipe(
            tap(res => {
                if (res instanceof HttpResponse) {
                    console.log(res,"resss")
                    if (res.status == 200 && +res.body['sc'] == 0) {
                        
                        this.toaster.showToaster('error',res.body && res.body.result['message']);
                        setTimeout(() => {
                            // if(this.authService.isBgv.value)
                            //   this.router.navigate(['bgv/login'])
                            // else if(this.authService.isVendor.value)
                            //   this.router.navigate(['vendor/login'])
                            // else if(this.authService.isSingleSignIn.value)
                            //   this.router.navigate(['/signout'])
                            // else
                              this.router.navigate(['/login']);
                        }, 0);
                    } else if(res.status == 200 && +res.body['sc'] == -1){
                        if(typeof(res.body && res.body.result['message'])!='string'){
                            this.toaster.showToaster("error","Something Went Wrong!")
                        }
                        else
                        this.toaster.showToaster('error',res.body && res.body.result['message']);
                    }
                }
            }, err => {
                console.log(err,"errrr")
                if (err.status == 0) {
                    this.toaster.showToaster('error','Please check your network and try again!!')
                } else {
                    if (err.status == 500 || err.status == 502) {
                        this.toaster.showToaster('error','Please check your network and try again.')
                    } else if (err.status == 400) {
                        if(err && err.error && err.error.sc==0)
                        this.toaster.showToaster('error',err.error && err.error.error && err.error.error.message)
                       
                        Swal.fire({
                            title: err.error.error.message,
                                   showConfirmButton: true,
                                  
                                   confirmButtonText: "OK",
                                  
                                   icon: 'warning'
                            
                         }).then(ok => {
                            if (ok) {
                                window.close();
                                
                              }
                         });
                         
                    }

                    else if(err.status==401){
                        this.toaster.showToaster('error',err && err.error && err.error.error.message);
                        
                        Swal.fire({
                            title: err.error.error.message,
                                   showConfirmButton: true,
                                 
                                   confirmButtonText: "OK",
                                 
                                   icon: 'warning'
                            
                         }).then(ok => {
                            if (ok) {
                                window.close();
                                
                              }
                         });
                        // this.router.navigate(['/login']);
                       
                    }
                    
                     else { 
                        this.toaster.showToaster('error',err && err.error && err.error.error.message)
                    }
                }
            }
            ))
    }
}