// Componente contenedor principal (shell) de la aplicación Nachotopia
// Orquesta la barra de navegación, el router-outlet, el pie de página
// y el modal global de reservas

import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BarraNavComponent }     from '../barra-nav/barra-nav.componente';
import { PiePaginaComponent }    from '../pie-pagina/pie-pagina.componente';
import { ModalReservaComponent } from '../../caracteristicas/reservas/componentes/modal-reserva/modal-reserva.componente';

@Component({
  selector: 'app-contenedor',
  standalone: true,
  imports: [RouterOutlet, BarraNavComponent, PiePaginaComponent, ModalReservaComponent],
  templateUrl: './contenedor.componente.html',
})
export class ContenedorComponent {}
