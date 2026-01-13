import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FavouriteService } from '../../services/favourite';
@Component({
  selector: 'app-favourites',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './favourites.html',
  styleUrls: ['./favourites.css']
})
export class Favourites implements OnInit {
  favourites: any[] = [];

  constructor(private favService: FavouriteService) {}

  ngOnInit(): void {
    this.favourites = this.favService.getFavourites();

    // subscribe to updates
    this.favService.favourites$.subscribe(favs => {
      this.favourites = favs;
    });
  }

  removeFavourite(id: string) {
    this.favService.removeFromFavourites(id);
  }
}
