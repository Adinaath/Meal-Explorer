import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Meal } from '../../services/meal';

@Component({
  selector: 'app-meal-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './meal-list.html',
  styleUrls: ['./meal-list.css'],
})
export class MealList implements OnInit {

  meals: any[] = [];
  searchText = '';
  loading = true;

  constructor(
  private mealService: Meal,
  private cdr: ChangeDetectorRef,
  private route: ActivatedRoute
) {}


  ngOnInit(): void {
  // reload meals every time route or query params change
  this.route.queryParams.subscribe(params => {
    const category = params['category'] || '';
    if (category) {
      this.loadMealsByCategory(category);
    } else {
      this.loadMeals();
    }
  });
}

  loadMeals(): void {
    this.loading = true;

    const request$ = !this.searchText.trim()
      ? this.mealService.getLatestMeals()
      : this.mealService.searchMeals(this.searchText);

    request$.subscribe((res: any) => {
      this.meals = res.meals || [];
      this.loading = false;

      // Trigger change detection to render cards immediately
      this.cdr.detectChanges();
    });
  }

  onSearchChange(): void {
    this.loadMeals();
  }

  loadMealsByCategory(category: string) {
  this.loading = true;
  this.mealService.getMealsByCategory(category).subscribe((res: any) => {
    this.meals = res.meals || [];
    this.loading = false;
    this.cdr.detectChanges();
  });
}
}
