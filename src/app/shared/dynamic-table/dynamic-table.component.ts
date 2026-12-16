import { Component, OnInit, Input, Output, EventEmitter, ViewChild, ElementRef, AfterViewInit, ViewChildren, QueryList, ChangeDetectorRef, OnDestroy, HostListener, AfterContentInit } from '@angular/core';
import { ConfigService } from '../../core/services/config/config.service';
import { LazyloadingService } from '../../core/services/lazyloading/lazyloading.service';
import { FormGroup, FormBuilder, FormControl, Validators } from '@angular/forms';
import { debounceTime, distinctUntilChanged, filter, tap } from 'rxjs/operators';
import { ExcelService } from '../../core/services/excel/excel.service';
// import 'jspdf-autotable';
import * as _ from 'underscore';
import { GlobalService } from '../../core/services/global/global.service';
import { OverlayPanel } from 'primeng/overlaypanel';
import { CalendarModule } from 'primeng/calendar';
import * as moment from 'moment'
import { AuthService } from 'src/app/core/services/auth/auth.service';
import { checkSapceValidator } from '../dynamic-form/validators/checkspace-validator';
import { compareValueValidator } from '../dynamic-form/validators/compare-value-validator';
import { LoadingBarService } from '@ngx-loading-bar/core';

declare var $: any;

@Component({
  selector: 'app-dynamic-table',
  templateUrl: './dynamic-table.component.html',
  styleUrls: ['./dynamic-table.component.css']
})
export class DynamicTableComponent implements OnInit, AfterViewInit {

  // Example of columns arra
  // {
  //   label: 'State',
  //   columnKey: 'state',                column key from backend
  //   filterType: 'single-select',       filterType can be 'input', 'single-select', 'multi-select'
  //   filterKey: 'searchState',          key for indivaidual column lazy load
  //   dropdownArr : [                    array for single-select and multi-select
  //     {
  //       id: null,
  //       value: 'All',
  //     },
  //     {
  //       id: 1,
  //       value: 'State 1',
  //     },
  //   }
  @ViewChild('dt') dt: any;
  @ViewChild('bell') public bell: ElementRef;
  @ViewChildren('tablecell') tablecell: QueryList<ElementRef>;
  @ViewChildren('datetime') datetime: QueryList<CalendarModule>;
  @Input('showGlobalDateFilter') showGlobalDateFilter: boolean = false;
  @Input('globalDateField') globalDateField: string = 'created_at' ;
  @Input('filterFinancialYear') filterFinancialYear = false;
  @Input('columnsOnAdd') columnsOnAdd;
  // loader: any;
  // @Input('loader') set tableLoader(loader){
  //   this.loader = loader;
  //   console.log(this.loader,"in tabel loader")
  //   this.loader.progress$.subscribe(data=>{
  //     console.log(data,"loaderdata")
  //   })
  //   console.log("loadreeeeeeeeeeeeeeeeeee",this.loader)
  // };
  @ViewChild('cancelbutton') cancelbutton: ElementRef;
  @ViewChild('editButton') editButton: ElementRef
  @ViewChild('addForm') addForm;
  isCurrentFormInvalid: boolean = false;
  @Input('compareValidators') compareValidators = null;
  globalFilter: any;
  globalFromDate: Date;
  globalToDate: Date;
  globalDateRange: Date[] = [];
  isDesktop: boolean = false;
  columntoadd: any;
  rangeDate: Date[];
  firstDateSelected = true;
  i = 0;
  @Input('showAddRow') showAddRow: boolean = false;
  secondDateSelected: boolean = false;
  secondDateSelectedOp: boolean = false;
  firstDateSelectedOp: boolean = true; stateKey: string;
  uniqueKey: any = null;
  isDisableOp: boolean = true;
  selectedItems: any[];
  @Input('columns') set columnsData(columns) {
    // this.columns = columns;
    _.each(columns, (col) => {
      col.field = col.columnKeyLabel || col.control_name
    })
    
    // _.each(columns, item => {
    //   item.validations && item.validations.push(checkSapceValidator);
    //   if (!item.hasOwnProperty('hide')) {
    //     item.hide = false;
    //   }
    // })
    // this.columns = _.filter(columns, item => {
    //   if (item.hide == false)
    //   return item;
    // })
    this.columns = _.map(columns,item=>item)
   
    // this.ref.detectChanges()
      // this.colFlatArray = _.pluck(this.columns, 'control_name')
      // console.log('columns',this.columns,'colflatarray',this.colFlatArray);
      // this.createControl(columns);
      // if (this.currentMaster && this.currentMaster == 'offerLetterParams') {
      //   this.editForm.valueChanges.subscribe(val => {
      //     if (val.configvalue3 == 'single-select' || val.configvalue3 == 'multi-select') {
      //       this.columns[_.findIndex(this.columns, { control_name: 'configvalue4' })].hideField = false;
      //       this.editForm.controls['configvalue4'].setValidators([Validators.required]);
      //       this.editForm.controls['configvalue4'].updateValueAndValidity({ emitEvent: false });
      //     } else {
      //       this.columns[_.findIndex(this.columns, { control_name: 'configvalue4' })].hideField = true;
      //       this.editForm.controls['configvalue4'].patchValue(null, { emitEvent: false });
      //       this.editForm.controls['configvalue4'].clearValidators();
      //       this.editForm.controls['configvalue4'].updateValueAndValidity({ emitEvent: false });

      //     }
      //   })
      // }
    


   

    // this.ref.detectChanges();
  };
  @Input('data') set setdata(data) {
    // this.loader.complete();
    if (data ) {
      this.loader.complete();
      this.loader.stop();
      // console.log("data..........*****", data, this.loader);
      this.data = data;
      this.originalData = JSON.parse(JSON.stringify(data));

   
      // this.loader.stop();

      if (data.length) {
        setTimeout(() => {

          $('td').each(function () {
            var $this = $(this);
            let tdWidth = $(this).width();
           
            if ((tdWidth < $(this).children().width() || this.offsetWidth < this.scrollWidth) && $this.text() != 'more_vert' && !$this.text().includes('(*)')) {
              $this.attr('title', $this.text());
            }
        
          });
        }, 1000);
        // this.ref.detectChanges();
      }

    }
  };

  CopyData: any;
  data: any[] = [];
  originalData: any[] = [];
  exportAllData: any[] = [];
  displayDialog: boolean = false;
  columns: any[] = [];
  umberFilter: any;
  @Input('exportData') set exportData(exportData) {

    if (exportData && exportData.data && exportData.exportFormat && exportData.columns) {

      this.ExcelService.exportAllData(exportData.data, exportData.columns, exportData.exportFormat, this.exportfileName);
      this[`${exportData.exportFormat}apihitting`] = false;
    }

  };
  @Input('eventCopy') eventCopy;
  @Input('isGlobalSearch') isGlobalSearch = false;
  @Input('isPaginator') isPaginator = true;
  @Input('isSort') isSort = true;
  @Input('isLazyLoadData') isLazyLoadData = false;
  @Input('totalRecords') totalRecords: number;
  @Input('isMultipleSelect') isMultipleSelect = false;
  @Input('isBulkSelect') isBulkSelect = false;
  @Input('actionHeaderLabel') actionHeaderLabel :any;

  // @Input('isMassUpdate') isMassUpdate = false;
  // for starting checkbox column
  actionOptions: any[] = [];
  @Input('actionOptions') set setaction(val) {
    // console.log("actionnnnnn",val);
    this.actionOptions = val;
  }              // current actions - add, update, delete, view
  @Input('isFilterRow') isFilterRow = false;           // individual filter is there or not
  @Input('rowsPerPageOptions') rowsPerPageOptions: any;
  @Input('rows') rows: any;
  @Input('tableOptions') tableOperations: any;
 
  @Input('isRowWiseActionOptions') isRowWiseActionOptions = false;
  @Input('isExport') isExport = true;
  @Input('isColVisibile') isColVisibile = false;
  @Input('fianacialyear') fianacialyear: any;
  @Input('showSerial') showSerial = true;           // individual filter is there or not
  @Input('isEditable') isEditable = false;
  @Input('showBlockUnblock') showBlockUnblock = false;
  @Input('showAdd') showAdd = false;
  @Input('hideActions') hideActions = false;
  @Input('isVariableHeight') isVariableHeight = false;
  @Input('scrollHeight') scrollHeight: any;
  @Input('exportfileName') exportfileName: any;
  @Input('customHeight') customHeight: boolean = false;
  @Input('showDelete') showDelete: boolean = false;
  @Input('currentMaster') currentMaster;
  @Input('uniqueKey') set state(uniqueKey) {
  
    // this.stateKey = `statedemo-session${this.authService.curentUrl.value}`
    if (uniqueKey) {
      this.uniqueKey = uniqueKey;
      this.stateKey = `${this.stateKey}-${uniqueKey}`;
 
    }
  };
  @Input('isCustomClickable') isCustomClickable: false;

  singleSelectValue: any;
  selection: any[] = [];
  colspanValue: any;
  financialyear = []
  financialYearList = [];
  isRangeSelected: any;
  rangeValues = [0, 100];
  @Output('onLazyLoadFilterChange') onLazyLoadFilterChange = new EventEmitter();
  @Output('onIndividualFilter') onColumnFilterChange = new EventEmitter();
  @Output('onActionClick') onActionClick = new EventEmitter();
  @Output('onExportClick') onExportClick = new EventEmitter();
  @Output('onDelete') onDelete = new EventEmitter();
  @Output('onOperationClick') onOperationClick = new EventEmitter();
  @Output('onclickableItemClicked') onclickableItemClicked = new EventEmitter();
  @Output('onChangeStatus') onChangeStatus = new EventEmitter();
  @Output('onRowEditSave') onRowEditSave = new EventEmitter();
  @Output('saveEditableTableData') saveEditableTableData = new EventEmitter();
  @Output('onRankingClicked') onRankingClicked = new EventEmitter();
  @Output('onRowDelete') onRowDelete = new EventEmitter();
  @Output('selectionData') selectionData = new EventEmitter();

  frozenWidth: any;
  lazyObject: {};
  rowData: any;
  rowActionOptions: any[] = [];
  filterForm: FormGroup;
  editForm: FormGroup;
  currentForm: FormGroup;
  financialyr: any;
  columnVisibility: any[] = [];
  selectedColumnVisibility: any;
  isoverlayVisible: boolean = false;
  numberFilter: number;
  col = [];
  isFormInvalid: boolean = false;
  showMobileAction = false;
  colFlatArray: any[] = [];
  // invalidFlag:boolean = false;
  isDisable = true;
  sessionObj: any;
  constructor(private configService: ConfigService,
    private lazyLoadService: LazyloadingService,
    public ExcelService: ExcelService,
    public fb: FormBuilder,
    private globalService: GlobalService,
    private loader: LoadingBarService,
    public ref: ChangeDetectorRef,
    public authService: AuthService
  ) {
    this.loader.start();
    // if (!this.uniqueKey)
      // this.stateKey = `statedemo-session${this.authService.currentUrl.value}`
  }

  ngAfterViewInit() {
    // var tableCellsArray = [];
    // this.tablecell.map(item=>{
    //   var obj = { 
    //     cellWidth:item.nativeElement.offsetWidth,
    //     contentWidth:item.nativeElement.children[0].offsetWidth
    //   };
    //   tableCellsArray.push(obj);
    // })
  

  }
  // @HostListener('window:beforeunload', ['$event'])
  // unloadNotification($event: any) {
  //   this.manageState();

  // }
  
  onRowSelect1(event){
    this.selectedItems = [event.data];
  }
  ngOnInit() {
    if (this.isEditable) {
      if (this.originalData.length) {
        setTimeout(() => {
          $('td').each(function () {
            // var $this = $(this);
            let tdWidth = $(this).width();

            var $this = $(this);

            if (this.offsetWidth < this.scrollWidth && !$this.attr('title')) {
              $this.attr('title', $this.text());
              // $this.prop('tooltipText',$this.text())
            }
          });
        }, 1000);
      }
    }
    let ua = navigator.userAgent;
    if (/Android|webOS|iPhone|iPod|BlackBerry|IEMobile|Opera Mini|Mobile|mobile|CriOS/i.test(ua))
      this.isDesktop = false;
    else
      this.isDesktop = true;
    // console.log(this.isDesktop, "vfsvfdsgvrg");

    this.columnVisibility = JSON.parse(JSON.stringify(this.columns));
    _.each(this.columnVisibility, item => {
      item.value = item.columnKeyLabel;
    })
    let stateObj = JSON.parse(localStorage.getItem(this.stateKey));
    this.selectedColumnVisibility = (stateObj && stateObj['columnOrder']) || _.pluck(this.columnVisibility, 'columnKeyLabel');
    // this.selectedColumnVisibility = _.pluck(this.columnVisibility, 'columnKeyLabel');

    // console.log('selectedColumnVisibility',this.selectedColumnVisibility);

    this.changeColspan();
    this.rows = this.rows ? this.rows : this.configService.rows;
    this.rowsPerPageOptions = this.rowsPerPageOptions ? this.rowsPerPageOptions : this.configService.rowsPerPageOptions;
    this.financialYearList = this.globalService.getAllFinancialyears();
    this.financialyear.push(this.globalService.getLastFinancialYear());
    // this.financialyear = this.financialyear.toString();
    // console.log("this.financialYearList.", this.financialYearList);
    // console.log("this.financialyear", this.financialyear)

    if (!this.isEditable) {
  
      
      this.filterForm = this.fb.group({});
      this.columns.forEach((item, index) => {
        if (item.filterKey) {
          const control = new FormControl(null);
          this.filterForm.addControl(item.filterKey, control);
        }
        if (item.filterKey != `search${item.columnKeyLabel}`) {
          const control = new FormControl(null);
          this.filterForm.addControl(`search${item.columnKeyLabel}`, control);
        }
      });

      // console.log(this.filterForm, 'jfbgfkjnkj');
      this.filterForm.valueChanges.pipe(
        debounceTime(400),
        distinctUntilChanged(),
        filter(data => {
          let x = true;
       
       
          for (const key in data) {
            if (data[key]) {
           
              if (_.findWhere(this.columns, { filterKey: key }).filterType == 'daterangepicker') {

                x = x && _.every(data[key], item => item != null);
               
                if (x) {
              
                  this.secondDateSelected = false;
                  this.isDisable = false;
                }
                else {
               
                  this.secondDateSelected = true;
                  this.firstDateSelected = false;
                  this.isDisable = true;
                }
              }
            }
          }
          if (x) return data;
        }),
      )
        .subscribe((val) => {
          val = _.mapObject(val, (valItem, key) => {
            if (valItem && valItem.length) {
              valItem = valItem.toString();

              if (_.findWhere(this.columns, { filterKey: key }).filterType == 'single-select' || _.findWhere(this.columns, { filterKey: key }).filterType == 'multi-select') {
                valItem = valItem.split(',');
              }

            }

            return valItem;
          })

          // console.log(val,";;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;");
          if (this.lazyObject) {
            this.lazyObject['startRecord'] = 0;
            this.dt.first = 0;
            // console.log("444444444444444444444", this.dt);
          }
          this.onLazyLoadFilterChange.emit({ filterObject: val, lazyObject: this.lazyObject });
        });
      if (this.isVariableHeight)
        this.frozenWidth = '0px';
      else
        this.frozenWidth = ((this.actionOptions && this.actionOptions.length) || this.isRowWiseActionOptions) ? (this.isMultipleSelect || this.isBulkSelect)  ? '12em' : '7em' : (this.isMultipleSelect || this.isBulkSelect) ? '5em' : '0px';
      this.initializeJQuery();
    }

    this.tableOperations && this.tableOperations.forEach(element => {
      if (element && element.icon)
        this.showMobileAction = this.showMobileAction || true;
    });

  }

  selectRow(checkValue) {
    // if (checkValue) {
    //   this.selection = this..filter(value => value.year < 2000);
    // } else {
    //   this.selection = [];
    // }
  }
  initializeJQuery() {
    $(".custom-r-i").click(function () {

      $(".custom-tgl-section").fadeToggle("slow");
    });

  }

  showslidr(ev) {
    // console.log("sliddr", ev)
  }
  // method called on pagination, sort change and global search
  loadDataLazy(event) {
    // console.log('eventlazyyy', event);
    // this.globalFilter = event.globalFilter;
  

    this.lazyObject = this.lazyLoadService.convert(event);

    let obj = Object.assign({}, this.filterForm.value)

    // for (const key in obj) {
    //     if(obj[key])
    //     obj[key] = obj[key].toString();

    // }
    let val = _.mapObject(obj, (valItem, key) => {
      if (valItem && valItem.length) {
        valItem = valItem.toString();

        if (_.findWhere(this.columns, { filterKey: key }).filterType == 'single-select' || _.findWhere(this.columns, { filterKey: key }).filterType == 'multi-select') {
          valItem = valItem.split(',');
        }

        // console.log("vaaaaaaaalItm ", valItem);
      }
      return valItem;
    })
    // console.log(";;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;",this.filterForm.value,obj);

    // console.log("fhdfkjghfdgfggfggf",this.filterForm.value,this.lazyObject)
    this.onLazyLoadFilterChange.emit({ filterObject: val, lazyObject: this.lazyObject });
    // this.onLazyLoadFilterChange.emit({ filterObject: obj, lazyObject: this.lazyObject });
  }

  // setFilterObj(){
  //   let filterObject = Object.assign({}, this.filterForm.value);
  //   for (const key in filterObject) {
  //     if (filterObject.hasOwnProperty(key)) {
  //       console.log(filterObject[key] , this.globalFilter);

  //       filterObject[key] = filterObject[key] || this.globalFilter;
  //     }
  //   }
  //   return filterObject;
  // }


  actionClicked(action, op: OverlayPanel) {
    this.onActionClick.emit({ action: action, rowData: this.rowData, filterObject: this.filterForm.value, lazyObject: this.lazyObject });
    op.hide();
  }

  onActionClicked(event, rowData,action) {
    this.rowData = rowData;
    this.rowActionOptions = this.rowData.actionOptions;
    this.onActionClick.emit({ action: action, rowData: this.rowData, filterObject: this.filterForm.value, lazyObject: this.lazyObject });
  }
  operationClicked(action, event?: any, exportFormat?: any) {
    // var doc = new jsPDF();
    if (this.lazyObject) {
      this.lazyObject['startRecord'] = 0;
      this.dt.first = 0;
      // console.log("444444444444444444444", this.dt);
    }

    var obj = {
      action: action,
      selectedData: this.selection,
      filterObject: this.filterForm.value,
      lazyObject: this.lazyObject
      // finanacialyear:'',
      // date:''
    }

    if (action == 'Export') {
      this[`${exportFormat}apihitting`] = true;

      if (this.selection && this.selection.length) {
        this.ExcelService.exportAllData(this.selection, this.columns, exportFormat, this.exportfileName);
        return this[`${exportFormat}apihitting`] = false;

      } else if (!this.isLazyLoadData) {
        let exptData = JSON.parse(JSON.stringify(this.data));

        if (this.exportfileName == 'AssessmentQuestion') {
          exptData = _.map(exptData, (item) => {
            var html = item.title;

            var div = document.createElement("div");
            div.innerHTML = html;
            var text = div.textContent || div.innerText || "image";
            item.title = text;
            return item;
          })
        }

        this.ExcelService.exportAllData(exptData, this.columns, exportFormat, this.exportfileName);
        return this[`${exportFormat}apihitting`] = false;

      } else {
        var lazyObj = JSON.parse(JSON.stringify(this.lazyObject || {}));
        lazyObj.startRecord = null;
        lazyObj.limit = null;
        obj['filterObject'] = this.filterForm.value;
        obj['lazyObject'] = lazyObj;
        obj['exportFormat'] = exportFormat;
        obj['columns'] = this.columns;
        // console.log('this.columss', this.columns)
      }
    }
    if (action == 'financialyr') {

      obj['financialyear'] = this.financialyear;
      // console.log("actt", action, this.financialyear, obj['financialyear'])
    }

    if (action && action.daterange && action.daterange.length) {
      // console.log("eventtttt datetime",event)
      if (event) {
        event.startDate = event && event[0];
        event.endDate = event && event[1];
        obj['date'] = event;
      }
      else {
        this.isDisableOp = true;
        this.firstDateSelectedOp = true;
        this.secondDateSelectedOp = false;
        var eve = {};
        eve['startDate'] = null;
        eve['endDate'] = null;
        obj['date'] = eve;

      }
      _.each(this.datetime.toArray(), item => {
        item.overlayVisible = false;
      })
    }
    this.onOperationClick.emit(obj);
  }

  clickableItemClicked(rowData, col) {
    // console.log(rowData, col);
    this.onclickableItemClicked.emit({ rowData: rowData, column: col, filterObject: this.filterForm.value, lazyObject: this.lazyObject });
  }

  rankingClicked(rowData, col) {
    // console.log("ranking", rowData);

    this.onRankingClicked.emit({ rowData: rowData, column: col });
  }

  /**
   * on column visibility selection
   */
  selectedColumns(event) {
    this.columns = JSON.parse(JSON.stringify(this.columnVisibility));
    if (this.selectedColumnVisibility && this.selectedColumnVisibility.length) {
      this.columns = _.filter(this.columns, item => {
        return (this.selectedColumnVisibility.indexOf(item.columnKeyLabel) > -1);
      })
    }
  }

  changeColspan() {
    this.colspanValue = this.columns && this.columns.length;
    // if (this.isMassUpdate) { this.colspanValue = this.colspanValue + 1; }
    if (this.isMultipleSelect || this.isBulkSelect) { this.colspanValue = this.colspanValue + 1; }
    
    if (this.actionOptions && this.actionOptions.length && this.data && this.data.length) { this.colspanValue = this.colspanValue + 1; }
    // if(this.showSerial){
    //   this.colspanValue = this.colspanValue + 1; 
    // }
    if (this.isRowWiseActionOptions && this.data && this.data.length) {
      // console.log("in rowwwwww", this.data)
      this.colspanValue = this.colspanValue + 1;
    }
    // console.log("this.colspanvelue", this.colspanValue)
  }

  changeStatus(row, index, flag) {
    this.onChangeStatus.emit({ row: row, index: index, flag: flag })

  }

  onRowEditInit(row, index) {
    // console.log("rowwwwwwwwwwwwwwww",row,index,this.cancelbutton,this.editForm)
    this.cancelbutton && this.cancelbutton.nativeElement.click();
    this.editForm.patchValue(row)

  }

  rowEditSave(row, index) {
    // console.log('this.editForm', this.editForm,index);
    this.onRowEditSave.emit(row);
    this.save('edit');
  }

  onRowEditCancel(row, index) {
    // console.log("cancelllllllll",row,index)
    this.data[index] = Object.assign({}, this.originalData[index]);
  }

  deleteRow(row, index) {
    // console.log("rowww & index delete",row,index)
    this.onRowDelete.emit({ row: row, index: index })
  }

  delete() {
    this.displayDialog = false;
    this.isCurrentFormInvalid = false;
    this.isFormInvalid = false;
  }

  addRow() {
    this.cancelbutton && this.cancelbutton.nativeElement.click();
    this.displayDialog = true;
    setTimeout(() => {

      if (this.currentMaster && this.currentMaster == 'offerLetterParams') {
        this.addForm.newForm.valueChanges.subscribe(val => {
          // console.log('val',val,'master',this.currentMaster);
          if (val.configvalue3 == 'single-select' || val.configvalue3 == 'multi-select') {
            this.columns[_.findIndex(this.columns, { control_name: 'configvalue4' })].hideField = false;
            this.addForm.newForm.controls['configvalue4'].setValidators([Validators.required]);
            this.addForm.newForm.controls['configvalue4'].updateValueAndValidity({ emitEvent: false });
          } else {
            this.columns[_.findIndex(this.columns, { control_name: 'configvalue4' })].hideField = true;
            this.addForm.newForm.controls['configvalue4'].clearValidators();
            this.addForm.newForm.controls['configvalue4'].updateValueAndValidity({ emitEvent: false });

          }
        })
      }
    }, 0);

  }
  // addRow1(){
  //   this.cancelbutton && this.cancelbutton.nativeElement.click();
  //   var obj={};
  //   this.columntoadd = JSON.parse(JSON.stringify(this.columns))
  //   this.columntoadd.forEach((item,index)=>{
  //     console.log(item,"dfffffffffffff")
  //     obj[item.control_name]="";
  //   })
  //   obj['id']=this.i;
  //   this.data.unshift(obj);
  //   this.i = this.i+1;

  //   console.log("objjjjjjjjjjjjj",obj,this.editButton)
  //   // this.editButton && this.editButton.nativeElement.click();
  //   this.data = _.map(this.data,item=>{
  //     return item;
  //   })
  //   console.log(this.data, "}}}}}}}}}}}");

  // }

  // save(type,event?) {
  //   if (type == 'add') {
  //     this.currentForm = this.addForm.newForm;
  //     //  this.isCurrentFormInvalid = this.addForm;
  //   } else {
  //     this.currentForm = this.editForm;
  //     //  this.isCurrentFormInvalid = this.editForm;
  //   }

  //   // if (currentForm.valid) {

  //   //   this.isCurrentFormInvalid = event ?event.apihitting : true;
  //     var obj = {
  //       currentForm : this.currentForm,
  //       type : type
  //     }
  //     this.saveEditableTableData.emit(obj);
  //   // }else{

  //   //   // this.isCurrentFormInvalid = true;
  //   // }

  // }

  save(type, event?) {
    var currentForm;

    if (type == 'add') {
      currentForm = this.addForm.newForm;
    } else {
      currentForm = this.editForm;
    }

    if (currentForm.valid) {
      if (type == 'add') {
        this.isCurrentFormInvalid = event ? event.apihitting : true;
        this.addForm.isFormInvalid = false;
      } else {
        this.isFormInvalid = false;
      }
      var obj = {
        currentForm: currentForm.getRawValue(),
        type: type
      }
      this.saveEditableTableData.emit(obj);
    } else {

      if (type == 'add') {
        this.addForm.isFormInvalid = true;
      } else {
        // console.log("this.isFormInavlis",this.editForm)
        this.isFormInvalid = true;
      }
    }

  }

  createControl(array) {
    // console.log('this.compareValidators', this.compareValidators);

    if (this.compareValidators) {
      this.editForm = this.fb.group({}, {
        validators: compareValueValidator(this.compareValidators)
      });
    } else {
      this.editForm = this.fb.group({});
    }
    _.each(array, field => {
      const control = new FormControl(
        { value: field.initial_value, disabled: field.disable || false },
        field.validations
      );
      this.editForm.addControl(field.control_name, control);
      checkSapceValidator(control);

    });
  }

  hasProp(row, prop, value) {
    return row.hasOwnProperty(prop) ? (row[prop] == value ? true : false) : true;
  }

  onColumnResize(event) {
    // console.log("on column resize ", event);
    if (this.originalData.length) {
      setTimeout(() => {
        $('td').each(function () {
          var $this = $(this);
          let tdWidth = $(this).width();

          // console.log("sssssssssssssssssssssssssssss",tdWidth,$(this).children().width(), $this.text())
          if (tdWidth < $(this).children().width() && $this.text() != 'more_vert') {
            $this.attr('title', $this.text());
          }
        });
      }, 1000);
    }

  }
  onColumnResizeEditable(event) {
    if (this.originalData.length) {
      setTimeout(() => {
        $('td').each(function () {
          // var $this = $(this);
          let tdWidth = $(this).width();

          var $this = $(this);
          // console.log("sssssssssssssssssssssssssssss", tdWidth, $(this).children().width(), $this.text())

          if (this.offsetWidth < this.scrollWidth && !$this.attr('title')) {
            $this.attr('title', $this.text());
          }
        });
      }, 1000);
    }
  }

  clearDateData(model) {
    this.filterForm.controls[model].patchValue(null);
    _.each(this.datetime.toArray(), item => {
      item.overlayVisible = false;
    })
   
    this.firstDateSelected = true;
    this.secondDateSelected = false;
    this.isDisable = true;

  }

  createDateFilter() {
    _.each(this.datetime.toArray(), item => {
      item.overlayVisible = false;
    })
  }

  dateFilter(event, col: string, dt) {
    // console.log("ffffffffffffffff",event,col,dt);
    event = event ? moment(event).clone().format('YYYY-MM-DD') : ''
    dt.filter(event, col, 'equals');
  }
  applyGlobalDateFilter() {
    if (!this.globalFromDate && !this.globalToDate) {
      return;
    }
  
    // Filter the data based on date range
    if (this.isLazyLoadData) {
      // For lazy loading, emit the filter event
      const filterObj = {
        fromDate: this.globalFromDate ? moment(this.globalFromDate).format('YYYY-MM-DD') : null,
        toDate: this.globalToDate ? moment(this.globalToDate).format('YYYY-MM-DD') : null,
        field: this.globalDateField
      };
      this.onLazyLoadFilterChange.emit(filterObj);
    } else {
      // For client-side filtering
      this.filterDataByDateRange();
    }
  }
  
  clearGlobalDateFilter() {
    this.globalFromDate = null;
    this.globalToDate = null;
    this.globalDateRange = [];
    
    if (this.isLazyLoadData) {
      // For lazy loading, emit clear event
      this.onLazyLoadFilterChange.emit({ fromDate: null, toDate: null, field: this.globalDateField });
    } else {
      // For client-side filtering, restore original data
      this.data = [...this.originalData];
    }
  }
  dateSelected(event, date) {
    if (date[0] && !date[1]) {
      this.firstDateSelectedOp = false
      this.secondDateSelectedOp = true;
    }
    if (date[0] && date[1]) {
      this.secondDateSelectedOp = false;
      this.isDisableOp = false;
    }
    // console.log("eventtttttt",event,date)
  }

  closeCalendar(event) {
  
    this.firstDateSelected = true;
    this.secondDateSelected = false;
    this.isDisable = true;
  }

  private filterDataByDateRange() {
    if (!this.globalFromDate && !this.globalToDate) {
      this.data = [...this.originalData];
      return;
    }
  
    const fromDate = this.globalFromDate ? moment(this.globalFromDate).startOf('day') : null;
    const toDate = this.globalToDate ? moment(this.globalToDate).endOf('day') : null;
  
    this.data = this.originalData.filter(item => {
      const rawValue =
        item && (item[this.globalDateField] || item["allocation_approved_at"] || item["created_at"] || item["purchase_date"]);
      if (!rawValue) return false;
  
      // Keep parsing permissive for mixed backend formats.
      let itemDate = moment(rawValue, [moment.ISO_8601, "YYYY-MM-DD HH:mm", "YYYY-MM-DD hh:mm", "YYYY-MM-DD"], false);
      if (!itemDate.isValid() && typeof rawValue === 'string' && rawValue.length >= 10) {
        itemDate = moment(rawValue.slice(0, 10), "YYYY-MM-DD");
      }
      if (!itemDate.isValid()) return false;
  
      if (fromDate && toDate) {
        return itemDate.isBetween(fromDate, toDate, "day", "[]");
      }
      if (fromDate) {
        return itemDate.isSameOrAfter(fromDate, "day");
      }
      if (toDate) {
        return itemDate.isSameOrBefore(toDate, "day");
      }
  
      return true;
    });
  }
  closeCalendarOp(event) {
    this.firstDateSelectedOp = true;
    this.secondDateSelectedOp = false;
    this.isDisableOp = true;
  }
  // facebook(s, id) {
  //   let d = document;
  //   let js, fjs = d.getElementsByTagName(s)[0];
  //   if (d.getElementById(id)) return;
  //   js = d.createElement(s); js.id = id;
  //   js.src = "https://connect.facebook.net/en_US/sdk.js#xfbml=1&version=v3.0";
  //   fjs.parentNode.insertBefore(js, fjs);
  // };
  // manageState(){
    
  //   let stateObj = JSON.parse(localStorage.getItem(this.stateKey));
  //   console.log("in table destroy", this.stateKey, stateObj);
  //   if (stateObj) {
  //     stateObj = _.omit(stateObj,'filters');
  //     let colWidthArr = stateObj['columnWidths'].split(',');
  //     console.log('colWidthArr', colWidthArr, "stateObj['columnOrder']", stateObj['columnOrder']);
         
  //     if (colWidthArr.length > stateObj['columnOrder'].length) {
  //       if ((this.actionOptions && this.actionOptions.length) || this.isRowWiseActionOptions)
  //         colWidthArr.shift()
  //       if (this.isMultipleSelect)
  //         colWidthArr.shift()
  //     }

  //     stateObj['columnWidths'] = colWidthArr.toString();
  //     localStorage.setItem(this.stateKey, JSON.stringify(stateObj))
  //   }
  // }

  onRowSelect(ev){
    console.log(ev,'ev')
    //  this.selectionData.emit({ count: this.selection && this.selection.length })
    
  }

  onRowUnselect(ev){
    console.log(ev,'evm')
    //  this.selectionData.emit({ count: this.selection && this.selection.length })    
  }

  
  // ngOnDestroy() {
  //  this.manageState();
  // }

}
