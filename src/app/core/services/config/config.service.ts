import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ConfigService {
  rowsPerPageOptions = [10,15,20,100,200];
  rows = this.rowsPerPageOptions[0];
  // color={blocked:'#000'}
  constructor() { }
}
