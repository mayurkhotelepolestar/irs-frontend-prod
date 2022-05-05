import { Component, OnInit, ViewChild } from '@angular/core';
import * as XLSX from 'xlsx';
import { GlobalService } from 'src/app/core/services/global/global.service';
import { MatPaginator } from '@angular/material';
import { FormBuilder,FormGroup, FormArray, FormControl,Validators } from '@angular/forms';
import { ToasterService } from 'src/app/core/services/toaster/toaster.service';
import {MatDialogRef} from '@angular/material'
import * as _ from 'underscore';
@Component({
  selector: 'app-userdata',
  templateUrl: './userdata.component.html',
  styleUrls: ['./userdata.component.scss']
})
export class UserdataComponent implements OnInit {
  data = Array();
  collection: any;
  loading = false;
  display : boolean;
  form: FormGroup;
  checks: boolean;
  userlist = Array();
  p : number = 1;
  @ViewChild(MatPaginator) paginator: MatPaginator;
  config: { itemsPerPage: number; currentPage: number; totalItems: any; };
  PartyRoles: any;
  userList: any;
  

  constructor( private fb:FormBuilder , private globalService:GlobalService ,private dialogRef: MatDialogRef<UserdataComponent>, private toaster:ToasterService) {
    this.form =this.fb.group({
      checkArray : this.fb.array([]),
    })
  }
  ngOnInit(): void {
    
  }
    
   


  submitForm(){
    console.log
  }

  onCancelClick(event){
    this.display = false;
    
  }
  
   bulk(e , data){
     console.log('cgducdeche', e ,data)
     if(e.target.checked==true){
       this.checks=true;
       if( this.checks = true) {
         let obj = {data};
         console.log('wehfgyfgeufef' ,obj)}
     } 
     else{
       this.checks=false;
       if( this.checks=false){
        for ( var i=0; i< this.data.length ; i++){
          this.userlist.pop();
         }
        
       }
     }
   }


   
 getProoduct(e,data){
  
    if(e.target.checked ) 
      { 
     // alert(data);
      let obj ={
         name : data[0],
        company :data[1],
         contact :data[2],
         email :data[3],
         level :data[4],
         role :data[5],
         hod_email :data[6],
         bu_head_email :data[7],
         cfo_email :data[8],
         gcfo_email :data[9],
         cost_admin1_email : data[10],
         cost_admin2_email : data[11],
         it1_email: data[12],
         it2_email: data[13],
         it3_email:data[14]
      }
         this.userlist.push(obj);
        console.log('bhhscbedcbedcbedcjvbedjhcf', obj)
      }  else{
       //alert(data);
       this.userlist.pop();
      }
      console.log(this.userlist);
 }
   


onupdateClick(event){
   this.loading=true
   if( this.userlist.length>=1){ 
    let obj = { masterType:'bulk-user-update',data :this.userlist}
   console.log('frrgvtrtgtgytgytgytbytbtyb' , obj)
    this.globalService.putRequest('master/update',obj).subscribe(
      (res:any)=>{
       console.log('hxbdexbexbehx' , res)  
       this.loading=false
        if( res.sc==1){
          this.data= res.result.message;
          console.log('enjenckjervr', res)
          this.toaster.showToaster('success',"User Updated successfully");   
        }
      }
    )
  }else {
    this.loading=false;
    this.toaster.showToaster('error',"Please Select atleast one record");  
  }
}

getUserList(){
  return new Promise((resolve,reject)=>{
   this.globalService.getRequest('master/get-users').subscribe(
     (res:any)=>{
       if(res.sc==1){
        this.userList = res.result;
       _.each(this.userList,item=>{
         item.label = item.name + " " + '('+ item.email+')';
         item.value = item.id && item.id.toString()
         item.rolename = item.role==1?'Admin':'User';
         item.status==1?item.isColorBlocked = 0:item.isColorBlocked=1;
         item.actionOptions= item.status==1? [{ icon: 'fa fa-times-circle', label: 'Deactivate',color:'#e89da2'}, { icon: 'fas fa-edit', label: 'Edit' ,color:'#72b5b7'}] : [{ icon: 'fa fa-check-circle', label: 'Activate',color:'#94d3ac' }];
         resolve(this.userList);
       }) 
     }
   },
   err=>{
     reject()
   }
   )
  })
 }

closeall(){
  this.dialogRef.close();
}

onCheckboxChange(e) {
  const website: FormArray = this.form.get('website') as FormArray;
 
  if (e.target.checked) {
    website.push(new FormControl(e.target.value));
  } else {
     const index = website.controls.findIndex(x => x.value === e.target.value);
     website.removeAt(index);
  }
}



  onFileChange(evt:any){
    const target: DataTransfer=<DataTransfer>(evt.target);
  if (target.files.length == 3) throw new Error('Cannot Use Multiple Files');
  const reader: FileReader =new FileReader();

 reader.onload = (e:any) => {
   const bstr: string =e.target.result;
   const wb: XLSX.WorkBook = XLSX.read (bstr, {type: 'binary'});
   this.display=true
   const wsname : string =wb.SheetNames[0];
   const ws : XLSX.WorkSheet = wb.Sheets[wsname];
   console.log(ws, "wjhdgeyhdejhdcjgdjechbkecj" )
   
      const data = (XLSX.utils.sheet_to_json(ws, {header:1}));

   console.log(data, 'bdjbcbjbchujddhocfhu')
   if(data){
    _.each(data ,item =>{
    var  tempitem ={
    name : item[0],
   company :item[1],
    contact :item[2],
    email :item[3],
    level :item[4],
    role :item[5],
    hod_email :item[6],
    bu_head_email :item[7],
    cfo_email :item[8],
    gcfo_email :item[9],
    cost_admin1_email : item[10],
    cost_admin2_email : item[11],
    it1_email: item[12],
    it2_email: item[13],
    it3_email:item[14]
 }
 console.log ( tempitem , "jnxdjjdjijjfj");
    });
}
    // console.log ( obj , "jnxdjjdjijjfj");
 };
 reader.readAsBinaryString(target.files[0]);
 }
 
}
