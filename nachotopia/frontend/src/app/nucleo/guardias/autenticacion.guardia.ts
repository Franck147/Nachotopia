// Guardia de autenticación para la aplicación Nachotopia
// Verifica que exista una sesión activa en Supabase antes de permitir
// el acceso a rutas protegidas. Si no hay sesión, redirige a la página de inicio.

import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { SupabaseServicio } from '../servicios/supabase.servicio';

/** Función de guardia que protege rutas que requieren autenticación */
export const autorizacionGuardia: CanActivateFn = async () => {
  // Inyectamos el servicio de Supabase y el enrutador de Angular
  const supabase = inject(SupabaseServicio);
  const enrutador = inject(Router);

  // Verificamos si existe una sesión activa
  const sesion = await supabase.obtenerSesion();

  // Si hay sesión, permitimos el acceso
  if (sesion) return true;

  // Si no hay sesión, redirigimos a la raíz de la aplicación
  return enrutador.createUrlTree(['/']);
};
