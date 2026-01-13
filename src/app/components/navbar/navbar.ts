import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Meal } from '../../services/meal';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone:true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  searchText = '';
   constructor(private mealService: Meal) {}

  onSearch() {
    this.mealService.searchMeals(this.searchText)
  .subscribe((res: any) => {
    // Handle search results if needed
  });

  }

}
