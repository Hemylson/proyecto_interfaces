// src/components/FormularioConEstadisticas.jsx
import { useState, useEffect } from 'react';
import {
  calcularMontoTotalFiesta,
  validarDatosFiesta,
  formatearMoneda,
  PRECIOS_INVITADOS,
  PRECIOS_HORAS
} from '../utils/fiestaCalculator';
import {
  obtenerEstadisticasGenerales
} from '../utils/estadisticasCalculator';

export default function FormularioConEstadisticas() {
  const [formData, setFormData] = useState({
    cedula: '',
    invitados: '',
    horas: ''
  });

  const [resultado, setResultado] = useState(null);
  const [fiestas, setFiestas] = useState([]);
  const [estadisticas, setEstadisticas] = useState(null);
  const [error, setError] = useState(null);

  // Actualizar estadísticas cada vez que cambie el array de fiestas
  useEffect(() => {
    const stats = obtenerEstadisticasGenerales(fiestas);
    setEstadisticas(stats);
  }, [fiestas]);

  // Manejar cambios en los inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setError(null);
  };

  // Calcular automáticamente cuando cambien invitados u horas
  useEffect(() => {
    const invitados = parseInt(formData.invitados);
    const horas = parseInt(formData.horas);

    const validacion = validarDatosFiesta(invitados, horas);

    if (validacion.valido) {
      try {
        const calculo = calcularMontoTotalFiesta(invitados, horas);
        setResultado({
          cedula: formData.cedula || 'N/A',
          ...calculo
        });
        setError(null);
      } catch (err) {
        setError(err.message);
        setResultado(null);
      }
    } else {
      setResultado(null);
    }
  }, [formData.invitados, formData.horas, formData.cedula]);

  // Guardar la fiesta
  const guardarFiesta = (e) => {
    e.preventDefault();
    
    if (resultado && formData.cedula) {
      const nuevaFiesta = {
        id: Date.now(),
        cedula: formData.cedula,
        invitados: resultado.invitados.cantidad,
        horas: resultado.horas.cantidad,
        total: resultado.total,
        fecha: new Date().toISOString()
      };

      setFiestas(prev => [...prev, nuevaFiesta]);

      setFormData({ cedula: '', invitados: '', horas: '' });
      setResultado(null);
      setError(null);

      alert('¡Fiesta guardada exitosamente!');
    } else {
      alert('Por favor completa todos los campos correctamente');
    }
  };

  // Eliminar una fiesta
  const eliminarFiesta = (id) => {
    setFiestas(prev => prev.filter(fiesta => fiesta.id !== id));
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Columna Izquierda: Formulario */}
        <div className="lg:col-span-1">
          <div className="bg-white shadow-lg rounded-lg p-8 sticky top-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
              Cotización de Fiesta
            </h2>
            
            <form onSubmit={guardarFiesta} className="space-y-5">
              {/* Campo Cédula */}
              <div>
                <label htmlFor="cedula" className="block text-sm font-semibold text-gray-700 mb-2">
                  Cédula del Cliente *
                </label>
                <input
                  type="text"
                  id="cedula"
                  name="cedula"
                  value={formData.cedula}
                  onChange={handleChange}
                  required
                  pattern="[0-9]+"
                  placeholder="Ej: 1234567890"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                />
              </div>

              {/* Campo Número de Invitados */}
              <div>
                <label htmlFor="invitados" className="block text-sm font-semibold text-gray-700 mb-2">
                  Número de Invitados *
                </label>
                <input
                  type="number"
                  id="invitados"
                  name="invitados"
                  value={formData.invitados}
                  onChange={handleChange}
                  required
                  min="1"
                  placeholder="Ej: 50"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                />
              </div>

              {/* Campo Horas */}
              <div>
                <label htmlFor="horas" className="block text-sm font-semibold text-gray-700 mb-2">
                  Número de Horas *
                </label>
                <input
                  type="number"
                  id="horas"
                  name="horas"
                  value={formData.horas}
                  onChange={handleChange}
                  required
                  min="1"
                  max="8"
                  placeholder="Ej: 4"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                />
              </div>

              {error && (
                <div className="bg-red-50 border-l-4 border-red-500 p-3 rounded">
                  <p className="text-sm text-red-700">{error}</p>
                </div>
              )}

              {resultado && (
                <div className="bg-gradient-to-r from-green-50 to-blue-50 border-l-4 border-green-500 p-3 rounded-lg">
                  <h3 className="text-sm font-bold text-gray-800 mb-2">Vista Previa</h3>
                  <div className="space-y-1 text-xs text-gray-700">
                    <p><span className="font-semibold">Subtotal Invitados:</span> {formatearMoneda(resultado.invitados.subtotal)}</p>
                    <p><span className="font-semibold">Subtotal Horas:</span> {formatearMoneda(resultado.horas.subtotal)}</p>
                    <div className="pt-2 mt-2 border-t">
                      <p className="text-lg font-bold text-green-600">
                        Total: {formatearMoneda(resultado.total)}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg transition"
              >
                Guardar Fiesta
              </button>
            </form>

            {/* Tablas de Referencia */}
            <div className="mt-6 space-y-3">
              <div className="bg-gray-50 rounded-lg p-3">
                <h4 className="text-xs font-bold text-gray-700 mb-2">Tabla de Invitados</h4>
                <div className="space-y-1 text-xs">
                  {PRECIOS_INVITADOS.map((r, i) => (
                    <div key={i} className="flex justify-between">
                      <span>{r.min}-{r.max === Infinity ? '+' : r.max}</span>
                      <span className="font-semibold">{formatearMoneda(r.precio)}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-gray-50 rounded-lg p-3">
                <h4 className="text-xs font-bold text-gray-700 mb-2">Tabla de Horas</h4>
                <div className="space-y-1 text-xs">
                  {PRECIOS_HORAS.map((r, i) => (
                    <div key={i} className="flex justify-between">
                      <span>{r.min}-{r.max}h</span>
                      <span className="font-semibold">{formatearMoneda(r.precio)}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Columna Derecha: Tabla y Estadísticas */}
        <div className="lg:col-span-2 space-y-6">
          {/* Estadísticas Acumuladas */}
          {estadisticas && fiestas.length > 0 && (
            <div className="bg-white shadow-lg rounded-lg p-6">
              <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                <svg className="h-6 w-6 mr-2 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
                Estadísticas del Mes
              </h3>

              {/* Métricas Principales */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-lg border-2 border-blue-200">
                  <p className="text-sm text-blue-600 font-semibold mb-1">Total Invitados</p>
                  <p className="text-3xl font-bold text-blue-700">{estadisticas.totalInvitados.toLocaleString()}</p>
                  <p className="text-xs text-blue-500 mt-1">Acumulado del mes</p>
                </div>

                <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-lg border-2 border-green-200">
                  <p className="text-sm text-green-600 font-semibold mb-1">Total Horas</p>
                  <p className="text-3xl font-bold text-green-700">{estadisticas.totalHoras}</p>
                  <p className="text-xs text-green-500 mt-1">Horas contratadas</p>
                </div>

                <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-lg border-2 border-purple-200">
                  <p className="text-sm text-purple-600 font-semibold mb-1">Total Fiestas</p>
                  <p className="text-3xl font-bold text-purple-700">{estadisticas.totalFiestas}</p>
                  <p className="text-xs text-purple-500 mt-1">Eventos registrados</p>
                </div>
              </div>

              {/* Fiestas por Rango de Horas */}
              <div className="border-t-2 pt-4">
                <h4 className="text-lg font-bold text-gray-700 mb-4">Distribución por Duración</h4>
                <div className="grid grid-cols-3 gap-4">
                  {/* Rango 1-3 horas */}
                  <div className="bg-orange-50 border-2 border-orange-300 rounded-lg p-4 text-center transform hover:scale-105 transition">
                    <p className="text-sm text-orange-600 font-semibold mb-2">{estadisticas.rangoHoras.corto.label}</p>
                    <p className="text-4xl font-bold text-orange-700 mb-1">
                      {estadisticas.rangoHoras.corto.cantidad}
                    </p>
                    <div className="w-full bg-orange-200 rounded-full h-2 mb-2">
                      <div 
                        className="bg-orange-600 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${estadisticas.rangoHoras.corto.porcentaje}%` }}
                      ></div>
                    </div>
                    <p className="text-xs text-orange-600 font-bold">
                      {estadisticas.rangoHoras.corto.porcentaje}% del total
                    </p>
                  </div>

                  {/* Rango 4-6 horas */}
                  <div className="bg-yellow-50 border-2 border-yellow-300 rounded-lg p-4 text-center transform hover:scale-105 transition">
                    <p className="text-sm text-yellow-600 font-semibold mb-2">{estadisticas.rangoHoras.medio.label}</p>
                    <p className="text-4xl font-bold text-yellow-700 mb-1">
                      {estadisticas.rangoHoras.medio.cantidad}
                    </p>
                    <div className="w-full bg-yellow-200 rounded-full h-2 mb-2">
                      <div 
                        className="bg-yellow-600 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${estadisticas.rangoHoras.medio.porcentaje}%` }}
                      ></div>
                    </div>
                    <p className="text-xs text-yellow-600 font-bold">
                      {estadisticas.rangoHoras.medio.porcentaje}% del total
                    </p>
                  </div>

                  {/* Rango más de 6 horas */}
                  <div className="bg-red-50 border-2 border-red-300 rounded-lg p-4 text-center transform hover:scale-105 transition">
                    <p className="text-sm text-red-600 font-semibold mb-2">{estadisticas.rangoHoras.largo.label}</p>
                    <p className="text-4xl font-bold text-red-700 mb-1">
                      {estadisticas.rangoHoras.largo.cantidad}
                    </p>
                    <div className="w-full bg-red-200 rounded-full h-2 mb-2">
                      <div 
                        className="bg-red-600 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${estadisticas.rangoHoras.largo.porcentaje}%` }}
                      ></div>
                    </div>
                    <p className="text-xs text-red-600 font-bold">
                      {estadisticas.rangoHoras.largo.porcentaje}% del total
                    </p>
                  </div>
                </div>
              </div>

              {/* Total General */}
              <div className="mt-6 bg-gradient-to-r from-blue-500 to-purple-600 text-white p-4 rounded-lg">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-sm opacity-90">Ingresos Totales del Mes</p>
                    <p className="text-3xl font-bold">{formatearMoneda(estadisticas.totalDinero)}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm opacity-90">Promedio por Fiesta</p>
                    <p className="text-2xl font-bold">{formatearMoneda(Math.round(estadisticas.promedioPorFiesta))}</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Tabla de Fiestas */}
          <div className="bg-white shadow-lg rounded-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Fiestas Registradas ({fiestas.length})
            </h2>

            {fiestas.length === 0 ? (
              <div className="text-center py-12">
                <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                </svg>
                <p className="mt-4 text-gray-500 text-lg">No hay fiestas registradas</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-100 border-b-2 border-gray-300">
                      <th className="px-4 py-3 text-left text-sm font-bold">Cédula</th>
                      <th className="px-4 py-3 text-center text-sm font-bold">Invitados</th>
                      <th className="px-4 py-3 text-center text-sm font-bold">Horas</th>
                      <th className="px-4 py-3 text-right text-sm font-bold">Monto Total</th>
                      <th className="px-4 py-3 text-center text-sm font-bold">Acción</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {fiestas.map((fiesta) => (
                      <tr key={fiesta.id} className="hover:bg-gray-50 transition">
                        <td className="px-4 py-3 text-sm">{fiesta.cedula}</td>
                        <td className="px-4 py-3 text-sm text-center font-semibold">{fiesta.invitados}</td>
                        <td className="px-4 py-3 text-sm text-center font-semibold">{fiesta.horas}h</td>
                        <td className="px-4 py-3 text-sm font-bold text-green-600 text-right">
                          {formatearMoneda(fiesta.total)}
                        </td>
                        <td className="px-4 py-3 text-center">
                          <button
                            onClick={() => eliminarFiesta(fiesta.id)}
                            className="text-red-600 hover:text-red-800 transition"
                            title="Eliminar"
                          >
                            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}