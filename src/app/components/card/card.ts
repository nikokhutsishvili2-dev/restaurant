import { Component, inject, Input } from '@angular/core';
import { Dish } from '../../dataforms';
import { Musicdata } from '../../services/musicdata';
import { tap } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule, UpperCasePipe } from '@angular/common';

@Component({
  selector: 'app-card',
  imports: [UpperCasePipe],
  templateUrl: './card.html',
  styleUrl: './card.css',
})
export class Card {
  @Input() dishObj!: Dish;
  @Input() isInAll: boolean = false;

  constructor(private router: Router) {}

  goToDetails(id: number) {
    this.router.navigate(['details', id]);
  }

  private musicservice = inject(Musicdata);

  addToFav(musicData: { quantity: number; price: number; productId: number }) {
    this.musicservice
      .sendToFav(musicData)
      .pipe(tap((response) => console.log('sended data' + response)))
      .subscribe({
        next: (response) => {
          alert(response);
        },
        error: (err) => {
          alert(err);
        },
      });
  }

  deleteMusic(id: number) {
    this.musicservice.delMusic(id).subscribe({
      next: () => {
        alert('deleted');
      },
      error: (err) => {
        alert(err);
      },
    });
  }
}
