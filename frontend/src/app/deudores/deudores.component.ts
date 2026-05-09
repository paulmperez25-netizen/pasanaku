import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PagosService } from '../services/pagos.service';
import { RondasService, Ronda } from '../services/rondas.service';
import { GruposService, Grupo } from '../services/grupos.service';

@Component({
  selector: 'app-deudores',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './deudores.component.html',
  styleUrls: ['./deudores.component.css']
})
export class DeudoresComponent implements OnInit {

  grupos: Grupo[] = [];
  grupoSeleccionadoId: number = 0;
  rondas: Ronda[] = [];
  rondaSeleccionadaId: number = 0;
  deudores: any[] = [];

  constructor(
    private gruposService: GruposService,
    private rondasService: RondasService,
    private pagosService: PagosService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.cargarGrupos();
  }

  cargarGrupos() {
    this.gruposService.getGrupos().subscribe(data => {
      this.grupos = data;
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

  cargarDeudores() {
    if (this.rondaSeleccionadaId) {
      this.pagosService.getDeudoresPorRonda(this.rondaSeleccionadaId).subscribe(data => {
        this.deudores = data;
        this.cdr.detectChanges();
      });
    }
  }
}