import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http'
import { environment } from '../../../../environments/environment'
import { ToasterService } from '../toaster/toaster.service';
import { ActivatedRoute, Router } from '@angular/router';
import { AbstractControl } from '@angular/forms';
import * as _ from 'underscore'
import * as moment from 'moment'
import { saveAs } from 'file-saver';
import { DomSanitizer } from '@angular/platform-browser';
import { AuthService } from '../auth/auth.service';
import { CookieService } from 'ngx-cookie';

@Injectable({
  providedIn: 'root'
})
export class GlobalService {
  currentUrl: string;
  height: any;
  width: any;
  viewData: any;
  fileSrc: any;
  filename: any;
  emailPattern = /[a-zA-z_.+0-9-]+@[a-zA-Z0-9-]+([.][a-zA-Z0-9]+)+/;
  passwordPattern = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>])[A-Za-z\d!@#$%^&*(),.?":{}|<>]{8,20}$/
  phonePattern = /^(0|\+?91)?[0-9]{3}[\s]?[-]?\d{3}[\s]?[-]?\d{4}$/
  
  constructor(private httpClient: HttpClient, private toaster: ToasterService,
    public route: ActivatedRoute, public router: Router, protected sanitizer: DomSanitizer,
    private authService: AuthService, private cookieService: CookieService) {
  }

  postRequest(url, body) {
    return this.httpClient.post(environment.apiUrl + url, body)
  }

  getRequest(url, data?) {
    let params;
    if (data) {
      let encryptedobj = (JSON.stringify(data));
      params = new HttpParams();
      params = params.append('id', encryptedobj);
    }
    return this.httpClient.get(environment.apiUrl + url, { params })
  }
  getRequestdelivery(url, data?) {
    let params;
    
      let encryptedobj = (JSON.stringify(data));
      params = new HttpParams();
      params = params.append('delivery_status' , encryptedobj);
  
    return this.httpClient.get(environment.apiUrl + url, {params} )
  }
  getRequestWithParams(url, data?) {
    let params;
    console.log('data65432', data)
    if (data) {
      params = new HttpParams();
      Object.keys(data).forEach((key)=>{
        params = params.append( key, data[key]);

      }) ;
    }
    return this.httpClient.get(environment.apiUrl + url, { params })
  }
  
  deleteRequest(url, body) {
    return this.httpClient.delete(environment.apiUrl + url, body);
  }

  putRequest(url, body) {
    return this.httpClient.put(environment.apiUrl + url, body)
  }

  postRequestBlob(url, body, type?) {
    return this.httpClient.post(environment.apiUrl + url, body, { responseType: 'blob' })
  }

  patchRequest(url, body) {
    return this.httpClient.patch(environment.apiUrl + url, body)
  }
  downloadFile(filename) {
    this.postRequestBlob('procurement/downloadFile', {
      filename: filename
    }).subscribe((data: any) => {
      saveAs(data, filename || 'file');
    },
      (err: any) => {
        if (err && err.status == 432) {
          // this.toaster.show("File Not Found", "error")
        }
      })
  }

  viewfile(filepath, typeReq?) {
    console.log("filepathhh------->>>", filepath);
    var type = ""
    var extension = filepath && filepath.split('.')[filepath.split('.').length - 1]
    if (extension && extension.toLowerCase() == 'pdf') {
      type = "application/pdf"
    }
    else if (extension && extension.toLowerCase() == 'jpg') {
      type = "image/jpg"
    }
    else if (extension && extension.toLowerCase() == 'jpeg') {
      type = "image/jpeg"
    }
    else if (extension && extension.toLowerCase() == 'png') {
      type = "image/png"
    }
    else {
      type = "application/pdf"
    }
    return new Promise((resolve, reject) => {
      this.postRequestBlob('getfile', {
        url: filepath
      }, typeReq).subscribe((data: any) => {
        console.log("responshhhhhhhhhhhhhhhhhe", data, filepath);
        var file = new Blob([(data)], { type: type });
        var fileURL = URL.createObjectURL(file);
        resolve(fileURL);
      }, (err => {
        reject(err);
      }))
    })
  }

  fileSelected(formData: FormData, url, data?, type?) {
    // console.log("infileselected",files,url,data)
    return new Promise((resolve, reject) => {
      var that = this;
      var xhttp = new XMLHttpRequest();
      xhttp.onreadystatechange = function () {
        if (this.readyState == 4 && this.status == 200) {
          let res = JSON.parse(xhttp.response)
          if (res['state'] == -1) {
            // that.toaster.show(res['message'], 'error')
            reject(res);
          }
          resolve(res);
        }
        else if (this.readyState == 4 && this.status != 200) {
          // that.toaster.show(xhttp.response || 'Something went wrong!', 'error')
          reject();
        }
      };

      xhttp.open("POST", environment.apiUrl + url, true);
      // xhttp.setRequestHeader('x-access-token', (this.authService.isVendor.value || this.authService.isBgv.value )?localStorage.getItem('authTokenVendor'):localStorage.getItem('authToken'));
      xhttp.setRequestHeader('Authorization', this.cookieService.get('authToken'));
      xhttp.send(formData);
    })
  }
  selectFileSelected(formData: FormData, url, data?, type?) {
    // console.log("infileselected",files,url,data)
    return new Promise((resolve, reject) => {
      var that = this;
      var xhttp = new XMLHttpRequest();
      xhttp.onreadystatechange = function () {
        if (this.readyState == 4 && this.status == 200) {
          let res = JSON.parse(xhttp.response)
          if (res['state'] == -1) {
            // that.toaster.show(res['message'], 'error')
            reject(res);
          }
          resolve(res);
        }
        else if (this.readyState == 4 && this.status != 200) {
          // that.toaster.show(xhttp.response || 'Something went wrong!', 'error')
          reject();
        }
      };

      xhttp.open("POST", environment.apiUrl + url );
      // xhttp.setRequestHeader('x-access-token', (this.authService.isVendor.value || this.authService.isBgv.value )?localStorage.getItem('authTokenVendor'):localStorage.getItem('authToken'));
      xhttp.setRequestHeader('Authorization', this.cookieService.get('authToken'));
      xhttp.send(formData);
    })
  }
  allowedFormats(formatsAllowed: any, files: any): boolean {
    if (files && files.file && files.file.name) {
      let filename = files.file.name;
      let filetype = (filename.split('.')[filename.split('.').length - 1]).toLowerCase();
      if (formatsAllowed.indexOf(filetype) == -1) {
        return false;
      }
      else {
        return true;
      }
    }
  }

  emailDomainValidator = (control: AbstractControl) => {
    let pattern = '[a-zA-z_.+0-9-]+@[a-zA-Z0-9-]+([.][a-zA-Z0-9]+)+'
    let email = control.value;
    if (email && !email.match(pattern)) {
      return { validEmail: true };
    }
    return null;
  }

  getLastFinancialYear(): any {
    var date = new Date();
    var currentQuarter = moment(date).utc().quarter();
    var currentYear;
    if (currentQuarter > 1) {
      currentYear = 'FY-' + moment(date).clone().format('YYYY') + '-' + moment(date).add(1, 'y').format('YY');
    } else {
      currentYear = 'FY-' + moment(date).subtract(1, 'y').format('YYYY') + '-' + moment(date).clone().format('YY');
    }
    return currentYear;
  }

  getAllFinancialyears() {
    var date = new Date();
    var year = moment(date).utc().year();
    var financialYearList = [];
    for (let index = 0; index < 4; index++) {
      let value = 'FY-' + moment(date).subtract(index, 'y').format('YYYY') + '-' + moment(date).add((1 - index), 'y').format('YY');
      let label = 'FY-' + moment(date).subtract(index, 'y').format('YYYY') + '-' + moment(date).add((1 - index), 'y').format('YY');
      financialYearList.push({ value: value, label: label })
    }
    return financialYearList;
  }

  sanitizeResourceUrl(url) {
    return this.sanitizer.bypassSecurityTrustResourceUrl(url)
  }

  sanitizeHTML(text) {
    return this.sanitizer.bypassSecurityTrustHtml(text);
  }

  encryptText(text) {
    // return CryptoJS.DES.encrypt(text, this.encPassword.trim());
    return window.btoa(text);
  }

  decryptText(text) {
    // return CryptoJS.DES.decrypt(text.trim(), this.encPassword.trim()).toString(CryptoJS.enc.Utf8);
    return window.atob(text);
  }

  checkExtensionPDF(filename) {
    let filetype = (filename.split('.')[filename.split('.').length - 1]).toLowerCase();
    if (filetype == 'pdf') {
      return true;
    }
    else {
      return false;
    }
  }

  openResume(file) {
    window.open(file);
  }
}
