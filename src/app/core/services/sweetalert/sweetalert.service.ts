
import { Injectable } from '@angular/core';
import Swal from 'sweetalert2'

@Injectable({
  providedIn: 'root'
})

export class SweetAlertService {
  value: any;

  constructor() { }

  showAlert(alertData) {
    alertData.showCancelbtn  = alertData.showCancelbtn  ? true : false;

    alertData.showConfirmButton = alertData.showConfirmButton ? true : false;
    alertData.showCancelButton = alertData.showCancelButton ? true : false;
    alertData.showMsg = alertData.showMsg == false ? alertData.showMsg : true;
    alertData.allowOutsideClick = alertData.allowOutsideClick == false ? alertData.allowOutsideClick : true;
    console.log("alertDataaaa", alertData)
    const swalWithBootstrapButtons = Swal.mixin({
      customClass: {
        confirmButton: 'btn btn-success',
        cancelButton: 'btn btn-danger'
      },
      text: alertData.text || "",
     
      showCancelButton: alertData.showCancelbtn,
      showConfirmButton: alertData.showConfirmButton,
      confirmButtonText: alertData.confirmButtonText || 'Yes, delete it!',
      cancelButtonText: alertData.cancelButtonText || 'No, cancel!',
      reverseButtons: true,
      allowOutsideClick: alertData.allowOutsideClick,
      allowEscapeKey: false,
      buttonsStyling: true,
    })
    swalWithBootstrapButtons.fire({
      title: alertData.title || 'Are you sure?',
      //  type: alertData.type || 'success'
    
    }).then((result) => {
      if (alertData.dontShowMsg) {
        console.log("eeeee");

      }
      else if (result.value) {
        console.log("eeeee111");
        if (alertData.showMsg) {
          swalWithBootstrapButtons.fire(
            'Deleted!',
            'Your file has been deleted.',
            'success'
          )
        }
      } else if (
        // Read more about handling dismissals
        result.dismiss === Swal.DismissReason.cancel
      ) {
        console.log("eeee3e");
        swalWithBootstrapButtons.fire(
          'Cancelled',
          'Your imaginary file is safe :)',
          'error'
        )
      }
    })
  }
  // View Uploaded file ppt, pdf, doc, docx .. all  
  viewFile(fileName: any, fileSrc: any, width?: any, height?: any, confirmButtonText?: string, showConfirmbtn?: boolean): Promise<any> {
    width = width ? width : 400;
    height = height ? height : 400;
    return Swal.fire({
      title: fileName ? fileName + '!' : "File !",
      html: fileSrc ? `<iframe  src=  ${fileSrc}  width=" ${width} " height="${height}" frameborder="0" scrolling="yes"  ></iframe>` : 'File does not exist.',
      showCancelButton: true,
      showConfirmButton: showConfirmbtn || false,
      confirmButtonText: confirmButtonText || 'Open in new tab',
      // html: true,
    }).then((result) => {
      if (result.value) {
        return Promise.resolve(result);
      }
      else {
        return Promise.reject(result);
      }
    }).catch((err) => console.log(err, "errrrrrrrrr")
    );
  }

  confirm(title: string, confirmButtonText?: string, cancelButtonText?: string, timer?: number, allowEscapeClose?: boolean): Promise<any> {
    return Swal.fire({
       
      text: title,
      icon: 'question',
      showCancelButton: true,
      showCloseButton: true,
      confirmButtonColor: '#3085d6',
      allowOutsideClick: allowEscapeClose || true,
      allowEscapeKey: false,
      cancelButtonColor: '#d33',
      cancelButtonText: cancelButtonText || 'Cancel',
      confirmButtonText: confirmButtonText || 'Yes',
      timer: timer
    }).then((result) => {
      console.log(result.value, "result");

      if (result.value) {
        return Promise.resolve(result);
      }
      else {
        return Promise.reject(result);
      }
    })
  }

  async checkboxConfirm(title: string, checkboxText: string, confirmButtonText?: string, cancelButtonText?: string): Promise<any> {
   const  mixin = Swal.mixin({
    input: 'checkbox',
    inputValue: '1',
    
    inputPlaceholder: checkboxText,
    showCancelButton: true,
    showCloseButton: true,
    confirmButtonColor: '#3085d6',
    allowOutsideClick: false,
    cancelButtonColor: '#d33',
    cancelButtonText: cancelButtonText || 'Cancel',
    confirmButtonText: confirmButtonText || 'Yes',
   })
    return Swal.fire({
      title: title,
      //  type: 'question',
 
    }).then((result) => {
      console.log('result', result);
      if (result.value == 1 || result.value == 0) {
        return Promise.resolve(result.value);
      }
      else {
        return Promise.reject(result);
      }
    })
  }

  selectSweetAlert(title: string, confirmButtonText?: string,cancelButtonText?:string,inputOptions?: {}, inputPlaceholder?: string, istextarea?: Boolean, isrequired?: Boolean): Promise<any> {
    return Swal.fire({
      title: title,
      input: istextarea ? 'textarea' : 'select',
      inputOptions: inputOptions,
      inputPlaceholder: inputPlaceholder,
      showCancelButton: true,
      showCloseButton: true,
      inputValidator: (value) => {
        console.log(this.value,"dddddddddddddddd");
        
        if ((!value && isrequired)) {
          return 'Please fill the field!';
        }
         else if (value.length > 500) {
          return 'Maxlength is 500';
       
        }
      },
      confirmButtonColor: '#3085d6',
      allowOutsideClick: false,
      cancelButtonColor: '#d33',
      cancelButtonText: cancelButtonText || 'Cancel',
      confirmButtonText: confirmButtonText || 'Yes',
    }).then((result) => {
      console.log("result slect", result)
      if (result.value) {
        return Promise.resolve(result);
      }
      else {
        return Promise.reject(result);
      }
    })
    .catch(err=>err)
  }
  showAlertDocs(alertData) {
    alertData.showCancelbtn  = alertData.showCancelbtn  ? true : false;
    alertData.showConfirmButton = alertData.showConfirmButton ? true : false;
    const swalWithBootstrapButtons = Swal.mixin({
      customClass: {
        confirmButton: 'btn btn-success',
        cancelButton: 'btn btn-danger'
      },
      buttonsStyling: true,
      showCancelButton: alertData.showCancelbtn || true,
      showConfirmButton: alertData.showConfirmButton,
      confirmButtonText: alertData.confirmButtonText || 'Yes, delete it!',
      cancelButtonText: alertData.cancelButtonText || 'No, cancel!',
      reverseButtons: true
    })
    swalWithBootstrapButtons.fire(
       alertData.title  || 'Are you sure?' ,
     alertData.text || "" ,
       alertData.type || 'success',
     
    ).then((result) => {
      console.log(result.value, "result");

      if (result.value) {
        return Promise.resolve(result);
      }
      else {
        return Promise.reject(result);
      }
    })
  }

  blockAlert(title: string, showConfirmButton: boolean): Promise<any> {
    return Swal.fire({
      title: title,
      // type: 'info',
      input: null,
      allowOutsideClick: false,
      allowEscapeKey: false,
      confirmButtonText: 'Upgrade Now',
      cancelButtonText: 'Logout',
      showCancelButton: true,
      showCloseButton: false,
      customClass: {
        content: 'blockAlertCls',
      },
      showConfirmButton: showConfirmButton,
      // html:'<button id="logout" class="btn btn-warning">' +
      // 'Logout'+ '</button>',
      // onBeforeOpen:()=>{
      //   const content = Swal.getContent()
      //   const $ = content.querySelector.bind(content)
      //   const logout = $('#logout')
      //   logout.addEventListener('click', () => {
      //     if(this.authService.isSingleSignIn.value)
      //     this.router.navigate(['/signout'])
      //   else
      //     this.router.navigate(['/login'])
      //     localStorage.clear();
      //     Swal.close();
      //   })
      // }
    }).then((result) => {
      console.log('result', result);
      if (result.value) {


        return Promise.resolve(result.value);
      }
      else {
        return Promise.reject(result);
      }
    })
  }

  uploadFile(){
   return Swal.fire({
      title: 'Please add comment for tenant',
      html:'<input id="swal-input1" class="swal2-input">',
      input: 'file',
      inputAttributes: {
        accept: 'image/*',
        'aria-label': 'Upload your profile picture'
      },
      focusConfirm: true,
      preConfirm: (value) => {
       return  document.getElementById('swal-input1').innerText;
        // if ((!value)) {
        //   return 'Please fill the field!';
        // }
        //  else if (value.length > 500) {
        //   return 'Maxlength is 500';
        // }
      }
      
    }).then(
      (result=>{
  
           console.log(result,"resultttttttt");
           
      })
    )
    
    // if (file) {
    //   const reader = new FileReader()
    //   reader.onload = (e) => {
    //     Swal.fire({
    //       title: 'Your uploaded picture',
    //       imageUrl: e.target.result,
    //       imageAlt: 'The uploaded picture'
    //     })
    //   }
    //   reader.readAsDataURL(file)
    // }
  }
  
}