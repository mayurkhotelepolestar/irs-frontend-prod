import { Component, OnInit } from '@angular/core';
import { Router , ActivatedRoute } from '@angular/router';
import { GlobalService } from 'src/app/core/services/global/global.service';
import { CookieService } from 'ngx-cookie';
import { ToasterService } from 'src/app/core/services/toaster/toaster.service';
import { catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';
import { HttpClient } from '@angular/common/http';

import Swal from 'sweetalert2';
@Component({
  selector: 'app-dlf1',
  templateUrl: './dlf1.component.html',
  styleUrls: ['./dlf1.component.scss']
})
export class Dlf1Component implements OnInit {

  constructor(private route : ActivatedRoute , private http : HttpClient , private toaster : ToasterService, private cookieService:CookieService,private router:Router , private globalService :GlobalService ,) { }
  apihiting = false;
  dlfOneData : any ;
  ngOnInit(): void {
    this.route.queryParams.subscribe(queryParams =>{
      console.log(queryParams , 'SaveUrl')
      this.dlfOneData  = Object.values(queryParams);
      const cookieOptions = { secure: true, sameSite: 'Strict' };
      this.cookieService.put("authToken", this.dlfOneData , cookieOptions)
    })
    let obj = {

    }
     let hi = 'Hey How Are you?'
 
 this.globalService.postRequest('user/single-sign-on' , obj).subscribe(
      (res:any)=>{
        console.log(res, 'Mayur123')
        this.apihiting = false;
        const cookieOptions = { secure: true, sameSite: 'Strict' };
        this.cookieService.put("authToken", res.result && res.result.token , cookieOptions);
        this.toaster.showToaster('success','Login Succesfully')
        //  this.router.navigate(['/procurement/approve-request']);
        if(res && res.sc==1){
          // if(res.result && res.result.isnew==1){
          //   this.userId=res.result && res.result.id
          //   this.isotpform = false;
          //   this.isassistanceform=false;
          //   this.isresetpasswordForm = false;
          //   this.isloginform = false;
          //   this.isnewpasswordform=true;
          switch(res.result && res.result['role']){
            case 1:{
              this.router.navigate(['/procurement/approve-request']);
              break;
            }
            case 2:{
              this.router.navigate(['/procurement/approve-request']);
              break;
            }
            case 3:{
              this.router.navigate(['/procurement/approve-request']);
              break;
            }
            case 4:{
              this.router.navigate(['/store-operation']);
              break;
            }
            case 5:{
               this.router.navigate(['/delivery-confirmation']);
               break;
             }
          }
          }
       
        //   else{              
        //   // this.storeCookieData();
        //   // this.cookieService.put("authToken", res.result && res.result.token);
        //   // console.log(res.result.token , 'role', res.result)
        //   // this.toaster.showToaster('success',"Logged in successfully")
        //   // switch(res.result && res.result['role']){
        //   //   case 1:{
        //   //     this.router.navigate(['/procurement/approve-request']);
        //   //     break;
        //   //   }
        //   //   case 2:{
        //   //     this.router.navigate(['/procurement/approve-request']);
        //   //     break;
        //   //   }
        //   //   case 3:{
        //   //     this.router.navigate(['/procurement/approve-request']);
        //   //     break;
        //   //   }
        //   //   case 4:{
        //   //     this.router.navigate(['/store-operation']);
        //   //     break;
        //   //   }
        //   //   case 5:{
        //   //      this.router.navigate(['/delivery-confirmation']);
        //   //      break;
        //   //    }
        //   // }
        // }

        }  ,  (err: any) => {
          
         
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
      ,
      
      
    )    
    }
   
    
    
  
  
  

}
