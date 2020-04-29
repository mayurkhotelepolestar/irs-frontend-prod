import { Component, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { FormField } from 'src/app/shared/dynamic-form/interface/form-field.interface';
import { Validators } from '@angular/forms';
import { GlobalService } from 'src/app/core/services/global/global.service';
import * as _ from 'underscore';

@Component({
  selector: 'app-raise-request',
  templateUrl: './raise-request.component.html',
  styleUrls: ['./raise-request.component.scss']
})
export class RaiseRequestComponent implements OnInit, AfterViewInit {
  categoryOptions:any=[];
  sub_categoryOptions:any=[];
  tableHeader:any=[];
  tableData:any=[];
  propertyAttachments:any=[];
  fileDetails:string="Drag your files here or click in this area.";
  totalValue:string="";

  @ViewChild('dropdownForm') dropdownForm;

  formFieldDropdownArray: FormField[] = [
    {
      label: 'Type',
      placeholder: 'Type',
      control_name: 'type',
      inputType: 'single-select',
      options: [{ label: 'Standard', value: '1' }, { label: 'Non-Standard', value: '2' }],
      validations: [Validators.required, Validators.maxLength(100)],
      field_width: 'col-md-3'
    },
    {
      label: 'Category',
      placeholder: 'Category',
      control_name: 'category',
      inputType: 'single-select',
      options: [],
      disable:true,
      validations: [Validators.required, Validators.maxLength(100)],
      field_width: 'col-md-3'
    },
    {
      label: 'Sub Category',
      placeholder: 'Sub Category',
      control_name: 'sub_category',
      inputType: 'single-select',
      options: [],
      disable:true,
      validations: [Validators.required, Validators.maxLength(100)],
      field_width: 'col-md-3'
    },
    {
      label: 'Location',
      placeholder: 'Location',
      control_name: 'location',
      inputType: 'single-select',
      options: [],
      disable:true,
      validations: [Validators.required, Validators.maxLength(100)],
      field_width: 'col-md-3'
    },
  ];

  constructor(private globalService:GlobalService) { }

  ngOnInit(): void {
  }

  ngAfterViewInit(){
    this.dropdownForm.newForm.controls['type'].valueChanges.subscribe((val) => {
      if(val){
        this.getDropdownData('category',val);
        this.dropdownForm.newForm.controls['category'].enable();
      }
      else{
        this.dropdownForm.newForm.controls['category'].disable();
        this.dropdownForm.newForm.controls['sub_category'].disable();
        this.dropdownForm.newForm.controls['location'].disable();
      }
    });
    this.dropdownForm.newForm.controls['category'].valueChanges.subscribe((val) => {
      if(val){
        this.getDropdownData('sub_category',val);
        this.dropdownForm.newForm.controls['sub_category'].enable();
      }
      else{
        this.dropdownForm.newForm.controls['sub_category'].disable();
        this.dropdownForm.newForm.controls['location'].disable();
      }
    });
    this.dropdownForm.newForm.controls['sub_category'].valueChanges.subscribe((val) => {
      if(val){
        this.getDropdownData('masterdata','location');
        this.dropdownForm.newForm.controls['location'].enable();
      }
      else{
        this.dropdownForm.newForm.controls['location'].disable();
      }
    });
  }

  getDropdownData(masterType,type){
    let obj={};
    if(masterType=="category"){
      obj= {'masterType':masterType,'type':type};
    }
    else if(masterType=="sub_category"){
      obj= {'masterType':masterType,'category':type};
    }
    else if(masterType=="masterdata"){
      obj= {'masterType':masterType,'mastercode':type};
    }
    return new Promise((resolve, reject) => {
      this.globalService.getRequest('procurement/getDropdownData',obj).subscribe(
        (response: any) => {

          if (response && response.sc == 1) {

            _.each(response.result, item => {
              item.value = item.id && item.id.toString();
              item.label = masterType=="masterdata"?item.master_value:item.name;
            });
            let options = JSON.parse(JSON.stringify(response.result));

            if(masterType=="category"){
              console.log("options",options);
              
              this.categoryOptions=[...options];
            }
            else if(masterType=="sub_category"){
              console.log("suboptions",options);

              this.sub_categoryOptions=[...options];
            }
             
            if(masterType=="masterdata"){
              this.formFieldDropdownArray[_.findIndex(this.formFieldDropdownArray, { control_name: 'location' })].options = options;
            }
            else{
              this.formFieldDropdownArray[_.findIndex(this.formFieldDropdownArray, { control_name: masterType })].options = options;
            }
          }
          resolve();
        },
        (error: any) => {
          reject();
        }
      )
    });
  }

  raiseProcurement(){
    // console.log("this.dropdownForm.newForm iss",this.dropdownForm.newForm);
    console.log("sub_categoryOptions",this.sub_categoryOptions);
    console.log("categoryOptions",this.categoryOptions);

    
    if(this.dropdownForm.newForm.controls['type'].value==1){
      this.dropdownForm.newForm.controls['type'].disable();
      this.tableHeader=["S.No.","Category","Sub Category","Value","Unit","Total Cost"];
      let obj={};
      let categorySel=_.findWhere(this.categoryOptions, {value:(this.dropdownForm.newForm.controls['category'].value)}).label;
      let sub_categorySel=_.findWhere(this.sub_categoryOptions, {value:(this.dropdownForm.newForm.controls['sub_category'].value)});
      obj["1S.No."]=this.tableData.length+1;
      obj["2Category"]=categorySel;
      obj["3Sub Category"]=sub_categorySel.label;
      obj["4Value"]=sub_categorySel.price;
      obj["5Unit"]="";
      obj["6Total Cost"]=sub_categorySel.price; 
      this.tableData.push(obj);
      this.totalValue = this.tableData.reduce((s, f) => s + f["6Total Cost"], 0);
      console.log("tableData iss",this.tableData);
      console.log("tableHeader iss",this.tableHeader);

    }


  }

  onInputChange(event,value,index,key){
    console.log("iss",value,index,key);
    if(event && event.inputType && event.inputType=="insertFromPaste"){
      event.target.value = ""; 
      return false;
    }
    // var regex = new RegExp(/^\d{0,2}(\.\d{1,1})?$/);
    var regex = new RegExp(/^[0-9]*$/);
    if(!(regex.test(value))) {
      event.target.value = event.target.value.slice(0, -1); 
      return false;
    }
    this.tableData[index][key]=value;
    let price=this.tableData[index]["4Value"];
    console.log("price",price);
    this.tableData[index]["6Total Cost"]=parseFloat(price)*parseFloat(value);
    
    this.totalValue = this.tableData.reduce((s, f) => s + f["6Total Cost"], 0);
    console.log("this.tableData",this.tableData);

  }

  onSelectFile(event){

  }
  
  onFormSubmit(){

  }

}
