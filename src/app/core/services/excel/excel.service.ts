import { Injectable } from '@angular/core';
import * as FileSaver from 'file-saver';
import * as XLSX from 'xlsx';
const EXCEL_TYPE = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';
const EXCEL_EXTENSION = '.xlsx';
import * as _ from 'underscore';
// import jsPDF from 'jspdf';
declare var $: any;
import { Router } from '@angular/router';
import * as ExcelJS from 'exceljs';

@Injectable(
  {
    providedIn: 'root'
  }
)
export class ExcelService {
  currentFileName: string;
  currentUrl: string;
  constructor(
    private router: Router,
  ) {

  }
  getCurrentUrl() {
    this.currentUrl = this.router.url;
    this.currentUrl = this.currentUrl.split('/').join('-').substring(1);
    console.log('currentUrl', this.currentUrl);
  }
  public exportAsExcelFile(json: any[], excelFileName?: string): void {
    const worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(json);
   
    const workbook: XLSX.WorkBook = { Sheets: { 'data': worksheet }, SheetNames: ['data'] };
    console.log(worksheet , 'worksheet' , workbook)
    const excelBuffer: any = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
    this.currentFileName = excelFileName || this.currentUrl;
    this.saveAsExcelFile(excelBuffer, this.currentFileName);
  }

  public exportUserAsExcelFile(json: any[], excelFileName?: string): void {
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Sheet1');

    // Add headers excluding 'status'
    const headers = Object.keys(json[0]).filter(header => header !== 'status');
    worksheet.addRow(headers);

    // Apply yellow background color to header row
    const headerRow = worksheet.getRow(1);
    headerRow.fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: 'FFFFFF00' } // Yellow background color
    };

    // Add data rows excluding 'status'
    json.forEach(item => {
        const row = [];
        headers.forEach(header => {
            row.push(item[header]);
        });
        worksheet.addRow(row);
    });

    // Apply styles based on 'status' field for data rows only
    json.forEach((item, index) => {
        const status = item['status'];
        if (status !== 1) {
            const rowIndex = index + 2; // Adjust index for header row
            const row = worksheet.getRow(rowIndex);
            row.eachCell({ includeEmpty: true }, (cell, colNumber) => {
                cell.fill = {
                    type: 'pattern',
                    pattern: 'solid',
                    fgColor: { argb: 'f73447' } // Red background color
                };
                cell.font = {
                    color: { argb: 'FFFFFFFF' } // White font color for better visibility
                };
            });
        }
    });

    // Generate Excel file
    workbook.xlsx.writeBuffer().then(buffer => {
        const data: Blob = new Blob([buffer], { type: EXCEL_TYPE });
        FileSaver.saveAs(data, ('UserMasterData') + EXCEL_EXTENSION);
    });
}
  private saveAsExcelFile(buffer: any, fileName: string): void {
    const data: Blob = new Blob([buffer], { type: EXCEL_TYPE });
    console.log(data , 'dataExport')
    FileSaver.saveAs(data, fileName + '_export_' + new Date().getTime() + EXCEL_EXTENSION);
  }
  public exportAsCSVFile(json: any[], excelFileName?: string): void {
    const CSV_EXTENSION = '.csv';
    const worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(json);
    const csvOutput: string = XLSX.utils.sheet_to_csv(worksheet);
    this.currentFileName = excelFileName || this.currentUrl;
    FileSaver.saveAs(new Blob([csvOutput]), this.currentFileName + '_export_' + new Date().getTime() + CSV_EXTENSION);
  }
  // public exportAsPDFFile(json: any[], columnsLabel: any, excelFileName?: string): void {
  //   this.getCurrentUrl();
  //   var columns = _.map(columnsLabel, function
  //     (item) {
  //     return { title: item.label }
  //   })
  //   var rows = [];
  //   $(json).each(function (i, itemData) {
  //     let row = [];
  //     _.map(columnsLabel, function (item) {
  //       row.push(itemData[item.columnKeyLabel])
  //     })
  //     rows.push(row);

  //   });
  //   var doc = new jsPDF('p', 'pt');
  //   doc.autoTable(columns, rows, {
  //     startY: 40,
  //     styles: {
  //       overflow: 'linebreak',
  //       //overflow: 'anywhere',
  //       fontSize: 8,
  //       //rowHeight: 30,
  //       //cellPadding: 5,
  //       //cellSpacing: 5,
  //       //columnWidth: 'wrap'
  //     },
  //     theme: 'grid',
  //     columnStyles: {
  //       cellWidth: 30
  //       // 0: {cellWidth: 70},
  //       // 1: {cellWidth: 50},
  //       // 2: {cellWidth: 60},
  //       // 3: {cellWidth: 60},
  //       // 4: {cellWidth: 50},
  //       // 5: {cellWidth: 50},
  //       // 6: {cellWidth: 50},
  //       // 7: {cellWidth: 60},
  //     }
  //   });
  //   this.currentFileName = excelFileName || this.currentUrl;
  //   doc.save(`${this.currentFileName}.pdf`);
  // }
  public copyToClipboard(json: any[], excelFileName: string): void {
    const dataLen: number = json.length;
    const worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(json);
    const csvOutput: string = XLSX.utils.sheet_to_csv(worksheet);
    document.addEventListener('copy', (e: ClipboardEvent) => {
      e.clipboardData.setData('text/plain', (csvOutput));
      e.preventDefault();
      document.removeEventListener('copy', null);
    });
    document.execCommand('copy');
    $(".copied").last().text("Copied " + dataLen + " rows to clipboard").show().fadeOut(3000);
  }
  public exportAllData(data, columns, format, fileName?: any) {
    this.getCurrentUrl();
    var exportColumns = _.pluck(columns, 'columnKeyLabel');
    var exportData = _.map(data, item => {
      return _.pick(item, exportColumns);
    })
    if (format == 'Copy') {
      this.copyToClipboard(exportData, 'Table Data');
    } else if (format == 'Excel') {
      // this.exportAsExcelFile(exportData, fileName);
    } else if (format == 'CSV') {
      this.exportAsCSVFile(exportData, fileName);
    }
    // } else if (format == 'PDF') {
    //   this.exportAsPDFFile(exportData, columns, fileName);
    // }
  }
}
