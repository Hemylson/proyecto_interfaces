// src/utils/estadisticasCalculator.js

/**
 * Rangos de horas para categorización
 */
export const RANGOS_HORAS = {
  CORTO: { min: 1, max: 3, label: '1-3 horas' },
  MEDIO: { min: 4, max: 6, label: '4-6 horas' },
  LARGO: { min: 7, max: Infinity, label: 'Más de 6 horas' }
};

/**
 * Calcula el total acumulado de invitados
 * @param {Array} fiestas - Array de fiestas registradas
 * @returns {number} Total de invitados
 */
export function calcularTotalInvitados(fiestas) {
  return fiestas.reduce((total, fiesta) => total + fiesta.invitados, 0);
}

/**
 * Calcula el total acumulado de horas
 * @param {Array} fiestas - Array de fiestas registradas
 * @returns {number} Total de horas
 */
export function calcularTotalHoras(fiestas) {
  return fiestas.reduce((total, fiesta) => total + fiesta.horas, 0);
}

/**
 * Calcula el total acumulado de dinero
 * @param {Array} fiestas - Array de fiestas registradas
 * @returns {number} Total en dinero
 */
export function calcularTotalDinero(fiestas) {
  return fiestas.reduce((total, fiesta) => total + fiesta.total, 0);
}

/**
 * Calcula el promedio de dinero por fiesta
 * @param {Array} fiestas - Array de fiestas registradas
 * @returns {number} Promedio por fiesta
 */
export function calcularPromedioPorFiesta(fiestas) {
  if (fiestas.length === 0) return 0;
  return calcularTotalDinero(fiestas) / fiestas.length;
}

/**
 * Cuenta fiestas según un rango de horas específico
 * @param {Array} fiestas - Array de fiestas registradas
 * @param {number} minHoras - Horas mínimas del rango
 * @param {number} maxHoras - Horas máximas del rango
 * @returns {number} Cantidad de fiestas en ese rango
 */
export function contarFiestasPorRango(fiestas, minHoras, maxHoras) {
  return fiestas.filter(fiesta => 
    fiesta.horas >= minHoras && fiesta.horas <= maxHoras
  ).length;
}

/**
 * Obtiene las estadísticas de fiestas por todos los rangos de horas
 * @param {Array} fiestas - Array de fiestas registradas
 * @returns {Object} Objeto con estadísticas por rango
 */
export function obtenerEstadisticasPorRangos(fiestas) {
  const totalFiestas = fiestas.length;

  const corto = contarFiestasPorRango(fiestas, RANGOS_HORAS.CORTO.min, RANGOS_HORAS.CORTO.max);
  const medio = contarFiestasPorRango(fiestas, RANGOS_HORAS.MEDIO.min, RANGOS_HORAS.MEDIO.max);
  const largo = contarFiestasPorRango(fiestas, RANGOS_HORAS.LARGO.min, Infinity);

  return {
    corto: {
      cantidad: corto,
      porcentaje: totalFiestas > 0 ? Math.round((corto / totalFiestas) * 100) : 0,
      label: RANGOS_HORAS.CORTO.label
    },
    medio: {
      cantidad: medio,
      porcentaje: totalFiestas > 0 ? Math.round((medio / totalFiestas) * 100) : 0,
      label: RANGOS_HORAS.MEDIO.label
    },
    largo: {
      cantidad: largo,
      porcentaje: totalFiestas > 0 ? Math.round((largo / totalFiestas) * 100) : 0,
      label: RANGOS_HORAS.LARGO.label
    }
  };
}

/**
 * Obtiene todas las estadísticas generales del mes
 * @param {Array} fiestas - Array de fiestas registradas
 * @returns {Object} Objeto con todas las estadísticas
 */
export function obtenerEstadisticasGenerales(fiestas) {
  return {
    totalFiestas: fiestas.length,
    totalInvitados: calcularTotalInvitados(fiestas),
    totalHoras: calcularTotalHoras(fiestas),
    totalDinero: calcularTotalDinero(fiestas),
    promedioPorFiesta: calcularPromedioPorFiesta(fiestas),
    rangoHoras: obtenerEstadisticasPorRangos(fiestas)
  };
}

/**
 * Calcula estadísticas específicas de un rango de fechas
 * @param {Array} fiestas - Array de fiestas registradas
 * @param {Date} fechaInicio - Fecha de inicio del rango
 * @param {Date} fechaFin - Fecha de fin del rango
 * @returns {Object} Estadísticas del período
 */
export function obtenerEstadisticasPorPeriodo(fiestas, fechaInicio, fechaFin) {
  const fiestasFiltradas = fiestas.filter(fiesta => {
    const fechaFiesta = new Date(fiesta.fecha || fiesta.id);
    return fechaFiesta >= fechaInicio && fechaFiesta <= fechaFin;
  });

  return obtenerEstadisticasGenerales(fiestasFiltradas);
}

/**
 * Obtiene la fiesta con mayor número de invitados
 * @param {Array} fiestas - Array de fiestas registradas
 * @returns {Object|null} Fiesta con más invitados o null
 */
export function obtenerFiestaConMasInvitados(fiestas) {
  if (fiestas.length === 0) return null;
  return fiestas.reduce((max, fiesta) => 
    fiesta.invitados > max.invitados ? fiesta : max
  );
}

/**
 * Obtiene la fiesta con mayor duración
 * @param {Array} fiestas - Array de fiestas registradas
 * @returns {Object|null} Fiesta con más horas o null
 */
export function obtenerFiestaMasLarga(fiestas) {
  if (fiestas.length === 0) return null;
  return fiestas.reduce((max, fiesta) => 
    fiesta.horas > max.horas ? fiesta : max
  );
}

/**
 * Obtiene la fiesta con mayor monto
 * @param {Array} fiestas - Array de fiestas registradas
 * @returns {Object|null} Fiesta con mayor monto o null
 */
export function obtenerFiestaMasCostosa(fiestas) {
  if (fiestas.length === 0) return null;
  return fiestas.reduce((max, fiesta) => 
    fiesta.total > max.total ? fiesta : max
  );
}