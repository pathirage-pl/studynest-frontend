import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-teachers',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './teachers.html',
  styleUrls: ['./teachers.css']
})
export class TeachersComponent {
  teachers = [
    { 
      name: 'Mr. Luqman Shakeem', 
      subject: 'Commerce', 
      email: 'luqman@studynest.lk', 
      qualification: 'B.Com(sp) in Accounting', 
      image: 'luqman.png' 
    },
    { 
      name: 'Mr. Hasith Perera', 
      subject: 'ICT', 
      email: 'hasith@studynest.lk', 
      qualification: 'BSc Information Technology (UOC)', 
      image: 'hasith.png' 
    },
    { 
      name: 'Mr. Achira Alwis', 
      subject: 'Combined Maths', 
      email: 'achira@study.lk', 
      qualification: 'BSc.sp(Maths) UOC', 
      image: 'achira.png' 
    },
    { 
      name: 'Mr. Pamindu Jayashan', 
      subject: 'Biology', 
      email: 'pamindu@studynest.lk', 
      qualification: "BSc Hon's (Microbiology) Sp.(Kelaniya)", 
      image: 'pamindu.png' 
    },
    { 
      name: 'Miss. Adithya Wikkramaarachchi', 
      subject: 'SFT', 
      email: 'adithya@studynest.lk', 
      qualification: 'BBST (Hons) Sabaragamuwa University (UG)', 
      image: 'adithya.png' 
    },
    { 
      name: 'Mr. Thilaksha Sankalpa', 
      subject: 'Engineering Technology', 
      email: 'sankalpa@studynest.lk', 
      qualification: 'B.Engineering Technology(Hons) Mechatronic- USJP', 
      image: 'sankalpa.png' 
    }
  ];
}