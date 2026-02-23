import { Component, OnInit } from '@angular/core';
import { UsersService } from './users.service';

@Component({
  selector: 'app-usersdash',
  templateUrl: './usersdash.component.html',
  styleUrls: ['./usersdash.component.scss']
})
export class UsersdashComponent implements OnInit {
  users!:any[];

  constructor(
    private _userservice:UsersService
  ) { }

  ngOnInit(): void {
  this.getu();
  }
  getu(){
    this._userservice.getusers()
    .subscribe(res=>{
      console.log(res);
      this.users=res;

    })
  }


}
