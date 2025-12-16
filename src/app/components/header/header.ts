import { Component, inject, signal } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Musicdata } from '../../services/musicdata';

@Component({
  selector: 'app-header',
  imports: [RouterModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {

  menuOpen = signal(false)
  auth = inject(Musicdata)

  toggleMenu():void{
    this.menuOpen.update( v => !v)
  }
}
