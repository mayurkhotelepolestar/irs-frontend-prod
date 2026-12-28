import { Component, OnInit, OnDestroy, ViewChild, AfterViewInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { take } from 'rxjs/operators';
import { FormField, compareValidators } from 'src/app/shared/dynamic-form/interface/form-field.interface';
import { Validators } from '@angular/forms';
import { GlobalService } from 'src/app/core/services/global/global.service';
import { Router } from '@angular/router';
import { CookieService } from 'ngx-cookie';
import { ToasterService } from 'src/app/core/services/toaster/toaster.service';
import { SweetAlertService } from 'src/app/core/services/sweetalert/sweetalert.service';
import { ReCaptchaV3Service } from 'ng-recaptcha';
import * as CryptoJS from 'crypto-js';
import { SessionManagementService } from 'src/app/core/services/session-management/session-management.service';
@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('loginForm') loginForm;
  @ViewChild('resetpasswordForm') resetpasswordForm;
  @ViewChild('otpform') otpform;
  @ViewChild('newPasswordform') newPasswordform;
  @ViewChild('assistanceform') assistanceform;
  slideIndex: number = 0;
  captchaToken: string | null = null;
  userId:any;
  isresetpasswordForm = false;
  isotpform = false;
  isnewpasswordform=false;
  isassistanceform=false
  private secretKey = 'your_secret_key_here';
  private slideInterval: any;
  private recaptchaSub: Subscription | null = null;
  private lastRecaptchaToken: string | null = null;
  isloginform = true;
  apihiting = false;
  compareValidators : compareValidators = {
    equalFields: [
      {
        targetKey: 'confirm_password',
        compareKey: 'newPassword',
        compareKeyLabel:'Confirm Password'
      },
    ]
  }
  
  assistanceformFields:FormField[]=[
    {
      label: 'Name',
      placeholder: 'Name',
      control_name: 'name',
      inputType: 'input',
      initial_value: null,
      validations: [Validators.required, Validators.maxLength(100)],
      field_width: 'col-md-6'
    },
    {
      label: 'Email ID',
      placeholder: 'xyz@dlf.in',
      control_name: 'emailid',
      inputType: 'input',
      initial_value: null,
      validations: [Validators.required, Validators.maxLength(100),Validators.pattern(this.globalService.emailPattern)],
      field_width: 'col-md-6',
      custom_msg:'Hint: xyz@dlf.in'
    },
    {
      label: 'Mobile Number',
      control_name: 'mobile',
      inputType: 'input',
      initial_value: null,
      validations: [Validators.required,Validators.minLength(10),
      Validators.maxLength(20),Validators.pattern(this.globalService.phonePattern)],
      field_width: 'col-md-6'
    },  
    {
      label: 'HOD',
      placeholder: 'HOD',
      control_name: 'hod',
      inputType: 'input',
      initial_value: null,
      validations: [Validators.maxLength(100)],
      field_width: 'col-md-6'
    },
    {
      label: 'BU',
      placeholder: 'BU',
      control_name: 'bu',
      inputType: 'input',
      initial_value: null,
      validations: [Validators.maxLength(100)],
      field_width: 'col-md-6'
    },
    {
      label: 'Location',
      placeholder: 'Location',
      control_name: 'location',
      inputType: 'input',
      initial_value: null,
      validations: [Validators.required, Validators.maxLength(100)],
      field_width: 'col-md-6'
    },
  ]
  newPasswordFormFields:FormField[]=[
      {
        label: 'New Password',
        placeholder: 'New Password',
         control_name: 'newPassword',
         inputType: 'password',
         initial_value: null,
         validations: [Validators.required, Validators.minLength(6),Validators.maxLength(20)],
         field_width: 'col-md-12',
   
        },
        {
          label: 'Confirm Password',
           placeholder: 'Confirm Password',
           control_name: 'confirm_password',
           inputType: 'password',
           initial_value: null,
           validations: [Validators.required, Validators.minLength(6),Validators.maxLength(20)],
           field_width: 'col-md-12',
           validate_equal:'newPassword'
     
          },
    ]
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
    otpfields:FormField[]=[
      {
        label: 'OTP',
        placeholder: 'OTP',
         control_name: 'otp',
         inputType: 'password',
         initial_value: null,
         validations: [Validators.required, Validators.minLength(6),Validators.maxLength(6)],
         field_width: 'col-md-12',
   
        },
        {
          label: 'New Password',
          placeholder: 'New password',
           control_name: 'newPassword',
           inputType: 'password',
           initial_value: null,
           validations: [Validators.required, Validators.minLength(6),Validators.maxLength(20)],
           field_width: 'col-md-12',
     
          },
          {
            label: 'Confirm Password',
            placeholder: 'Confirm password',
             control_name: 'confirm_password',
             inputType: 'password',
             initial_value: null,
             validations: [Validators.required, Validators.minLength(6),Validators.maxLength(20)],
             field_width: 'col-md-12',
             validate_equal: 'newPassword'
       
            },
    ]
  
  ifRemember: any;
  email: any;
  random: any;
  inputcaptcha: any;
  captchaflag: boolean;
  // showMessage: boolean = false;

    constructor(private globalService :GlobalService,private recaptchaV3Service: ReCaptchaV3Service ,  private sessionManagement : SessionManagementService ,private route:Router,private toaster:ToasterService,private cookieService:CookieService,private sweetAlert:SweetAlertService) {
      this.random = this.generateCaptcha();
     }
    ngOnInit() {
      this.showFirstSlide();
      this.startSlideShow();
      // this.displayMessage();
  }

  ngAfterViewInit(){
    this.showCookieData();
   
  }

  ngOnDestroy() {
    this.stopSlideShow();
    if (this.recaptchaSub) {
      this.recaptchaSub.unsubscribe();
      this.recaptchaSub = null;
    }
  }
  showFirstSlide(): void {
    let slides = document.getElementsByClassName("mySlides") as HTMLCollectionOf<HTMLElement>;
    let dots = document.getElementsByClassName("dot");
    if (slides.length > 0) {
      slides[0].style.display = "block";
      if (dots.length > 0) {
        dots[0].className += " active";
      }
    }
    this.nextSlide();
  }
  startSlideShow(): void {
    this.slideInterval = setInterval(() => {
        this.nextSlide();
    }, 4000); // Change slide every 3 seconds
}

stopSlideShow(): void {
    if (this.slideInterval) {
        clearInterval(this.slideInterval);
    }
}
// displayMessage(): void {
//   // Show the flash message for 5 seconds
//   this.showMessage = true;

//   setTimeout(() => {
//     this.showMessage = false;
//   }, 5000); // Hide after 5 seconds
// }

nextSlide(): void {
  let slides = document.getElementsByClassName("mySlides") as HTMLCollectionOf<HTMLElement>;
  let dots = document.getElementsByClassName("dot");
  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  this.slideIndex++;
  if (this.slideIndex > slides.length) { this.slideIndex = 1 }
  for (let i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" active", "");
  }
  slides[this.slideIndex - 1].style.display = "block";
  dots[this.slideIndex - 1].className += " active";
  
}

    checkcaptcha() {
        if ((this.inputcaptcha && this.inputcaptcha.toString()) == (this.random && this.random.toString())) {
          return true
        } else {
          this.random = this.generateCaptcha();
          return false; 
        }
      }   
      // validateCaptcha(): Promise<boolean> {
      //   let obj = {
      //     captchaId: this.captchaId,
      //     userAnswer: this.userAnswer
      //   };
     
      //   return new Promise((resolve) => {
      //     this.globalService.postRequest('user/validate-captcha', obj).subscribe(
      //       (res: any) => {
      //         if (res && res.success) {
      //           resolve(true);  // CAPTCHA validation successful
      //         } else {
      //           resolve(false); // CAPTCHA validation failed
      //         }
      //       },
      //       (error) => {
      //         resolve(false); // CAPTCHA validation failed in case of error
      //       }
      //     );
      //   });
      // }
      generateCaptcha() {
        var result = '';
        var characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        var charactersLength = characters.length;
       for (var i = 0; i < 5; i++) {
          result += characters.charAt(Math.floor(Math.random() * charactersLength));
      }
        return result;
      }
      executeRecaptcha() {
        this.submitLoginForm();
      }

      private executeRecaptchaAndLogin(credentials: any, retryCount = 0) {
        if (this.recaptchaSub) {
          this.recaptchaSub.unsubscribe();
          this.recaptchaSub = null;
        }

        this.recaptchaSub = this.recaptchaV3Service
          .execute('login')
          .pipe(take(1))
          .subscribe(
            (token: string) => {
              this.recaptchaSub = null;
              if (!token) {
                this.apihiting = false;
                this.toaster.showToaster('error', 'Captcha verification failed. Please try again.');
                return;
              }
              if (this.lastRecaptchaToken === token) {
                if (retryCount < 1) {
                  setTimeout(() => this.executeRecaptchaAndLogin(credentials, retryCount + 1), 300);
                  return;
                }
                this.apihiting = false;
                this.toaster.showToaster('error', 'Captcha token expired or duplicate. Please refresh the page and try again.');
                return;
              }
              this.lastRecaptchaToken = token;
              this.captchaToken = token;
              this.processLogin({ ...credentials, recaptchaToken: token }, credentials, retryCount);
            },
            () => {
              this.recaptchaSub = null;
              this.apihiting = false;
              this.toaster.showToaster(
                'error',
                'Captcha verification failed. Please check your network/browser settings and try again.'
              );
            }
          );
      }
    

      // submitLoginForm(event) {
      //   if (this.loginForm && this.loginForm.newForm.valid) {
      //     const loginDetails = this.loginForm.newForm.value;
      //     // const allowedUsers = [
      //     //   "johari-vishal@dlf.in",
      //     //   "Tripathy-Gyan@dlf.in",
      //     //   "sachdeva-sarika@dlf.in",
      //     //   "s-deepankar@dlf.in"
      //     // ];
      //     // const isAllowedUser = allowedUsers.includes(loginDetails.email);
      //     // if (!isAllowedUser) {
      //     //   // ❌ User is not in allowed list: show toaster
      //     //   this.toaster.showToaster('error', 'Access to this system will be restored in 2nd week of June, post SAP go-live');
      //     //   this.apihiting = false;
      //     //   return;
      //     // }
      //     // Call checkLogin API before showing SweetAlert
      //     this.globalService.postRequest('user/check-login', loginDetails).subscribe(
      //       (checkRes: any) => {
          
      //         if (checkRes.result.islogin == 1) {
           
      //           // Show SweetAlert if checkLogin is successful
      //           this.sweetAlert.confirm(`You are already login from another session. Do you want to proceed?`).then((value) => {
      //             if (value) {
      //               // Existing login functionality
      //               let captchaFlag = this.checkcaptcha();
      //               if (!captchaFlag) {
      //                 this.inputcaptcha = "";
      //                 return this.toaster.showToaster('error', 'Invalid Captcha!');
      //               }
      //               this.apihiting = true;
      //               this.sessionManagement.generateSessionId();
               
      //               this.loginForm.isFormInvalid = false;
      //               this.globalService.postRequest('user/login', this.loginForm.newForm.value).subscribe(
      //                 (res: any) => {
      //                   this.apihiting = false;
      //                   if (res && res.sc == 1) {
      //                     if (res.result && res.result.isnew == 1) {
      //                       this.userId = res.result.id;
      //                       this.isotpform = false;
      //                       this.isassistanceform = false;
      //                       this.isresetpasswordForm = false;
      //                       this.isloginform = false;
      //                       this.isnewpasswordform = true;
      //                     } else {
      //                       this.storeCookieData();
      //                       const cookieOptions = { secure: true, sameSite: 'Strict',HttpOnly: true };
      //                       this.cookieService.put("authToken", res.result.token, cookieOptions);
                         
      //                       this.toaster.showToaster('success', "Logged in successfully");
      //                       switch (res.result.role) {
      //                         case 1:
      //                         case 2:
      //                         case 3:
      //                           this.route.navigate(['/procurement/approve-request']);
      //                           break;
      //                         case 4:
      //                           this.route.navigate(['/store-operation']);
      //                           break;
      //                         case 5:
      //                           this.route.navigate(['/delivery-confirmation']);
      //                           break;
      //                       }
      //                     }
      //                   }
      //                 },
      //                 err => this.apihiting = false
      //               );
      //             }
      //           });
      //         } else {
      //           let captchaFlag = this.checkcaptcha();
      //           if (!captchaFlag) {
      //             this.inputcaptcha = "";
      //             return this.toaster.showToaster('error', 'Invalid Captcha!');
      //           }
      //           this.apihiting = true;
      //           this.sessionManagement.generateSessionId();
              
      //           this.loginForm.isFormInvalid = false;
      //           this.globalService.postRequest('user/login', this.loginForm.newForm.value).subscribe(
      //             (res: any) => {
      //               this.apihiting = false;
      //               if (res && res.sc == 1) {
      //                 if (res.result && res.result.isnew == 1) {
      //                   this.userId = res.result.id;
      //                   this.isotpform = false;
      //                   this.isassistanceform = false;
      //                   this.isresetpasswordForm = false;
      //                   this.isloginform = false;
      //                   this.isnewpasswordform = true;
      //                 } else {
      //                   this.storeCookieData();
      //                   const cookieOptions = { secure: true, sameSite: 'Strict' , HttpOnly: true };
      //                   this.cookieService.put("authToken", res.result.token, cookieOptions);
                      
      //                   this.toaster.showToaster('success', "Logged in successfully");
      //                   switch (res.result.role) {
      //                     case 1:
      //                     case 2:
      //                     case 3:
      //                       this.route.navigate(['/procurement/approve-request']);
      //                       break;
      //                     case 4:
      //                       this.route.navigate(['/store-operation']);
      //                       break;
      //                     case 5:
      //                       this.route.navigate(['/delivery-confirmation']);
      //                       break;
      //                   }
      //                 }
      //               }
      //             },
      //             err => this.apihiting = false
      //           );
      //         }
      //       },
      //       err => {
      //         this.toaster.showToaster('error', 'Invalid login credentials!');
      //       }
      //     );
      //   } else {
      //     this.loginForm.isFormInvalid = true;
      //   }
      // }
      submitLoginForm() {
        if (this.apihiting) {
          return;
        }

        if (this.loginForm && this.loginForm.newForm.valid) {
          const credentials = { ...this.loginForm.newForm.value };
          this.apihiting = true;
          this.captchaToken = null;

          // Check if the user is already logged in BEFORE generating reCAPTCHA token
          // so the single-use v3 token never expires while waiting on the confirmation popup.
          this.globalService.postRequest('user/check-login', credentials).subscribe(
            (checkRes: any) => {
              if (checkRes && checkRes.result && checkRes.result.islogin === 1) {
                this.sweetAlert
                  .confirm(`You are already logged in from another session. Do you want to proceed?`)
                  .then((value) => {
                    if (value) {
                      this.executeRecaptchaAndLogin(credentials);
                    } else {
                      this.apihiting = false;
                    }
                  })
                  .catch(() => {
                    this.apihiting = false;
                  });
              } else {
                this.executeRecaptchaAndLogin(credentials);
              }
            },
            (error) => {
              this.apihiting = false;
              if (error && error.error && error.error.message) {
                this.toaster.showToaster('error', error.error.message);
              } else if (!(error && error.error && error.error.error && error.error.error.message)) {
                this.toaster.showToaster('error', 'Something Went wrong.');
              }
            }
          );
        } else if (this.loginForm) {
          this.loginForm.isFormInvalid = true;
        }
      }
      

      // onCaptchaResolved(token: string) {
      //   this.captchaToken = token;
      // }

      private processLogin(loginDetails: any, credentials?: any, retryCount = 0) {
        this.apihiting = true;
        this.globalService.postRequest('user/loginWithRecaptcha', loginDetails).subscribe(
          (res: any) => {
            this.apihiting = false;
            if (res && res.sc === 1) {
              if (res.result && res.result.isnew === 1) {
                this.userId = res.result.id;
                this.isotpform = false;
                this.isassistanceform = false;
                this.isresetpasswordForm = false;
                this.isloginform = false;
                this.isnewpasswordform = true;
              } else {
                this.storeCookieData();
                localStorage.setItem('authToken', res.result.token);
                this.toaster.showToaster('success', "Logged in successfully");
    
                // Navigate based on role
                switch (res.result.role) {
                  case 1:
                  case 2:
                  case 3:
                    this.route.navigate(['/procurement/approve-request']);
                    break;
                  case 4:
                    this.route.navigate(['/store-operation']);
                    break;
                  case 5:
                    this.route.navigate(['/delivery-confirmation']);
                    break;
                }
              }
            }
          },
          (error) => {
            this.captchaToken = null;
            const errMsg =
              (error && error.error && error.error.error && error.error.error.message) ||
              (error && error.error && (error.error.error || error.error.message)) ||
              '';
            const isExpiredOrDuplicate =
              typeof errMsg === 'string' &&
              errMsg.toLowerCase().indexOf('expired or already used') > -1;

            // Automatically fetch a brand-new reCAPTCHA token and retry once.
            if (isExpiredOrDuplicate && credentials && retryCount < 1) {
              setTimeout(() => this.executeRecaptchaAndLogin(credentials, retryCount + 1), 300);
              return;
            }

            this.apihiting = false;
            // Interceptor already shows toast for sc === 0; handle non-standard error shapes here.
            if (!(error && error.error && error.error.sc === 0)) {
              const msg = errMsg || 'Login failed. Please try again.';
              this.toaster.showToaster('error', typeof msg === 'string' ? msg : 'Login failed. Please try again.');
            }
          }
        );
      }
  submitResetPassword(){
    if((this.resetpasswordForm && this.resetpasswordForm.newForm.valid) || this.email){
      this.apihiting = true;
     this.resetpasswordForm? this.resetpasswordForm.isFormInvalid = false:'';
      this.email = (this.resetpasswordForm && this.resetpasswordForm.newForm && this.resetpasswordForm.newForm.value['email']) || this.email
      this.globalService.putRequest('user/forgot-password',(this.resetpasswordForm && this.resetpasswordForm.newForm.value) || {email:this.email}).subscribe(
        (res:any)=>{
          this.apihiting = false;
          if(res && res.sc==1){
            this.isotpform = true;
            this.isresetpasswordForm = false;
            this.isassistanceform=false;
            this.isnewpasswordform=false;
            this.isloginform = false
            this.toaster.showToaster('success',res.result && res.result.message)
          }
        },
        err=>this.apihiting = false
      )
    }
    else{
     this.resetpasswordForm? this.resetpasswordForm.isFormInvalid = true:'';
    }
  }

  showLoginForm(){
    this.isresetpasswordForm = false;
    this.isloginform = true;
    this.isotpform = false;
    this.isassistanceform=false;
    this.isnewpasswordform=false;
   
  }
  storeCookieData() {
    
    if (this.ifRemember) {
      const cookieOptions = { secure: true, sameSite: 'Strict' , HttpOnly: true};
      this.cookieService.put("email", this.loginForm.newForm.value.email , cookieOptions);
      this.cookieService.put("password", this.loginForm.newForm.value.password , cookieOptions);
      this.cookieService.put("remember", this.ifRemember , cookieOptions);

    }else{
      this.cookieService.remove("email");
      this.cookieService.remove("password");
      this.cookieService.remove("remember");
    }
  }
  encryptData(data: string): string {
    return CryptoJS.AES.encrypt(data, this.secretKey).toString();
  }
 
  decryptData(encryptedData: string): string {
    try {
      const bytes = CryptoJS.AES.decrypt(encryptedData, this.secretKey);
      return bytes.toString(CryptoJS.enc.Utf8);
    } catch (error) {
      console.error('Decryption error:', error);
      return '';
    }
  }
  showCookieData() {
    if (localStorage.getItem("remember")) {
      const encryptedEmail = localStorage.getItem("email");
    const encryptedPassword = localStorage.getItem("password");
   
      this.loginForm.newForm.setValue({
        email: this.decryptData(encryptedEmail),
        password: this.decryptData(encryptedPassword),
      });
     
     
      this.ifRemember = localStorage.getItem("remember");
    }
  }

  submitotpform(event){
    if(this.otpform && this.otpform.newForm.valid){
      this.apihiting = true;
      this.otpform.isFormInvalid = false;
      let obj = this.otpform.newForm && this.otpform.newForm.value;
  
      obj['email'] = this.email
      this.globalService.putRequest('user/reset-password',obj).subscribe(
        (res:any)=>{
          this.apihiting = false;
          if(res && res.sc==1){
            this.isotpform = false;
            this.isassistanceform=false;
            this.isresetpasswordForm = false;
            this.isloginform = true;
            this.isnewpasswordform=false;
            this.toaster.showToaster('success',res.result && res.result.message)
          }
        },
        err=>this.apihiting = false
      )
    }
    else{
      this.otpform.isFormInvalid = true;
    }
  }

  submitnewPasswordform(event){
    if(this.newPasswordform && this.newPasswordform.newForm.valid){
      this.apihiting = true;
      this.newPasswordform.isFormInvalid = false;
      let obj = this.newPasswordform.newForm && this.newPasswordform.newForm.value;
      obj["id"]=this.userId;
      this.globalService.putRequest('user/password-update',obj).subscribe(
        (res:any)=>{
          this.apihiting = false;
          if(res && res.sc==1){       
            this.inputcaptcha="";
            this.random = this.generateCaptcha();     
            this.isotpform = false;
            this.isassistanceform=false;
            this.isresetpasswordForm = false;
            this.isloginform = true;
            this.isnewpasswordform=false;
            this.toaster.showToaster('success',"Password updated successfully")
          }
        },
        err=>this.apihiting = false
      )
    }
    else{
      this.newPasswordform.isFormInvalid = true;
    }
  }

  onCancelClick(event){
    this.isassistanceform = false;
    this.assistanceform.isFormInvalid = false;
    this.assistanceform.newForm.reset()
  }
  showChange(){
    this.isotpform = false;
            this.isassistanceform=true;
            this.isresetpasswordForm = false;
            this.isloginform = true;
            this.isnewpasswordform=false;
    
  }
  onAssistanceSubmit(event){
    if(this.assistanceform && this.assistanceform.newForm.valid){
      this.apihiting = true;
      this.assistanceform.isFormInvalid = false;
      let obj = this.assistanceform.newForm && this.assistanceform.newForm.value;

this.sweetAlert.confirm(`Are you sure you want to register?`).then((value) => {
  this.globalService.postRequest('user/login-assistance',obj).subscribe(
    (res:any)=>{
      this.apihiting = false;
      if(res && res.sc==1){
        this.isotpform = false;
        this.isassistanceform=false;
        this.isresetpasswordForm = false;
        this.isloginform = true;
        this.isnewpasswordform=false;
        this.toaster.showToaster('success',"Thank you for registering, we will get back to you")
      }
    },
    err=>this.apihiting = false
  )
}).catch((value) => {
        this.apihiting = false;
      });
      
    }
    else{
      this.assistanceform.isFormInvalid = true;
    }
}

}
