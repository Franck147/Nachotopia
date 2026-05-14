// Modal de reserva de citas — wizard de 3 pasos.
// Se abre/cierra globalmente via EstadoModalServicio.
// Utiliza Reactive Forms para validación y ReservaServicio para persistir en Supabase.

import { Component, inject, signal, computed, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators, AbstractControl } from '@angular/forms';
import { NgClass, TitleCasePipe } from '@angular/common';
import { EstadoModalServicio } from '../../estado-modal.servicio';
import { ReservaServicio }     from '../../reserva.servicio';

@Component({
  selector: 'app-modal-reserva',
  standalone: true,
  imports: [ReactiveFormsModule, NgClass, TitleCasePipe],
  templateUrl: './modal-reserva.componente.html',
})
export class ModalReservaComponent implements OnInit {
  private readonly fb      = inject(FormBuilder);
  readonly modal           = inject(EstadoModalServicio);
  readonly reservaSvc      = inject(ReservaServicio);

  /** Paso actual del wizard: 1 | 2 | 3 | 4 (éxito) */
  paso = signal<1 | 2 | 3 | 4>(1);

  /** Estado de carga mientras se envía al servidor */
  enviando = signal(false);

  /** Mensaje de error del servidor */
  errorServidor = signal('');

  /** ID de reserva creada (para mostrar en confirmación) */
  idReserva = signal('');

  /** Horarios ocupados para la fecha seleccionada */
  horariosOcupados = signal<Set<string>>(new Set());

  /** Todos los slots de 08:00 a 18:00 cada 30 min */
  readonly todosLosSlots = this.generarSlots();

  /** Slots filtrados según horarios ya ocupados */
  slotsDisponibles = computed(() => {
    const ocupados = this.horariosOcupados();
    return this.todosLosSlots.filter(h => !ocupados.has(h));
  });

  /** Fecha mínima = hoy */
  readonly fechaMinima = new Date().toISOString().split('T')[0];

  // ── Formulario paso 1: datos personales ─────────────────────
  formDatos = this.fb.group({
    nombreCliente:   ['', [Validators.required, Validators.minLength(2)]],
    emailCliente:    ['', [Validators.required, Validators.email]],
    telefonoCliente: ['', [Validators.required, Validators.pattern(/^\+?[\d\s\-]{7,15}$/)]],
  });

  // ── Formulario paso 2: datos de la mascota ───────────────────
  formMascota = this.fb.group({
    nombreMascota: ['', Validators.required],
    tipoMascota:   ['', Validators.required],
    razaMascota:   [''],
  });

  // ── Formulario paso 3: la cita ───────────────────────────────
  formCita = this.fb.group({
    servicioId: ['', Validators.required],
    fecha:      ['', Validators.required],
    hora:       ['', Validators.required],
    notas:      [''],
  });

  readonly tiposMascota = ['perro', 'gato', 'conejo', 'cobaya', 'ave', 'otro'];

  async ngOnInit(): Promise<void> {
    // Carga catálogo de servicios desde Supabase al inicializar
    try {
      await this.reservaSvc.cargarServicios();
    } catch {
      // Si Supabase no está configurado, el dropdown quedará vacío
      // sin romper la UI
    }
  }

  cerrar(): void {
    this.modal.cerrar();
    this.reiniciar();
  }

  reiniciar(): void {
    this.paso.set(1);
    this.enviando.set(false);
    this.errorServidor.set('');
    this.idReserva.set('');
    this.formDatos.reset();
    this.formMascota.reset();
    this.formCita.reset();
  }

  // ── Navegación entre pasos ───────────────────────────────────

  avanzar(): void {
    if (this.paso() === 1 && this.formDatos.invalid)   { this.formDatos.markAllAsTouched();   return; }
    if (this.paso() === 2 && this.formMascota.invalid) { this.formMascota.markAllAsTouched(); return; }
    this.paso.update(p => (p < 3 ? (p + 1) as 1|2|3|4 : p));
  }

  retroceder(): void {
    this.paso.update(p => (p > 1 ? (p - 1) as 1|2|3|4 : p));
  }

  // ── Actualiza horarios ocupados al cambiar fecha ─────────────

  async alCambiarFecha(fecha: string): Promise<void> {
    if (!fecha) return;
    try {
      const ocupados = await this.reservaSvc.horariosOcupados(fecha);
      this.horariosOcupados.set(ocupados);
      this.formCita.patchValue({ hora: '' }); // resetea hora seleccionada
    } catch { /* sin conexión, sigue mostrando todos los slots */ }
  }

  // ── Envío final ──────────────────────────────────────────────

  async enviar(): Promise<void> {
    if (this.formCita.invalid) { this.formCita.markAllAsTouched(); return; }

    this.enviando.set(true);
    this.errorServidor.set('');

    try {
      const id = await this.reservaSvc.crearReserva({
        ...this.formDatos.value  as any,
        ...this.formMascota.value as any,
        ...this.formCita.value   as any,
      });
      this.idReserva.set(id);
      this.paso.set(4); // pantalla de éxito
    } catch (e: any) {
      this.errorServidor.set(e.message ?? 'Error inesperado. Inténtalo de nuevo.');
    } finally {
      this.enviando.set(false);
    }
  }

  // ── Helpers ──────────────────────────────────────────────────

  campo(form: 'datos' | 'mascota' | 'cita', nombre: string): AbstractControl {
    switch (form) {
      case 'datos':   return this.formDatos.get(nombre)   as AbstractControl;
      case 'mascota': return this.formMascota.get(nombre) as AbstractControl;
      default:        return this.formCita.get(nombre)    as AbstractControl;
    }
  }

  invalido(form: 'datos' | 'mascota' | 'cita', nombre: string): boolean {
    const c = this.campo(form, nombre);
    return c.invalid && c.touched;
  }

  private generarSlots(): string[] {
    const slots: string[] = [];
    for (let h = 8; h <= 18; h++) {
      slots.push(`${String(h).padStart(2,'0')}:00`);
      if (h < 18) slots.push(`${String(h).padStart(2,'0')}:30`);
    }
    return slots;
  }
}
