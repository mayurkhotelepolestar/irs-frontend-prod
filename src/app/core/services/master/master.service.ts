import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import * as _ from 'underscore'

@Injectable({
  providedIn: 'root'
})
export class MasterService {

  constructor(private httpclient:HttpClient) { }

  getMaster(master){
    let params=new HttpParams();
    params = params.append('masterType',master)
    return new Promise((resolve,reject)=>{
      this.httpclient.get(environment.apiUrl+'master/read', {params}).subscribe(
          (res:any)=>{
            if(res && res.sc==1){
             let arr = res.result;
             _.each(arr,item=>{
               item.value = item.id && item.id.toString();
               item.label = item.name;
               item.statusTxt = item.status==1?'Active':'Inactive'
             })
              resolve(arr)
            }
            
          },
          (err=> reject())  
      )
    })
  }
  getMasterEmail(master){
    let params=new HttpParams();
    params = params.append('masterType',master)
    return new Promise((resolve,reject)=>{
      this.httpclient.get(environment.apiUrl+'master/read', {params}).subscribe(
          (res:any)=>{
            if(res && res.sc==1){
             let arr = res.result;
             _.each(arr,item=>{
               item.value = item.id && item.id.toString();
               item.label = item.email;
               item.statusTxt = item.status==1?'Active':'Inactive'
             })
              resolve(arr)
            }
            
          },
          (err=> reject())  
      )
    })
  }
  getProcurementData(master){
    let params=new HttpParams();
    params = params.append('masterType',master)
    return new Promise((resolve,reject)=>{
      this.httpclient.get(environment.apiUrl+'procurement/getDropdownData', {params}).subscribe(
          (res:any)=>{
            if(res && res.sc==1){
             let arr = res.result;
             _.each(arr,item=>{
               item.value = item.id && item.id.toString();
               item.label = item.name;
              //  item.statusTxt = item.status==1?'Active':'Inactive'
             })
              resolve(arr)
            }
            
          },
          (err=> reject())  
      )
    })
  }
}
