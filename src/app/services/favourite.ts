// favourite.service.ts
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class FavouriteService {
  private favourites: any[] = [];
  private favouritesSubject = new BehaviorSubject<any[]>([]);

  favourites$ = this.favouritesSubject.asObservable();

  addToFavourites(meal: any) {
    // prevent duplicates
    if (!this.favourites.find(m => m.idMeal === meal.idMeal)) {
      this.favourites.push(meal);
      this.favouritesSubject.next(this.favourites);
      this.saveToLocalStorage();
    }
  }

  getFavourites(): any[] {
    return this.favourites;
  }

  removeFromFavourites(mealId: string) {
    this.favourites = this.favourites.filter(m => m.idMeal !== mealId);
    this.favouritesSubject.next(this.favourites);
    this.saveToLocalStorage();
  }

  // optional: persist favourites
  saveToLocalStorage() {
    localStorage.setItem('favourites', JSON.stringify(this.favourites));
  }

  loadFromLocalStorage() {
    const stored = localStorage.getItem('favourites');
    if (stored) {
      this.favourites = JSON.parse(stored);
      this.favouritesSubject.next(this.favourites);
    }
  }
}
  