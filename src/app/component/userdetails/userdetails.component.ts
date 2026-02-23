import { Component, OnInit } from '@angular/core';
import { ActivatedRoute ,Router} from '@angular/router';
import { UsersService } from '../usersdash/users.service';
import { Iuser } from 'src/app/model/users';
import { GetcComponent } from 'src/app/component/getc/getc.component';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { filter, switchMap } from 'rxjs';



@Component({
  selector: 'app-userdetails',
  templateUrl: './userdetails.component.html',
  styleUrls: ['./userdetails.component.scss']
})
export class UserdetailsComponent implements OnInit {
  userid!:string;
  ob!:Iuser;
  usereId!:string

  constructor(
    private _actroute:ActivatedRoute,
    private _userservice:UsersService,
     private _dialog:MatDialog,
         private _router:Router,

     // private _:UsersService
  ) { }

  ngOnInit(): void {
    console.log(this._actroute.snapshot.params['userid']);
    this._actroute.snapshot.params['userid']
    this._actroute.params.subscribe(res=>{
       this.userid = res['userid'];
      console.log(this.userid);
    })
   this.getuserdetails(this.userid);
  }

  getuserdetails(userid:string){
    this._userservice.grtuserbyid(userid)
    .subscribe(res=>{
      if(res){
        this.ob=res;
        console.log(this.ob);
      }
    })
  }

  ondelete(ob: Iuser){
     let config=new MatDialogConfig();
    config.data=`Are you sure to delete this user with id ${this.usereId}`;
    config.disableClose=true;
    this._dialog.open(GetcComponent,config).afterClosed()
    .pipe(
      filter(p=>p),
      switchMap(async () => this._userservice.removeuser(ob.userId))
    ).subscribe({
      next:res=>{
        console.log(res)
        this._router.navigate(['users'])
      },
      error:err=>{
        console.log(err)
      }
    })


  }
  onedit(ob:Iuser){ 

   // this._dialog.open(GetcComponent,config).afterClosed
   
    
  }




}
