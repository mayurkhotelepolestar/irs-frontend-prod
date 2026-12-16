import { Component, OnInit, ChangeDetectorRef } from "@angular/core";
import { GlobalService } from "src/app/core/services/global/global.service";
import { ToasterService } from "src/app/core/services/toaster/toaster.service";

@Component({
  selector: "app-asset-management-dashboard",
  templateUrl: "./asset-management-dashboard.component.html",
  styleUrls: ["./asset-management-dashboard.component.scss"],
})
export class AssetManagementDashboardComponent implements OnInit {
  loading = false;
  data: any = null;

  private readonly typeColors = [
    "#1966b8",
    "#10b981",
    "#f59e0b",
    "#8b5cf6",
    "#ef4444",
    "#06b6d4",
    "#ec4899",
    "#64748b",
  ];

  private readonly allocColors = ["#1966b8", "#10b981", "#94a3b8"];

  constructor(
    private globalService: GlobalService,
    private toaster: ToasterService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading = true;
    this.globalService
      .getRequestWithParams("asset/management-dashboard")
      .subscribe(
        (res: any) => {
          this.loading = false;
          const payload = res && res.result ? res.result : res;
          this.data = payload || null;
          this.cdr.detectChanges();
        },
        () => {
          this.loading = false;
          this.toaster.showToaster(
            "error",
            "Failed to load asset management dashboard."
          );
          this.cdr.detectChanges();
        }
      );
  }

  get summary(): any {
    return (this.data && this.data.summary) || {};
  }

  get acknowledgement(): any {
    return (this.summary && this.summary.acknowledgement) || {};
  }

  getAckChartItems(): { label: string; count: number; color: string }[] {
    const ack = this.acknowledgement;
    return [
      {
        label: "Acknowledged",
        count: Number(ack.acknowledged) || 0,
        color: "#10b981",
      },
      {
        label: "Denied",
        count: Number(ack.denied) || 0,
        color: "#ef4444",
      },
    ];
  }

  getAckDonutStyle(): string {
    const items = this.getAckChartItems();
    const total = items.reduce((sum, item) => sum + item.count, 0);
    if (!total) {
      return "conic-gradient(#e2e8f0 0% 100%)";
    }
    let acc = 0;
    const stops = items.map((item) => {
      const pct = (item.count / total) * 100;
      const start = acc;
      acc += pct;
      return item.color + " " + start + "% " + acc + "%";
    });
    return "conic-gradient(" + stops.join(", ") + ")";
  }

  getAckRespondedTotal(): number {
    return this.getAckChartItems().reduce((sum, item) => sum + item.count, 0);
  }

  getStatusBarItems(): { label: string; count: number; percent: number }[] {
    const sc = (this.data && this.data.status_counts) || {};
    const labels = ["In Stock", "Theft", "Sold", "E-Scrap"];
    const items = labels.map((label) => ({
      label,
      count: Number(sc[label]) || 0,
    }));
    const max = Math.max(1, ...items.map((i) => i.count));
    return items.map((i) => ({
      ...i,
      percent: Math.round((i.count / max) * 100),
    }));
  }

  getTypeSegmentColor(index: number): string {
    return this.typeColors[index % this.typeColors.length];
  }

  getAllocBarColor(index: number): string {
    return this.allocColors[index % this.allocColors.length];
  }

  getPurchaseSparklinePoints(): string {
    const trend = (this.data && this.data.purchase_trend) || [];
    if (!trend.length) return "";
    const max = Math.max(1, ...trend.map((t: any) => Number(t.count) || 0));
    const w = 320;
    const h = 100;
    const pad = 10;
    return trend
      .map((t: any, i: number) => {
        const x =
          trend.length === 1
            ? w / 2
            : pad + (i / (trend.length - 1)) * (w - pad * 2);
        const y = pad + (1 - (Number(t.count) || 0) / max) * (h - pad);
        return `${x},${y}`;
      })
      .join(" ");
  }

  getPurchaseSparklineDots(): { x: number; y: number }[] {
    const trend = (this.data && this.data.purchase_trend) || [];
    if (!trend.length) return [];
    const max = Math.max(1, ...trend.map((t: any) => Number(t.count) || 0));
    const w = 320;
    const h = 100;
    const pad = 10;
    return trend.map((t: any, i: number) => {
      const x =
        trend.length === 1
          ? w / 2
          : pad + (i / (trend.length - 1)) * (w - pad * 2);
      const y = pad + (1 - (Number(t.count) || 0) / max) * (h - pad);
      return { x, y };
    });
  }

}
