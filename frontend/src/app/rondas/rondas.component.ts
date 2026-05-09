import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RondasService, Ronda } from '../services/rondas.service';
import { GruposService, Grupo } from '../services/grupos.service';
import { UsuariosService, Usuario } from '../services/usuarios.service';

@Component({
  selector: 'app-rondas',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './rondas.component.html',
  styleUrls: ['./rondas.component.css']
})
export class RondasComponent implements OnInit {

  grupos: Grupo[] = [];
  grupoSeleccionadoId = 0;
  rondas: Ronda[] = [];
  usuarios: Usuario[] = [];
  mostrarModal = false;
  rondaActual: any = {};

  constructor(
    private gruposService: GruposService,
    private rondasService: RondasService,
    private usuariosService: UsuariosService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.cargarGrupos();
    this.cargarUsuarios();
  }

  cargarGrupos() {
    this.gruposService.getGrupos().subscribe(data => {
      this.grupos = data;
      this.cdr.detectChanges();
    });
  }

  cargarUsuarios() {
    this.usuariosService.getUsuarios().subscribe(data => {
      this.usuarios = data;
      this.cdr.detectChanges();
    });
  }

  cargarRondas() {
    if (this.grupoSeleccionadoId) {
      this.rondasService.getRondasByGrupo(this.grupoSeleccionadoId).subscribe(data => {
        this.rondas = data;
        this.cdr.detectChanges();
      });
    }
  }

  generarRondas() {
    if (!this.grupoSeleccionadoId) {
      alert('Seleccione un grupo');
      return;
    }
    if (this.usuarios.length === 0) {
      alert('No hay usuarios registrados');
      return;
    }
    const miembrosIds = this.usuarios.map(u => u.id);
    this.rondasService.generarRondas(this.grupoSeleccionadoId, miembrosIds).subscribe(() => {
      this.cargarRondas();
      this.cdr.detectChanges();
    });
  }

  abrirModal(r: Ronda) {
    this.rondaActual = { ...r };
    this.mostrarModal = true;
  }

  asignarReceptor() {
    this.rondasService.asignarReceptor(this.rondaActual.id, this.rondaActual.usuarioRecibeId).subscribe(() => {
      this.cargarRondas();
      this.mostrarModal = false;
      this.cdr.detectChanges();
    });
  }

  realizarRonda(id: number) {
    this.rondasService.realizarRonda(id).subscribe(() => {
      this.cargarRondas();
      this.cdr.detectChanges();
    });
  }

  cerrarModal() {
    this.mostrarModal = false;
  }
}