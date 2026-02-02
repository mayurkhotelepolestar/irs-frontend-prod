import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
@Component({
  selector: 'app-internalerror',
  templateUrl: './internalerror.component.html',
  styleUrls: ['./internalerror.component.scss']
})
export class InternalerrorComponent implements OnInit {

  constructor(private router : Router) { }

  ngOnInit(): void {
  }
  navigateToHome() {
    this.router.navigate(['/login']);
  }
}