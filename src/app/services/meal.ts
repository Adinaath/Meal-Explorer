import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class Meal {

  constructor(private http: HttpClient) {}

  searchMeals(query: string) {
    return this.http.get(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
    );
  }

  getMealById(id: string) {
  return this.http.get(
    `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
  );
}


  getLatestMeals() {
    return this.http.get(
      'https://www.themealdb.com/api/json/v1/1/search.php?s='
    );
  }

  getCategories() {
  return this.http.get('https://www.themealdb.com/api/json/v1/1/categories.php');
}

  getMealsByCategory(category: string) {
  return this.http.get(
    `https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`
  );
}

}
