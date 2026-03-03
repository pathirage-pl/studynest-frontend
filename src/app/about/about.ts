import { Component } from '@angular/core'; 
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.html',
  styleUrls: ['./about.css']
})
export class AboutComponent {
  stats = [
    { label: 'Resources', value: '1000+' },
    { label: 'Active Students', value: '50k+' },
    { label: 'Expert Teachers', value: '100+' }
  ];
}