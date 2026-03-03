import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-past-papers',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './past-papers.html',
  styleUrls: ['./past-papers.css']
})
export class PastPapersComponent {
  // Filter Options
  selectedExam = 'AL';
  selectedType = 'Past Papers';
  selectedSubject = 'All';
  selectedYear = '2023';

  exams = [
    { code: 'AL', name: 'Advanced Level (A/L)' },
    { code: 'OL', name: 'Ordinary Level (O/L)' }
  ];

  types = ['Past Papers', 'Marking Schemes', 'Model Papers', 'Term Test', 'Unit Test'];
  years = ['2023', '2022', '2021', '2020', '2019'];
  subjects = ['Combined Maths', 'Physics', 'Chemistry', 'Biology', 'ICT', 'Commerce', 'History'];

  
  results = [
    { title: 'Combined Maths I', year: '2023', type: 'Past Papers', subject: 'Combined Maths', medium: 'Sinhala' },
    { title: 'Physics Marking Scheme', year: '2022', type: 'Marking Schemes', subject: 'Physics', medium: 'English' },
    { title: 'Chemistry Model Paper', year: '2024', type: 'Model Papers', subject: 'Chemistry', medium: 'Sinhala' }
  ];
}