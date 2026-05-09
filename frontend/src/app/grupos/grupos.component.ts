import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GruposService, Grupo } from '../services/grupos.service';

@Component({
  selector: 'app-grupos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './grupos.component.html',
  styleUrls: ['./grupos.component.css']
})
export class GruposComponent implements OnInit {

  grupos: Grupo[] = [];
  mostrarModal = false;
  editando = false;
  modelo: Partial<Grupo> = {};

  constructor(
    private service: GruposService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.cargar();
  }

  cargar() {
    this.service.getGrupos().subscribe(data => {
      this.grupos = data;
      this.cdr.detectChanges(); 
    });
  }

  nuevo() {
    this.editando = false;
    this.modelo = {};
    this.mostrarModal = true;
  }

  editar(g: Grupo) {
    this.editando = true;
    this.modelo = { ...g };
    this.mostrarModal = true;
  }

  guardar() {
    if (this.editando) {
      this.service.updateGrupo(this.modelo.id!, this.modelo).subscribe(() => {
        this.cargar();
        this.cerrarModal();
      });
    } else {
      this.service.createGrupo(this.modelo).subscribe(() => {
        this.cargar();
        this.cerrarModal();
      });
    }
  }

  eliminar(id: number) {
    if (confirm('¿Eliminar grupo?')) {
      this.service.deleteGrupo(id).subscribe(() => this.cargar());
    }
  }

  cerrarModal() {
    this.mostrarModal = false;
  }
}