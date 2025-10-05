// src/components/FormularioFiestaConUtils.jsx
import { useState, useEffect } from 'react';
import {
  calcularMontoTotalFiesta,
  validarDatosFiesta,
  formatearMoneda,
  PRECIOS_INVITADOS,
  PRECIOS_HORAS
} from '../utils/fiestaCalculator';

export default function FormularioFiestaConUtils() {
  const [formData, setFormData] = useState({
    cedula: '',
    invitados: '',
    horas: ''
  });

  const [resultado, setResultado] = useState(null);
  const [fiestas, setFiestas] = useState([]);
  const [error, setError] = useState(null);

  // Manejar cambios en los inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setError(null); // Limpiar errores al cambiar
  };

  // Calcular automáticamente cuando cambien invitados u horas
  useEffect(() => {
    const invitados = parseInt(formData.invitados);
    const horas = parseInt(formData.horas);

    // Validar datos
    const validacion = validarDatosFiesta(invitados, horas);

    if (validacion.valido) {
      try {
        // Usar la función de cálculo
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

  // Guardar la fiesta en el arreglo
  const guardarFiesta = (e) => {
    e.preventDefault();
    
    if (resultado && formData.cedula) {
      const nuevaFiesta = {
        id: Date.now(),
        cedula: formData.cedula,
        invitados: resultado.invitados.cantidad,
        horas: resultado.horas.cantidad,
        total: resultado.total
      };

      setFiestas(prev => [...prev, nuevaFiesta]);

      // Limpiar el formulario
      setFormData({
        cedula: '',
        invitados: '',
        horas: ''
      });
      setResultado(null);
      setError(null);

      alert('¡Fiesta guardada exitosamente!');
    } else {
      alert('Por favor completa todos los campos correctamente');
    }
  };

  // Eliminar una fiesta del arreglo
  const eliminarFiesta = (id) => {
    setFiestas(prev => prev.filter(fiesta => fiesta.id !== id));
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Columna Izquierda: Formulario */}
        <div>
          <div className="bg-white shadow-lg rounded-lg p-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
              Cotización de Fiesta
            </h2>
            
            <form onSubmit={guardarFiesta} className="space-y-6">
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
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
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
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                />
              </div>

              {/* Campo Horas */}
              <div>
                <label htmlFor="horas" className="block text-sm font-semibold text-gray-700 mb-2">
                  Número de Horas (máximo 8) *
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
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                />
              </div>

              {/* Mensajes de Error */}
              {error && (
                <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded">
                  <p className="text-sm text-red-700">{error}</p>
                </div>
              )}

              {/* Área de Resultados */}
              {resultado && (
                <div className="animate-fade-in">
                  <div className="bg-gradient-to-r from-green-50 to-blue-50 border-l-4 border-green-500 p-4 rounded-lg">
                    <h3 className="text-lg font-bold text-gray-800 mb-3">Vista Previa</h3>
                    
                    <div className="space-y-2 text-sm text-gray-700">
                      <p><span className="font-semibold">Costo por Invitado:</span> {formatearMoneda(resultado.invitados.precioUnitario)}</p>
                      <p><span className="font-semibold">Costo por Hora:</span> {formatearMoneda(resultado.horas.precioUnitario)}</p>
                      <p><span className="font-semibold">Subtotal Invitados:</span> {formatearMoneda(resultado.invitados.subtotal)}</p>
                      <p><span className="font-semibold">Subtotal Horas:</span> {formatearMoneda(resultado.horas.subtotal)}</p>
                      
                      <div className="pt-3 mt-3 border-t-2 border-gray-300">
                        <p className="text-xl font-bold text-green-600">
                          Total: {formatearMoneda(resultado.total)}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Botón Guardar */}
              <button
                type="submit"
                className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg transition duration-200 transform hover:scale-105"
              >
                Guardar Fiesta
              </button>
            </form>
          </div>

          {/* Tablas de Referencia */}
          <div className="mt-6 grid grid-cols-2 gap-4">
            <div className="bg-white shadow-md rounded-lg p-4">
              <h3 className="text-sm font-bold text-gray-800 mb-3">Tabla de Invitados</h3>
              <table className="w-full text-xs">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-2 py-1 text-left">Rango</th>
                    <th className="px-2 py-1 text-right">Precio</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {PRECIOS_INVITADOS.map((rango, index) => (
                    <tr key={index}>
                      <td className="px-2 py-1">
                        {rango.min}-{rango.max === Infinity ? '+' : rango.max}
                      </td>
                      <td className="px-2 py-1 text-right">{formatearMoneda(rango.precio)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="bg-white shadow-md rounded-lg p-4">
              <h3 className="text-sm font-bold text-gray-800 mb-3">Tabla de Horas</h3>
              <table className="w-full text-xs">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-2 py-1 text-left">Horas</th>
                    <th className="px-2 py-1 text-right">Precio</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {PRECIOS_HORAS.map((rango, index) => (
                    <tr key={index}>
                      <td className="px-2 py-1">{rango.min}-{rango.max}</td>
                      <td className="px-2 py-1 text-right">{formatearMoneda(rango.precio)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Columna Derecha: Tabla de Fiestas Guardadas */}
        <div>
          <div className="bg-white shadow-lg rounded-lg p-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
              Fiestas Registradas
            </h2>

            {fiestas.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">No hay fiestas registradas</p>
              </div>
            ) : (
              <>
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
                        <tr key={fiesta.id} className="hover:bg-gray-50">
                          <td className="px-4 py-3 text-sm">{fiesta.cedula}</td>
                          <td className="px-4 py-3 text-sm text-center">{fiesta.invitados}</td>
                          <td className="px-4 py-3 text-sm text-center">{fiesta.horas}</td>
                          <td className="px-4 py-3 text-sm font-semibold text-green-600 text-right">
                            {formatearMoneda(fiesta.total)}
                          </td>
                          <td className="px-4 py-3 text-center">
                            <button
                              onClick={() => eliminarFiesta(fiesta.id)}
                              className="text-red-600 hover:text-red-800"
                            >
                              🗑️
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="mt-6 bg-blue-50 border-t-4 border-blue-500 p-4 rounded-lg">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-semibold">Total General:</span>
                    <span className="text-2xl font-bold text-blue-600">
                      {formatearMoneda(fiestas.reduce((sum, f) => sum + f.total, 0))}
                    </span>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in { animation: fade-in 0.3s ease-out; }
      `}</style>
    </div>
  );
}