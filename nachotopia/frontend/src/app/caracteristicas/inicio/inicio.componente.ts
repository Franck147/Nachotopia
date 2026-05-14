// Componente de la página de inicio de Nachotopia
// Orquesta todos los componentes de la landing page en el orden correcto:
// Hero → Propuesta de Valor → Prueba Social → Servicios → Adopción → Promoción → Precios → Preguntas

import { Component } from '@angular/core';
import { HeroComponent }            from './componentes/hero/hero.componente';
import { PropuestaValorComponent }  from './componentes/propuesta-valor/propuesta-valor.componente';
import { PruebaSocialComponent }    from './componentes/prueba-social/prueba-social.componente';
import { SeccionServiciosComponent } from '../servicios/componentes/seccion-servicios/seccion-servicios.componente';
import { AdopcionComponent }        from '../adopcion/componentes/adopcion.componente';
import { PromocionComponent }       from './componentes/promocion/promocion.componente';
import { TablaPreciosComponent }    from '../precios/componentes/tabla-precios/tabla-precios.componente';
import { PreguntasComponent }       from '../preguntas/componentes/preguntas.componente';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [
    HeroComponent,
    PropuestaValorComponent,
    PruebaSocialComponent,
    SeccionServiciosComponent,
    AdopcionComponent,
    PromocionComponent,
    TablaPreciosComponent,
    PreguntasComponent,
  ],
  templateUrl: './inicio.componente.html',
})
export class InicioComponent {}
