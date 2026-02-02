import { Component, OnInit } from '@angular/core';
import { Router , ActivatedRoute } from '@angular/router';
import { GlobalService } from 'src/app/core/services/global/global.service';
import { CookieService } from 'ngx-cookie';
import { ToasterService } from 'src/app/core/services/toaster/toaster.service';
 
import Swal from 'sweetalert2';
@Component({
  selector: 'app-dlf1',
  templateUrl: './dlf1.component.html',
  styleUrls: ['./dlf1.component.scss']
})
export class Dlf1Component implements OnInit {
 
  constructor(private route : ActivatedRoute  , private toaster : ToasterService, private cookieService:CookieService,private router:Router , private globalService :GlobalService ,) { }
  apihiting = false;
  dlfOneData : any ;
  showLoader = false;
  ngOnInit(): void {
    console.log('dlf1hit')
    this.route.queryParams.subscribe(queryParams =>{
      console.log(queryParams , 'SaveUrl')
      this.dlfOneData  = Object.values(queryParams);
      console.log(this.dlfOneData , 'checkDLF')
      this.cookieService.put("authToken", this.dlfOneData)
    })
    let obj = {
       Authorization : this.dlfOneData[0]
    }
     let hi = 'Hey How Are you?'
     this.showLoader = true;
    this.globalService.postRequest('user/single-sign-on' , obj).subscribe(
      (res:any)=>{
        this.showLoader = false;
        console.log(res, 'sso1')
        this.apihiting = false;
        this.cookieService.put("authToken", res.result && res.result.token);
        this.toaster.showToaster('success','Login Succesfully')
        //  this.router.navigate(['/procurement/approve-request']);
        if(res && res.sc==1){
            this.router.navigate(['/procurement']);
          console.log('sso2')
          // if(res.result && res.result.isnew==1){
          //   this.userId=res.result && res.result.id
          //   this.isotpform = false;
          //   this.isassistanceform=false;
          //   this.isresetpasswordForm = false;
          //   this.isloginform = false;
          //   this.isnewpasswordform=true;
          // switch(res.result && res.result['role']){
             
          //   case 1:{
             
          //     this.router.navigate(['/procurement/approve-request']);
          //     break;
          //   }
          //   case 2:{
          //     this.router.navigate(['/procurement/approve-request']);
          //     break;
          //   }
          //   case 3:{
          //     this.router.navigate(['/procurement/approve-request']);
          //     break;
          //   }
          //   case 4:{
          //     this.router.navigate(['/store-operation']);
          //     break;
          //   }
          //   case 5:{
          //      this.router.navigate(['/delivery-confirmation']);
          //      break;
          //    }
          // }
          }
          else if (Error) {
            console.log('hep')
            Swal.fire({
              title: hi,
                     showConfirmButton: true,
                     showCancelButton: true,
                     confirmButtonText: "OK",
                     cancelButtonText: "Cancel",
                     icon: 'warning'
             
           });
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
 
        }
      ,
     
      err=>this.apihiting = false
    )
   
   
  }
 
 
}