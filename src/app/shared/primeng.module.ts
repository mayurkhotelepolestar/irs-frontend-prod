import { NgModule } from "@angular/core";
import {CalendarModule} from 'primeng/calendar';
import {CheckboxModule} from 'primeng/checkbox';
import {PanelModule} from 'primeng/panel';
import {OverlayPanelModule} from 'primeng/overlaypanel';
import {ProgressBarModule} from 'primeng/progressbar';
import {SliderModule} from 'primeng/slider';
import {CarouselModule} from 'primeng/carousel';
import {InputSwitchModule} from 'primeng/inputswitch';
import {TabMenuModule} from 'primeng/tabmenu';
import {ChartModule} from 'primeng/chart';
import { TableModule } from 'primeng/table';
import { DropdownModule } from 'primeng/dropdown';
import { MultiSelectModule } from 'primeng/multiselect';
import {ButtonModule} from 'primeng/button'
import { TooltipModule } from 'primeng/tooltip';
import {DialogModule} from 'primeng/dialog';
import {RadioButtonModule} from 'primeng/radiobutton';
import {MenuModule} from 'primeng/menu';
import {ScrollPanelModule} from 'primeng/scrollpanel';


@NgModule({
imports:[CalendarModule,CheckboxModule,PanelModule, OverlayPanelModule,ProgressBarModule, SliderModule,CarouselModule,InputSwitchModule,TabMenuModule,ChartModule, TableModule, DropdownModule, MultiSelectModule, ButtonModule,TooltipModule, DialogModule, RadioButtonModule, MenuModule, ScrollPanelModule],
exports:[CalendarModule,CheckboxModule,PanelModule, OverlayPanelModule,ProgressBarModule,SliderModule,CarouselModule,InputSwitchModule,TabMenuModule,ChartModule, TableModule, DropdownModule, MultiSelectModule, ButtonModule,TooltipModule, DialogModule, RadioButtonModule, MenuModule, ScrollPanelModule],
})

export class PrimgNgModule{

}