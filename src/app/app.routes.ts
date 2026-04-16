import { Routes } from '@angular/router';
import { CinemaPriveComponent } from './cinema-prive/cinema-prive';
import { HomeComponent } from './home/home';
import { FounderComponent } from './founder/founder';
import { MurVideoComponent } from './mur-video/mur-video';
import { MurVideoTechComponent } from './mur-video/mur-video-tech';
import { ServiceSoonComponent } from './service-soon/service-soon';
import { SecuriteAvanceeComponent } from './securite-avancee/securite-avancee';
import { ConfortPlusComponent } from './confort-plus/confort-plus';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'fondateur', component: FounderComponent },
  {
    path: 'systeme-multiroom',
    component: ServiceSoonComponent,
    data: { serviceName: 'le système multiroom' }
  },
  {
    path: 'systemes-solaires',
    component: ServiceSoonComponent,
    data: { serviceName: 'les systèmes solaires' }
  },
  {
    path: 'systemes-hoteliers',
    component: ServiceSoonComponent,
    data: { serviceName: 'les systèmes hôteliers' }
  },
  { path: 'securite-avancee', component: SecuriteAvanceeComponent },
  { path: 'confort-plus', component: ConfortPlusComponent },
  { path: 'cinema-prive', component: CinemaPriveComponent },
  { path: 'mur-video/:tech', component: MurVideoTechComponent },
  { path: 'mur-video', component: MurVideoComponent }
];
