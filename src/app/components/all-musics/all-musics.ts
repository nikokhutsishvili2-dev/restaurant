import { Component, computed, inject, signal } from '@angular/core';
import { Card } from '../card/card';
import { CommonModule } from '@angular/common';
import { Musicdata } from '../../services/musicdata';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-all-musics',
  imports: [Card, FormsModule],
  templateUrl: './all-musics.html',
  styleUrl: './all-musics.css',
})
export class AllMusics {
 private musicservice = inject(Musicdata);

  // 1) original musics coming from API
  // toSignal turns Observable → signal
  public myMusics = toSignal(this.musicservice.getProducts(), {
    initialValue: undefined,
  });

  // 2) signal for the text typed in search bar
  // starts empty
  public searchText = signal('');

  // 3) computed signal: filters musics when searchText changes
  public filteredMusics = computed(() => {
    const musics = this.myMusics();

    // still loading
    if (!musics) return undefined;

    // no search text → return all
    if (!this.searchText().trim()) return musics;

    // filter by title (case insensitive)
    return musics.filter(m =>
      m.name.toLowerCase().includes(this.searchText().toLowerCase())
    );
  });
}
