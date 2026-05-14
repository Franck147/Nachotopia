// Servicio de Supabase para la aplicación Nachotopia
// Encapsula el cliente de Supabase y expone métodos de autenticación,
// almacenamiento y consulta de base de datos

import { Injectable } from '@angular/core';
import { createClient, SupabaseClient, Session, User } from '@supabase/supabase-js';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class SupabaseServicio {
  /** Instancia privada del cliente de Supabase */
  private readonly cliente: SupabaseClient;

  constructor() {
    // Inicializa el cliente con las credenciales del entorno
    this.cliente = createClient(
      environment.supabase.url,
      environment.supabase.anonKey,
      {
        auth: {
          persistSession: true,    // Persiste la sesión entre recargas
          autoRefreshToken: true,  // Refresca el token automáticamente
        },
      }
    );
  }

  /** Expone el cliente completo de Supabase para uso directo si fuera necesario */
  get supabase(): SupabaseClient {
    return this.cliente;
  }

  /** Expone el módulo de autenticación de Supabase */
  get autenticacion() {
    return this.cliente.auth;
  }

  /** Expone el módulo de almacenamiento de archivos de Supabase */
  get almacenamiento() {
    return this.cliente.storage;
  }

  /** Acceso directo a una tabla de la base de datos por nombre */
  desde(tabla: string) {
    return this.cliente.from(tabla);
  }

  /** Obtiene la sesión activa actual, o null si no existe */
  async obtenerSesion(): Promise<Session | null> {
    const { data } = await this.cliente.auth.getSession();
    return data.session;
  }

  /** Obtiene el usuario autenticado actual, o null si no hay sesión */
  async obtenerUsuarioActual(): Promise<User | null> {
    const { data } = await this.cliente.auth.getUser();
    return data.user;
  }

  /** Cierra la sesión del usuario actual */
  async cerrarSesion(): Promise<void> {
    await this.cliente.auth.signOut();
  }
}
