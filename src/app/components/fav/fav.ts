import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Musicdata } from '../../services/musicdata';
import { Card } from '../card/card';
import { Dish } from '../../dataforms';


@Component({
  selector: 'app-fav',
  imports: [Card],
  templateUrl: './fav.html',
  styleUrl: './fav.css',
})
export class Fav {
  private musicservice = inject(Musicdata);

  public myFavMusics = toSignal(this.musicservice.getFavs(), {
    initialValue: undefined,
  });

  
}
