import { Component, OnInit, Input, Output,EventEmitter } from '@angular/core';

@Component({
  selector: 'app-button',
  templateUrl: './button.component.html',
  styleUrls: ['./button.component.css']
})
export class ButtonComponent implements OnInit {
  @Input('btnLabel') btnLabel="Submit";
  @Input('apihitting') apihitting:boolean=false;
  @Input('isdisable') isdisable:boolean=false;
  @Output('submitEvent') submitEvent = new EventEmitter<any>();
  additionClass:boolean=false;
  @Input('additionClass') set setadditionClass(val){
   this.additionClass =val;
  }
  constructor() { }

  ngOnInit() {
  }
  submit(){
  this.submitEvent.emit({apihitting:true})
  }

}
