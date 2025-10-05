// src/utils/fiestaCalculator.js

/**
 * Tablas de precios para el cálculo de fiestas
 */
export const PRECIOS_INVITADOS = [
  { min: 1, max: 50, precio: 25000 },
  { min: 51, max: 100, precio: 22000 },
  { min: 101, max: 150, precio: 20000 },
  { min: 151, max: 200, precio: 18000 },
  { min: 201, max: Infinity, precio: 15000 }
];

export const PRECIOS_HORAS = [
  { min: 1, max: 2, precio: 50000 },
  { min: 3, max: 4, precio: 45000 },
  { min: 5, max: 6, precio: 40000 },
  { min: 7, max: 8, precio: 35000 }
];

/**
 * Obtiene el precio unitario por invitado según el rango
 * @param {number} numInvitados - Número de invitados
 * @returns {number} Precio por invitado
 */
export function obtenerPrecioPorInvitado(numInvitados) {
  if (!numInvitados || numInvitados < 1) {
    throw new Error('El número de invitados debe ser mayor a 0');
  }

  const rango = PRECIOS_INVITADOS.find(
    r => numInvitados >= r.min && numInvitados <= r.max
  );

  return rango ? rango.precio : PRECIOS_INVITADOS[PRECIOS_INVITADOS.length - 1].precio;
}

/**
 * Obtiene el precio unitario por hora según el rango
 * @param {number} numHoras - Número de horas
 * @returns {number} Precio por hora
 */
export function obtenerPrecioPorHora(numHoras) {
  if (!numHoras || numHoras < 1) {
    throw new Error('El número de horas debe ser mayor a 0');
  }

  if (numHoras > 8) {
    throw new Error('El número máximo de horas es 8');
  }

  const rango = PRECIOS_HORAS.find(
    r => numHoras >= r.min && numHoras <= r.max
  );

  return rango ? rango.precio : PRECIOS_HORAS[PRECIOS_HORAS.length - 1].precio;
}

/**
 * Calcula el costo total por invitados
 * @param {number} numInvitados - Número de invitados
 * @returns {Object} Objeto con precio unitario y total
 */
export function calcularCostoPorInvitados(numInvitados) {
  const precioUnitario = obtenerPrecioPorInvitado(numInvitados);
  const total = precioUnitario * numInvitados;

  return {
    precioUnitario,
    cantidad: numInvitados,
    total
  };
}

/**
 * Calcula la cuota adicional por horas
 * @param {number} numHoras - Número de horas
 * @returns {Object} Objeto con precio unitario y total
 */
export function calcularCuotaPorHoras(numHoras) {
  const precioUnitario = obtenerPrecioPorHora(numHoras);
  const total = precioUnitario * numHoras;

  return {
    precioUnitario,
    cantidad: numHoras,
    total
  };
}

/**
 * Calcula el monto total de la fiesta
 * @param {number} numInvitados - Número de invitados
 * @param {number} numHoras - Número de horas
 * @returns {Object} Objeto con todos los detalles del cálculo
 */
export function calcularMontoTotalFiesta(numInvitados, numHoras) {
  // Validaciones
  if (!numInvitados || numInvitados < 1) {
    throw new Error('El número de invitados debe ser mayor a 0');
  }

  if (!numHoras || numHoras < 1 || numHoras > 8) {
    throw new Error('El número de horas debe estar entre 1 y 8');
  }

  // Calcular costos por invitados
  const costoInvitados = calcularCostoPorInvitados(numInvitados);

  // Calcular costos por horas
  const costoHoras = calcularCuotaPorHoras(numHoras);

  // Calcular total
  const total = costoInvitados.total + costoHoras.total;

  return {
    invitados: {
      cantidad: numInvitados,
      precioUnitario: costoInvitados.precioUnitario,
      subtotal: costoInvitados.total
    },
    horas: {
      cantidad: numHoras,
      precioUnitario: costoHoras.precioUnitario,
      subtotal: costoHoras.total
    },
    total
  };
}

/**
 * Formatea un número como moneda colombiana
 * @param {number} monto - Monto a formatear
 * @returns {string} Monto formateado
 */
export function formatearMoneda(monto) {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(monto);
}

/**
 * Valida si los datos de entrada son válidos
 * @param {number} numInvitados - Número de invitados
 * @param {number} numHoras - Número de horas
 * @returns {Object} Objeto con el resultado de la validación
 */
export function validarDatosFiesta(numInvitados, numHoras) {
  const errores = [];

  if (!numInvitados || numInvitados < 1) {
    errores.push('El número de invitados debe ser mayor a 0');
  }

  if (!numHoras || numHoras < 1) {
    errores.push('El número de horas debe ser mayor a 0');
  }

  if (numHoras > 8) {
    errores.push('El número máximo de horas es 8');
  }

  return {
    valido: errores.length === 0,
    errores
  };
}