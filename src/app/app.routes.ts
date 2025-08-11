import { Routes } from '@angular/router';
import { CadastroComponent } from './cadastro.component/cadastro.component';
import { ConsultaComponent } from './consulta.component/consulta.component';
import { App } from './app.component';

export const routes: Routes = [
  { path: 'cadastro', component: CadastroComponent },
  { path: 'consulta', component: ConsultaComponent },
  { path: '', redirectTo: '/cadastro', pathMatch: 'full' },
  { path: '**', redirectTo: '/cadastro' },
];
