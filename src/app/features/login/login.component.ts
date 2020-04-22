import { Component, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { FormField } from 'src/app/shared/dynamic-form/interface/form-field.interface';
import { Validators } from '@angular/forms';
import { GlobalService } from 'src/app/core/services/global/global.service';
import { Router } from '@angular/router';
import { CookieService } from 'ngx-cookie';
import { ToasterService } from 'src/app/core/services/toaster/toaster.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit, AfterViewInit {
  apihitting = false
  @ViewChild('loginForm') loginForm;
  @ViewChild('resetpasswordForm') resetpasswordForm;
  isresetpasswordForm = false;
  formFields : FormField[] = [
    {
      label: 'Email ID',
      placeholder: 'email',
      control_name: 'email',
      inputType: 'input',
      initial_value: null,
      validations: [Validators.required, Validators.maxLength(100),Validators.pattern(this.globalService.emailPattern)],
      field_width: 'col-md-12',
 
    },
    {
      label: 'Password',
      placeholder: 'password',
       control_name: 'password',
       inputType: 'password',
       initial_value: null,
       validations: [Validators.required, Validators.minLength(6),Validators.maxLength(20)],
       field_width: 'col-md-12',
 
      },
    ]
    resetpasswordformFields:FormField[]=[
      {
        label: 'Email ID',
        placeholder: 'email',
        control_name: 'email',
        inputType: 'input',
        initial_value: null,
        validations: [Validators.required, Validators.maxLength(100),Validators.pattern(this.globalService.emailPattern)],
        field_width: 'col-md-12',
   
      },
    ]
  ifRemember: any;
    constructor(private globalService :GlobalService,private route:Router,private toaster:ToasterService,private cookieService:CookieService) { }
    ngOnInit() {
  }

  ngAfterViewInit(){
    this.showCookieData();

  }

  submitLoginForm(event){
    if(this.loginForm && this.loginForm.newForm.valid){
      console.log(this.loginForm,"ghghghg");
      this.loginForm.isFormInvalid = false
      this.globalService.postRequest('user/login',this.loginForm && this.loginForm.newForm.value).subscribe(
        (res:any)=>{
          if(res && res.sc==1){
            this.storeCookieData();
            this.cookieService.put("authToken", res.result && res.result.token);
            this.toaster.showToaster('success',"Logged in successfully")
            this.route.navigate(['/master'])
          }
        }
      )
    }
    else{
      this.loginForm.isFormInvalid = true;
    }
  }

  submitResetPassword(){
    if(this.resetpasswordForm && this.resetpasswordForm.newForm.valid){
      this.globalService.postRequest('',this.resetpasswordForm && this.resetpasswordForm.newForm.value).subscribe(
        (res:any)=>{
          if(res && res.sc==1){

          }
        }
      )
    }
  }

  showLoginForm(){
    this.isresetpasswordForm = false;
   
  }
  storeCookieData() {
    console.log('store cookie',this.ifRemember,this.loginForm.newForm.value);
    if (this.ifRemember && this.ifRemember[0] == 'Yes') {
      
      this.cookieService.put("email", this.loginForm.newForm.value.email);
      this.cookieService.put("password", this.loginForm.newForm.value.password);
      this.cookieService.put("remember", this.ifRemember[0]);

    }else{
      this.cookieService.remove("email");
      this.cookieService.remove("password");
      this.cookieService.remove("remember");
    }
  }

  showCookieData() {
    if (this.cookieService.get("remember")) {
      this.loginForm.newForm.setValue({
        email: this.cookieService.get("email"),
        password: this.cookieService.get("password"),
      });
      console.log(this.cookieService.get('remember'),"fgfggfggf");
      
      this.ifRemember = this.cookieService.get("remember");
    }
  }

}
