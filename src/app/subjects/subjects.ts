import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-subjects',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './subjects.html',
  styleUrls: ['./subjects.css']
})
export class SubjectsComponent implements OnInit {
  selectedMedium: string = 'Sinhala'; 
  displayOL: any[] = [];
  displayAL: any[] = [];
  
  // Full O/L Subjects List
  olSubjects = [
    { name: 'Mathematics', hasMedium: true },
    { name: 'Science', hasMedium: true },
    { name: 'English', hasMedium: false },
    { name: 'Tamil', hasMedium: false },
    { name: 'Sinhala', hasMedium: false },
    { name: 'History', hasMedium: true },
    { name: 'Oriental music', hasMedium: true },
    { name: 'Geography', hasMedium: true },
    { name: 'ICT', hasMedium: true },
    { name: 'Civic education', hasMedium: true },
    { name: 'Home economics', hasMedium: true },
    { name: 'Indigenous dancing', hasMedium: true }
  ];

  // Full A/L Subjects List
  alSubjects = [
    { name: 'Physics', hasMedium: true },
    { name: 'Chemistry', hasMedium: true },
    { name: 'Biology', hasMedium: true },
    { name: 'Combined Maths', hasMedium: true },
    { name: 'Accounting', hasMedium: true },
    { name: 'Economics', hasMedium: true },
    { name: 'ICT', hasMedium: true },
    { name: 'Engineering technology', hasMedium: true },
    { name: 'SFT', hasMedium: true },
    { name: 'Geography', hasMedium: true },
    { name: 'History', hasMedium: true },
    { name: 'Political science', hasMedium: true },
    { name: 'Media studies', hasMedium: true },
    { name: 'Business studies', hasMedium: true }
  ];

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    // Subscribing to query parameters to handle Search and Footer filters
    this.route.queryParams.subscribe(params => {
      const grade = params['grade'];
      const search = params['search'] ? params['search'].toLowerCase() : '';

      // Logic to filter O/L subjects based on URL parameters
      this.displayOL = (grade === 'al') ? [] : 
        this.olSubjects.filter(s => s.name.toLowerCase().includes(search));

      // Logic to filter A/L subjects based on URL parameters
      this.displayAL = (grade === 'ol') ? [] : 
        this.alSubjects.filter(s => s.name.toLowerCase().includes(search));
    });
  }

  /**
   * Returns a specific emoji based on the subject name.
   * This method is called from the HTML template.
   */
  getEmoji(subjectName: string): string {
    const emojis: { [key: string]: string } = {
      'Mathematics': '📐', 
      'Combined Maths': '🔢', 
      'Science': '🧪', 
      'Physics': '⚡', 
      'Chemistry': '⚗️', 
      'Biology': '🧬', 
      'English': '🇬🇧', 
      'Tamil': '🇮🇳', 
      'Sinhala': '✍️', 
      'History': '📜', 
      'Oriental music': '🪕', 
      'Geography': '🌍', 
      'ICT': '💻', 
      'Civic education': '⚖️', 
      'Home economics': '🏠', 
      'Indigenous dancing': '💃', 
      'Accounting': '📊', 
      'Economics': '💹', 
      'Engineering technology': '⚙️', 
      'SFT': '🛠️', 
      'Political science': '🗳️', 
      'Media studies': '🎥', 
      'Business studies': '💼'
    };
    return emojis[subjectName] || '📚';
  }
}