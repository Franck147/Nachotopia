// Servicio de reservas — maneja toda la lógica de negocio con Supabase:
//   1. Carga el catálogo de servicios disponibles
//   2. Crea/reutiliza el cliente por email
//   3. Registra la mascota
//   4. Crea la reserva y devuelve el ID de confirmación

import { Injectable, inject, signal } from '@angular/core';
import { SupabaseServicio } from '../../nucleo/servicios/supabase.servicio';
import { NuevaReserva, ServicioDisponible } from '../../compartido/modelos/interfaces';

@Injectable({ providedIn: 'root' })
export class ReservaServicio {
  private readonly supabase = inject(SupabaseServicio);

  /** Lista de servicios activos cargados desde Supabase */
  readonly serviciosDisponibles = signal<ServicioDisponible[]>([]);

  /** Carga el catálogo de servicios desde la tabla `servicios` */
  async cargarServicios(): Promise<void> {
    const { data, error } = await this.supabase
      .desde('servicios')
      .select('id, nombre, precio, duracion_minutos')
      .eq('activo', true)
      .order('nombre');

    if (error) throw new Error('No se pudo cargar el catálogo de servicios.');
    this.serviciosDisponibles.set(data ?? []);
  }

  /**
   * Obtiene los horarios ya ocupados para una fecha dada.
   * Devuelve un Set de strings 'HH:MM' para comparación rápida.
   */
  async horariosOcupados(fecha: string): Promise<Set<string>> {
    const { data } = await this.supabase
      .desde('reservas')
      .select('hora')
      .eq('fecha', fecha)
      .in('estado', ['pendiente', 'confirmada']);

    const ocupados = new Set<string>();
    (data ?? []).forEach((r: { hora: string }) => ocupados.add(r.hora.slice(0, 5)));
    return ocupados;
  }

  /**
   * Flujo completo de creación de reserva:
   * cliente → mascota → reserva
   * Devuelve el ID de la reserva creada.
   */
  async crearReserva(datos: NuevaReserva): Promise<string> {
    // ── 1. Crear o reutilizar cliente por email ──────────────
    const { data: clienteExistente } = await this.supabase
      .desde('clientes')
      .select('id')
      .eq('email', datos.emailCliente)
      .maybeSingle();

    let clienteId: string;

    if (clienteExistente) {
      clienteId = clienteExistente.id;
    } else {
      const { data: nuevoCliente, error } = await this.supabase
        .desde('clientes')
        .insert({
          nombre:   datos.nombreCliente,
          email:    datos.emailCliente,
          telefono: datos.telefonoCliente,
        })
        .select('id')
        .single();

      if (error) throw new Error('No se pudo registrar el cliente.');
      clienteId = nuevoCliente.id;
    }

    // ── 2. Registrar la mascota ──────────────────────────────
    const { data: mascota, error: errMascota } = await this.supabase
      .desde('mascotas')
      .insert({
        cliente_id: clienteId,
        nombre:     datos.nombreMascota,
        tipo:       datos.tipoMascota,
        raza:       datos.razaMascota ?? null,
      })
      .select('id')
      .single();

    if (errMascota) throw new Error('No se pudo registrar la mascota.');

    // ── 3. Crear la reserva ──────────────────────────────────
    const { data: reserva, error: errReserva } = await this.supabase
      .desde('reservas')
      .insert({
        cliente_id:    clienteId,
        mascota_id:    mascota.id,
        servicio_id:   datos.servicioId,
        fecha:         datos.fecha,
        hora:          datos.hora,
        notas:         datos.notas ?? null,
      })
      .select('id')
      .single();

    if (errReserva) {
      const esConflicto = errReserva.code === '23505';
      throw new Error(
        esConflicto
          ? 'Ese horario ya está reservado. Por favor elige otro.'
          : 'No se pudo crear la reserva. Inténtalo de nuevo.'
      );
    }

    return reserva.id;
  }
}
