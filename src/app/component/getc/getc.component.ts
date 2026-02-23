import { Component, OnInit, Inject } from '@angular/core';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-getc',
  templateUrl: './getc.component.html',
  styleUrls: ['./getc.component.scss']
})
export class GetcComponent implements OnInit {
msg:string=''
  constructor(
    private _dialog:MatDialog,
    private _matdref:MatDialogRef<GetcComponent>,
    @Inject(MAT_DIALOG_DATA) private data:string
  ) { }

  ngOnInit(): void {
    this.msg=this.data
  }
  onclose(flag:boolean){
    this._matdref.close(flag);
     
  }

}
