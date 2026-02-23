import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-homedash',
  templateUrl: './homedash.component.html',
  styleUrls: ['./homedash.component.scss']
})
export class HomedashComponent implements OnInit {

  constructor(
    private _router:Router,
    private _routes:ActivatedRoute
  ) { }

  ngOnInit(): void {
    
  }
  gotopr(){
    this._router.navigate(['products'])

  }

}
