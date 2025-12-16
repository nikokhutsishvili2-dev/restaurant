import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Musicdata } from '../../services/musicdata';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {

  fb = inject(FormBuilder)
  auth = inject(Musicdata)

  form = this.fb.nonNullable.group({
    firstName: ['', [Validators.required]],
    lastName: ['', [Validators.required]],
    age: [0, [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]],
    address: ['', [Validators.required]],
    phone: ['', [Validators.required]],
    zipcode: ['', [Validators.required]],
    avatar: ['', [Validators.required]],
    gender: ['', [Validators.required]],
  })

  register() {

    if(!this.form.valid) return

    this.auth.signUp(this.form.getRawValue()).subscribe(()=>{
      alert('registered')
    })

  }

}
