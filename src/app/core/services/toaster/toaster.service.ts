import { Injectable } from '@angular/core';
import {MessageService} from 'primeng/api';

@Injectable({
  providedIn: 'root'
})
export class ToasterService {
  constructor(private messageService: MessageService) {
  }

  //type = success, error, warning, info, show
  // show( message: string,type?: string, title?: string, toastLife?: number) {
  //   this.toastr[type ? type : 'success'](message, title ? title : '',{
  //     toastLife: toastLife ? toastLife : 3000,
  //     newestOnTop: true,
  //     closeButton: true
  //   })
  // } 
showToaster(type?:string,message?:string){
  this.messageService.add({severity: type?type:'success', summary:null, detail:message});
}
displayToaster(type?:string,message?:string,sticky?:boolean){
  this.messageService.add({severity: type?type:'success',summary:null, detail:message,sticky});
}

clear() {
  this.messageService.clear();
}
}
