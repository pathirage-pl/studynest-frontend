import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink], 
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class HomeComponent implements OnInit {
  // Statistics variables
  studyNotes = 0; 
  subjects = 0; 
  students = 0; 
  successRate = 0;

  constructor(private router: Router) {}

  ngOnInit() { 
    this.animateStats(); 
  }

  // Navigate to subjects with filtering
  navigateToSubject(grade: string, subject: string) {
    this.router.navigate(['/subjects'], { 
      queryParams: { grade: grade, search: subject } 
    });
  }

  // Global search function
  searchSubject(query: string) {
    if (query.trim()) {
      this.router.navigate(['/subjects'], { 
        queryParams: { search: query } 
      });
    }
  }

  // Stats animation trigger
  animateStats() {
    this.counter('studyNotes', 750, 2000);
    this.counter('subjects', 25, 2000);
    this.counter('students', 15, 2000);
    this.counter('successRate', 98, 2000);
  }

  counter(prop: string, target: number, duration: number) {
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        (this as any)[prop] = target;
        clearInterval(timer);
      } else { 
        (this as any)[prop] = Math.floor(start); 
      }
    }, 16);
  }
}