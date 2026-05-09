import { Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import { UsuariosComponent } from './usuarios/usuarios.component';
import { GruposComponent } from './grupos/grupos.component';
import { RondasComponent } from './rondas/rondas.component';
import { DeudoresComponent } from './deudores/deudores.component';

export const routes: Routes = [
  { path: '', component: DashboardComponent },
  { path: 'usuarios', component: UsuariosComponent },
  { path: 'grupos', component: GruposComponent },
  { path: 'rondas', component: RondasComponent },
  { path: 'deudores', component: DeudoresComponent }
];