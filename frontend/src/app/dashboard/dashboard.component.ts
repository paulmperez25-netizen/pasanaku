import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UsuariosComponent } from '../usuarios/usuarios.component';
import { GruposComponent } from '../grupos/grupos.component';
import { RondasComponent } from '../rondas/rondas.component';
import { DeudoresComponent } from '../deudores/deudores.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, UsuariosComponent, GruposComponent, RondasComponent, DeudoresComponent],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent { }