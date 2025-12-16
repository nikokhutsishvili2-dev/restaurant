import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Musicdata } from '../../services/musicdata';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  fb = inject(FormBuilder);
  auth = inject(Musicdata);

  form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]],
  });

  
  constructor(private router:Router){}

  login() {

    if (!this.form.valid) return;

    this.auth.signIn(this.form.getRawValue()).subscribe(() => {
      alert('loged in');
          this.router.navigate([''])
    });
  }
  
}
