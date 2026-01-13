import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Meal } from '../../services/meal';
import { Router } from '@angular/router';
import { ChangeDetectorRef } from '@angular/core';


@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './categories.html',
  styleUrls: ['./categories.css'],
})
export class Categories implements OnInit {
  categories: any[] = [];
  loading: boolean = false;

  constructor(private mealService: Meal, private router: Router, private cdr: ChangeDetectorRef) {}


  ngOnInit(): void {
    this.loadCategories();
  }

  loadCategories(): void {
  this.loading = true;
  this.mealService.getCategories().subscribe((res: any) => {
    this.categories = res.categories || [];
    this.loading = false;
    this.cdr.detectChanges(); // <- ensures UI updates
  });
}


  goToCategory(category: string) {
    this.router.navigate(['/meals'], { queryParams: { category } });
  }
}