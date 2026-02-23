import { state } from '@angular/animations';
import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators, FormArray } from '@angular/forms';
import { Iuser, Address, Current, Permanent, Icountry } from 'src/app/model/users';
import { UsersService } from 'src/app/component/usersdash/users.service';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-userf',
  templateUrl: './userf.component.html',
  styleUrls: ['./userf.component.scss']
})
export class UserfComponent implements OnInit {
  isinsditmode: boolean = false
  userform!: FormGroup;
  userId: string = ''
  editobj!:Iuser
  countries: Array<Icountry> = [
    { name: "Afghanistan" },
    { name: "Albania" },
    { name: "Algeria" },
    { name: "Andorra" },
    { name: "Angola" },
    { name: "Antigua and Barbuda" },
    { name: "Argentina" },
    { name: "Armenia" },
    { name: "Australia" },
    { name: "Austria" },
    { name: "Azerbaijan" },
    { name: "Bahamas" },
    { name: "Bahrain" },
    { name: "Bangladesh" },
    { name: "Barbados" },
    { name: "Belarus" },
    { name: "Belgium" },
    { name: "Belize" },
    { name: "Benin" },
    { name: "Bhutan" },
    { name: "Bolivia" },
    { name: "Bosnia and Herzegovina" },
    { name: "Botswana" },
    { name: "Brazil" },
    { name: "Brunei" },
    { name: "Bulgaria" },
    { name: "Burkina Faso" },
    { name: "Burundi" },
    { name: "Cabo Verde" },
    { name: "Cambodia" },
    { name: "Cameroon" },
    { name: "Canada" },
    { name: "Central African Republic" },
    { name: "Chad" },
    { name: "Chile" },
    { name: "China" },
    { name: "Colombia" },
    { name: "Comoros" },
    { name: "Congo (Congo-Brazzaville)" },
    { name: "Costa Rica" },
    { name: "Croatia" },
    { name: "Cuba" },
    { name: "Cyprus" },
    { name: "Czech Republic" },
    { name: "Democratic Republic of the Congo" },
    { name: "Denmark" },
    { name: "Djibouti" },
    { name: "Dominica" },
    { name: "Dominican Republic" },
    { name: "Ecuador" },
    { name: "Egypt" },
    { name: "El Salvador" },
    { name: "Equatorial Guinea" },
    { name: "Eritrea" },
    { name: "Estonia" },
    { name: "Eswatini" },
    { name: "Ethiopia" },
    { name: "Fiji" },
    { name: "Finland" },
    { name: "France" },
    { name: "Gabon" },
    { name: "Gambia" },
    { name: "Georgia" },
    { name: "Germany" },
    { name: "Ghana" },
    { name: "Greece" },
    { name: "Grenada" },
    { name: "Guatemala" },
    { name: "Guinea" },
    { name: "Guinea-Bissau" },
    { name: "Guyana" },
    { name: "Haiti" },
    { name: "Honduras" },
    { name: "Hungary" },
    { name: "Iceland" },
    { name: "India" },
    { name: "Indonesia" },
    { name: "Iran" },
    { name: "Iraq" },
    { name: "Ireland" },
    { name: "Israel" },
    { name: "Italy" },
    { name: "Jamaica" },
    { name: "Japan" },
    { name: "Jordan" },
    { name: "Kazakhstan" },
    { name: "Kenya" },
    { name: "Kiribati" },
    { name: "Kuwait" },
    { name: "Kyrgyzstan" },
    { name: "Laos" },
    { name: "Latvia" },
    { name: "Lebanon" },
    { name: "Lesotho" },
    { name: "Liberia" },
    { name: "Libya" },
    { name: "Liechtenstein" },
    { name: "Lithuania" },
    { name: "Luxembourg" },
    { name: "Madagascar" },
    { name: "Malawi" },
    { name: "Malaysia" },
    { name: "Maldives" },
    { name: "Mali" },
    { name: "Malta" },
    { name: "Marshall Islands" },
    { name: "Mauritania" },
    { name: "Mauritius" },
    { name: "Mexico" },
    { name: "Micronesia" },
    { name: "Moldova" },
    { name: "Monaco" },
    { name: "Mongolia" },
    { name: "Montenegro" },
    { name: "Morocco" },
    { name: "Mozambique" },
    { name: "Myanmar" },
    { name: "Namibia" },
    { name: "Nauru" },
    { name: "Nepal" },
    { name: "Netherlands" },
    { name: "New Zealand" },
    { name: "Nicaragua" },
    { name: "Niger" },
    { name: "Nigeria" },
    { name: "North Korea" },
    { name: "North Macedonia" },
    { name: "Norway" },
    { name: "Oman" },
    { name: "Pakistan" },
    { name: "Palau" },
    { name: "Panama" },
    { name: "Papua New Guinea" },
    { name: "Paraguay" },
    { name: "Peru" },
    { name: "Philippines" },
    { name: "Poland" },
    { name: "Portugal" },
    { name: "Qatar" },
    { name: "Romania" },
    { name: "Russia" },
    { name: "Rwanda" },
    { name: "Saint Kitts and Nevis" },
    { name: "Saint Lucia" },
    { name: "Saint Vincent and the Grenadines" },
    { name: "Samoa" },
    { name: "San Marino" },
    { name: "Sao Tome and Principe" },
    { name: "Saudi Arabia" },
    { name: "Senegal" },
    { name: "Serbia" },
    { name: "Seychelles" },
    { name: "Sierra Leone" },
    { name: "Singapore" },
    { name: "Slovakia" },
    { name: "Slovenia" },
    { name: "Solomon Islands" },
    { name: "Somalia" },
    { name: "South Africa" },
    { name: "South Korea" },
    { name: "South Sudan" },
    { name: "Spain" },
    { name: "Sri Lanka" },
    { name: "Sudan" },
    { name: "Suriname" },
    { name: "Sweden" },
    { name: "Switzerland" },
    { name: "Syria" },
    { name: "Taiwan" },
    { name: "Tajikistan" },
    { name: "Tanzania" },
    { name: "Thailand" },
    { name: "Timor-Leste" },
    { name: "Togo" },
    { name: "Tonga" },
    { name: "Trinidad and Tobago" },
    { name: "Tunisia" },
    { name: "Turkey" },
    { name: "Turkmenistan" },
    { name: "Tuvalu" },
    { name: "Uganda" },
    { name: "Ukraine" },
    { name: "United Arab Emirates" },
    { name: "United Kingdom" },
    { name: "United States" },
    { name: "Uruguay" },
    { name: "Uzbekistan" },
    { name: "Vanuatu" },
    { name: "Vatican City" },
    { name: "Venezuela" },
    { name: "Vietnam" },
    { name: "Yemen" },
    { name: "Zambia" },
    { name: "Zimbabwe" }
  ];

  constructor(
    private router: Router,
    private routes: ActivatedRoute,
    private _userservice: UsersService
  ) { }

  ngOnInit(): void {
      
    this.createform();
    this.f['address'].get('current')?.valueChanges
      .subscribe(res => {
        if (this.f['address'].get('current')?.valid) {
          this.f['isaddsame'].enable()
        }
        else {
          this.f['isaddsame'].disable();
          this.f['isaddsame'].reset();
        }
      })

    this.f['isaddsame'].valueChanges
      .subscribe(res => {
        if (this.f['isaddsame'].value) {
          let val = this.f['address'].get('current')?.value;
          console.log(res)
          this.f['address'].get('permanent')?.patchValue(val, { emitEvent: false });
           this.f['address'].get('permanent')?.disable()
        }
      })


    //this.addskill()
    this.onusersubmit()
   
    this.userId = this.routes.snapshot.params['userid']
    
        console.log(this.userId)
    if (this.userId) {
      this.isinsditmode = true
      this._userservice.edituser(this.userId).subscribe({
        next: res => {
          console.log(res)
         //this.editobj=res
         this.userform.patchValue({...res,skill:[]});
          this.skillarr.clear()
          res?.skill.forEach(skill=>{
            let formControl=new FormControl(skill,[Validators.required]);
            this.skillarr.push(formControl);
            this.checkaddsame();
          })

        },
        error: err => {
          console.log(err)
        }
      })
     
    }
  

    //this.onskillremove(i)

  }
  createform() {
    this.userform = new FormGroup({
      username: new FormControl(null, [Validators.required], []),
      userRole: new FormControl('candidate', [Validators.required], []),
      profileDiscription: new FormControl(null, [Validators.required], []),
      profileImg: new FormControl(null, [Validators.required], []),
      experienceofyears: new FormControl('1 to 3', [Validators.required], []),
      isactive: new FormControl(true, [Validators.required], []),
      address: new FormGroup({
        current: new FormGroup({
          country: new FormControl(null, [Validators.required], []),
          state: new FormControl(null, [Validators.required], []),
          city: new FormControl(null, [Validators.required], []),
          zipcode: new FormControl(null, [Validators.required], [])
        }),
        permanent: new FormGroup({
          country: new FormControl(null, [Validators.required], []),
          state: new FormControl(null, [Validators.required], []),
          city: new FormControl(null, [Validators.required], []),
          zipcode: new FormControl(null, [Validators.required], [])
        })
      }),
      isaddsame: new FormControl({ value: false, disabled: true }, [Validators.required]),
      skill: new FormArray([new FormControl(null, [Validators.required])])
    })

  }

  onimg(eve: any) {
    console.log(eve.target.files)

  }
  onusersubmit() {
    console.log(this.userform);
    let ob = { ...this.userform.getRawValue(), userId: Date.now().toString() };
    if (this.userform.valid) {
      this._userservice.createuser(ob).subscribe({
        next: res => {
          if (res) {
            console.log(res)
            this.router.navigate(['/users'])
          }

        },
        error: err => {
          console.log(err)
        }
      })


    }

    //let  user:Iuser=this.userform.getRawValue();
  }


  get f() {
    return this.userform.controls
  }
  get skillarr() {
    return this.f['skill'] as FormArray
  }

  addskill() {
    if (this.skillarr.valid) {
      let skillc = new FormControl(null, [Validators.required])
      this.skillarr.push(skillc)
    }
  }

  onskillremove(i: number) {
    return this.skillarr.removeAt(i)
  }


  onUpdate() {
    if(this.userform.valid){
   let ob= this.userform.getRawValue();
   this._userservice.updateuser({...ob,userId:this.userId}).subscribe({
    next:res=>{
      console.log(res);
      this.isinsditmode=false
      this.userform.reset();
      this.router.navigate(['users'])
    }
   })
  
    }


  }

  checkaddsame(){
    const current =this.f['address'].get('current')?.value;
        const permanent =this.f['address'].get('permanent')?.value;
        if(this.f['address'].get('current')?.valid){
          this.f['isaddsame']?.enable({emitEvent:false})
        }
        const issame=JSON.stringify(current)===JSON.stringify(permanent)
        if(issame && this.f['address'].get('current')?.valid){
          this.f['isaddsame'].setValue(true,{emitEvent:false});
          this.f['address'].get('permanent')?.disable({emitEvent :false})
        }
  }

}
