import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UsuariosService, Usuario } from '../services/usuarios.service';

@Component({
  selector: 'app-usuarios',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './usuarios.component.html',
  styleUrls: ['./usuarios.component.css']
})
export class UsuariosComponent implements OnInit {
  usuarios: Usuario[] = [];
  mostrarModal = false;
  editando = false;
  modelo: Partial<Usuario> = {};

  constructor(
    private service: UsuariosService,
    private cd: ChangeDetectorRef   
  ) {}

  ngOnInit() {
    this.cargar();
  }

  cargar() {
    this.service.getUsuarios().subscribe(data => {
      this.usuarios = data;
      console.log('Usuarios cargados:', this.usuarios);
      this.cd.detectChanges();   
    });
  }

  nuevo() {
    this.editando = false;
    this.modelo = {};
    this.mostrarModal = true;
  }

  editar(u: Usuario) {
    this.editando = true;
    this.modelo = { ...u };
    this.mostrarModal = true;
  }

  guardar() {
    if (this.editando) {
      this.service.updateUsuario(this.modelo.id!, this.modelo).subscribe(() => {
        this.cargar();
        this.cerrarModal();
      });
    } else {
      this.service.createUsuario(this.modelo).subscribe(() => {
        this.cargar();
        this.cerrarModal();
      });
    }
  }

  eliminar(id: number) {
    if (confirm('¿Eliminar este participante?')) {
      this.service.deleteUsuario(id).subscribe(() => this.cargar());
    }
  }

  cerrarModal() {
    this.mostrarModal = false;
  }
}