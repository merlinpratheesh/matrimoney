import { Routes } from '@angular/router';
import { Form } from './pages/form/form';
import { List } from './pages/list/list';


export const routes: Routes = [
  { path: '', component: Form },
  { path: 'list', component: List },
  { path: '**', redirectTo: '' }
];
