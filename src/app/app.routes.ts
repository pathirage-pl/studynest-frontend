import { Routes } from '@angular/router';
import { HomeComponent } from './home/home'; 
import { LoginComponent } from './login/login';
import { SignupComponent } from './signup/signup';
import { TeachersComponent } from './teachers/teachers';
import { ResourcesComponent } from './resources/resources';
import { PastPapersComponent } from './past-papers/past-papers';
import { SubjectsComponent } from './subjects/subjects'; 
import { AboutComponent } from './about/about'; 

export const routes: Routes = [
  { path: '', component: HomeComponent }, 
  { path: 'login', component: LoginComponent },
  { path: 'signup', component: SignupComponent },
  { path: 'teachers', component: TeachersComponent },
  { path: 'resources', component: ResourcesComponent },
  { path: 'past-papers', component: PastPapersComponent },
  { path: 'subjects', component: SubjectsComponent },
  { path: 'subjects/:grade', component: SubjectsComponent },
  { path: 'about', component: AboutComponent },
  { path: '**', redirectTo: '' }
];