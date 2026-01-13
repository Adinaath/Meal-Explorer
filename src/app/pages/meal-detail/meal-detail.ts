import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Meal } from '../../services/meal';
import { FavouriteService } from '../../services/favourite';

@Component({
  selector: 'app-meal-detail',
  standalone: true,
  imports: [],
  templateUrl: './meal-detail.html',
  styleUrls: ['./meal-detail.css'],
})
export class MealDetail implements OnInit {
  meal: any = null;
  loading: boolean = true;

  constructor(
    private route: ActivatedRoute,
    private mealService: Meal,
    private favService: FavouriteService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.params['id'];
    this.loadMeal(id);
  }

  loadMeal(id: string) {
    this.loading = true;
    this.mealService.getMealById(id).subscribe((res: any) => {
      this.meal = res.meals ? res.meals[0] : null;
      this.loading = false;
      this.cdr.detectChanges(); // force UI update
    });
  }

  addToFavourites(meal: any) {
    if (meal && !this.isFavourite()) {
      this.favService.addToFavourites(meal);
      alert(`${meal.strMeal} added to favourites!`);
    }
  }

  isFavourite(): boolean {
    return this.meal
      ? this.favService.getFavourites().some(m => m.idMeal === this.meal.idMeal)
      : false;
  }
}
