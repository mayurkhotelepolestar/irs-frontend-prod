import { Injectable } from '@angular/core';
import { ConfigService } from '../config/config.service';

@Injectable({
  providedIn: 'root'
})
export class LazyloadingService {
  constructor(private configService :ConfigService) { }

  set(sortData, searchData, paginateData) {

    console.log("sortDatakkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkk", sortData, searchData, paginateData)
    paginateData.rows = paginateData.rows == undefined ? this.configService.rows : paginateData.rows;
    paginateData.first = paginateData.first;
    searchData = searchData === undefined || searchData === null ? "" : searchData.trim().toLowerCase();
    sortData = sortData === undefined ? "" : sortData;
    
    let data = {
      limit: paginateData.rows,
      startRecord: paginateData.first,
      search: searchData,
      sortField: sortData[0].field == undefined ? "" : sortData[0].field,
      sortOrder: sortData[0].order == undefined ? "" : sortData[0].order
    }
    return data;
  }

  convert(event){
    let data = {
      limit: event.rows ? event.rows : this.configService.rows,
      startRecord: event.first,
      globalsearchkey: event.globalFilter,
      // isGlobal: event.globalFilter ? 1: 0,      ,
      sortField: event.sortField == undefined || event.sortField == null ? '' : event.sortField,
      sortOrder: event.sortOrder
    }

    return data;
  }
}
