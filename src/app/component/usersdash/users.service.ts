import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Iuser, Address, Current, Permanent } from 'src/app/model/users';

@Injectable({
  providedIn: 'root'
})
export class UsersService {
  arr: Iuser[] = [
    {
      username: "john",
      userId: '23',
      userRole: 'Admin',
      profileDiscription: 'lorem lorem',
      profileImg: 'https://static.vecteezy.com/system/resources/previews/000/439/863/non_2x/vector-users-icon.jpg',
      skill: ['js', 'ts'],
      experienceYears: "3 to 5",
      isactive: true,
      address: {
        current: {
          city: 'delli',
          state: 'delli',
          country: 'india',
          zipcode: '123 123'
        },
        permanent: {
          city: 'delli',
          state: 'delli',
          country: 'india',
          zipcode: '123 123'
        }
      }

    },
    {
      username: "jane",
      userId: '24',
      userRole: 'User',
      profileDiscription: 'lorem lorem',
      profileImg: 'https://static.vecteezy.com/system/resources/previews/000/439/863/non_2x/vector-users-icon.jpg',
      skill: ['js', 'ts'],
      experienceYears: "3 to 5",
      isactive: false,
      address: {
        current: {
          city: 'delli',
          state: 'delli',
          country: 'india',
          zipcode: '123 123'
        },
        permanent: {
          city: 'kolkatta',
          state: 'up',
          country: 'india',
          zipcode: '123 123'
        }
      }

    }
  ]

  constructor() { }
  getusers(): Observable<any> {
    return of(this.arr)

  }
  grtuserbyid(id: string): Observable<any> {
    let user = this.arr.find(user => user.userId === id)
    console.log(user);
    return of(user)
  }

  createuser(ob: Iuser): Observable<Iuser> {
    this.arr.push(ob);
    console.log(ob)
    return of(ob)
  }

  removeuser(id:string){
     let i=this.arr.findIndex(p=>p.userId===id);
     this.arr.splice(i,1)
  }

  edituser(id:string){
    let i=this.arr.find(i=>i.userId===id)
    console.log(i)
     return of(i)
  }
   updateuser(ob:Iuser){
    let i=this.arr.findIndex(i=>i.userId===ob.userId)
    console.log(i)
    this.arr[i]=ob
     return of(i)

  }

}