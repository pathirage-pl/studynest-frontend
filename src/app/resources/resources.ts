import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-resources',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './resources.html',
  styleUrls: ['./resources.css']
})
export class ResourcesComponent {
  resourceCategories = [
    {
      title: 'Official Syllabuses',
      icon: '📖',
      description: 'The latest NIE approved syllabuses for all O/L and A/L subjects.',
      items: ['Combined Mathematics', 'Physics', 'Biology', 'Chemistry']
    },
    {
      title: 'Government Textbooks',
      icon: '📚',
      description: 'Official school textbooks provided by the Educational Publications Department.',
      items: ['Mathematics (Grade 10-11)', 'Science', 'History', 'ICT']
    },
    {
      title: 'Expert Short Notes',
      icon: '📝',
      description: 'Quick revision notes and summary sheets prepared by top educators.',
      items: ['Organic Chemistry Summary', 'Physics Formula Sheet', 'Bio Diagrams']
    }
  ];
}