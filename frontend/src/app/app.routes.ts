import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { ServicesComponent } from './pages/services/services.component';
import { AboutComponent } from './pages/about/about.component';
import { IndustriesComponent } from './pages/industries/industries.component';
import { FaqComponent } from './pages/faq/faq.component';
import { ContactComponent } from './pages/contact/contact.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'PrimeCreds | Medical Billing & Provider Enrollment' },
  { path: 'services', component: ServicesComponent, title: 'PrimeCreds | Our Services' },
  { path: 'about-us', component: AboutComponent, title: 'PrimeCreds | About Us' },
  { path: 'industries-served', component: IndustriesComponent, title: 'PrimeCreds | Industries We Serve' },
  { path: 'faq', component: FaqComponent, title: 'PrimeCreds | Frequently Asked Questions' },
  { path: 'contact', component: ContactComponent, title: 'PrimeCreds | Contact & Consultation' },
  { path: '**', redirectTo: '' }
];
