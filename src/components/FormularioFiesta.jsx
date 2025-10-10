import { useState, useEffect } from 'react';
import './FormularioFiesta.css';
import { db } from '../firebase';
import { collection, addDoc, deleteDoc, doc, onSnapshot } from "firebase/firestore";

// Constants and utility functions
const PRECIOS_INVITADOS = [
  { min: 1, max: 10, precio: 10000 },
  { min: 11, max: 30, precio: 9000 },
  { min: 31, max: 50, precio: 8000 },
  { min: 51, max: Infinity, precio: 7000 }
];

const PRECIOS_HORAS = [
  { min: 1, max: 2, precio: 20000 },
  { min: 3, max: 4, precio: 18000 },
  { min: 5, max: 6, precio: 15000 },
  { min: 7, max: 8, precio: 12000 }
];

const calcularMontoTotalFiesta = (numInvitados, numHoras) => {
  if (!numInvitados || numInvitados < 1) {
    throw new Error('El número de invitados debe ser mayor a 0');
  }
  if (!numHoras || numHoras < 1 || numHoras > 8) {
    throw new Error('El número de horas debe estar entre 1 y 8');
  }

  const rangoInvitados = PRECIOS_INVITADOS.find(
    r => numInvitados >= r.min && numInvitados <= r.max
  );
  const precioInvitado = rangoInvitados ? rangoInvitados.precio : PRECIOS_INVITADOS[PRECIOS_INVITADOS.length - 1].precio;

  const rangoHoras = PRECIOS_HORAS.find(
    r => numHoras >= r.min && numHoras <= r.max
  );
  const precioHora = rangoHoras ? rangoHoras.precio : PRECIOS_HORAS[PRECIOS_HORAS.length - 1].precio;

  const subtotalInvitados = precioInvitado * numInvitados;
  const subtotalHoras = precioHora * numHoras;

  return {
    invitados: {
      cantidad: numInvitados,
      precioUnitario: precioInvitado,
      subtotal: subtotalInvitados
    },
    horas: {
      cantidad: numHoras,
      precioUnitario: precioHora,
      subtotal: subtotalHoras
    },
    total: subtotalInvitados + subtotalHoras
  };
};

const validarDatosFiesta = (numInvitados, numHoras) => {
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
};

const formatearMoneda = (monto) => {
  if (typeof monto !== 'number' || isNaN(monto)) return '$0';
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(monto);
};

export default function FormularioFiestaConUtils() {
  const [formData, setFormData] = useState({
    cedula: '',
    invitados: '',
    horas: ''
  });

  const [resultado, setResultado] = useState(null);
  const [fiestas, setFiestas] = useState([]);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setError(null);
  };

  // Leer cotizaciones en tiempo real
  useEffect(() => {
    const unsub = onSnapshot(collection(db, "cotizaciones"), (snapshot) => {
      setFiestas(
        snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }))
      );
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    const invitados = parseInt(formData.invitados);
    const horas = parseInt(formData.horas);

    const validacion = validarDatosFiesta(invitados, horas) || { valido: false, errores: ['Error de validación'] };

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
      if (formData.invitados && formData.horas) {
        setError(validacion.errores[0]);
      }
    }
  }, [formData.invitados, formData.horas, formData.cedula]);

  // Guardar cotización en Firestore
  const guardarFiesta = async (e) => {
    e.preventDefault();

    if (resultado && formData.cedula) {
      const nuevaFiesta = {
        cedula: formData.cedula,
        invitados: resultado.invitados.cantidad,
        horas: resultado.horas.cantidad,
        total: resultado.total
      };

      await addDoc(collection(db, "cotizaciones"), nuevaFiesta);

      setFormData({
        cedula: '',
        invitados: '',
        horas: ''
      });
      setResultado(null);
      setError(null);
    }
  };

  // Eliminar cotización de Firestore
  const eliminarFiesta = async (id) => {
    await deleteDoc(doc(db, "cotizaciones", id));
  };

  return (
    <div className="container">
      <div className="content">
        <div className="header">
          <h1>Sistema de Cotización de Eventos</h1>
          <p>Gestión profesional de presupuestos para eventos</p>
        </div>

        <div className="grid-layout">
          <div>
            <div className="form-section">
              <div className="section-header">
                <h2>Nueva Cotización</h2>
              </div>
              
              <form onSubmit={guardarFiesta} className="form-container">
                <div className="form-group">
                  <label htmlFor="cedula" className="form-label">
                    Documento de Identidad
                  </label>
                  <input
                    type="text"
                    id="cedula"
                    name="cedula"
                    value={formData.cedula}
                    onChange={handleChange}
                    required
                    pattern="[0-9]+"
                    placeholder="Ingrese número de documento"
                    className="form-input"
                  />
                </div>

                {/* Campo Número de Invitados */}
                <div className="form-group">
                  <label 
                    htmlFor="invitados" 
                    className="form-label"
                  >
                    Número de Invitados
                  </label>
                  <input
                    type="number"
                    id="invitados"
                    name="invitados"
                    value={formData.invitados}
                    onChange={handleChange}
                    required
                    min="1"
                    placeholder="Cantidad de asistentes"
                    className="form-input"
                  />
                </div>

                {/* Campo Horas */}
                <div className="form-group">
                  <label 
                    htmlFor="horas" 
                    className="form-label"
                  >
                    Duración del Evento (horas)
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
                    placeholder="Máximo 8 horas"
                    className="form-input"
                  />
                </div>

                {/* Mensajes de Error */}
                {error && (
                  <div className="error-message">
                    <p>{error}</p>
                  </div>
                )}

                {/* Área de Resultados */}
                {resultado && resultado.invitados && resultado.horas && (
                  <div className="result-summary">
                    <h3 className="result-title">
                      Resumen de Cotización
                    </h3>
                    
                    <div className="result-details">
                      <div className="result-item">
                        <span className="result-label">Costo por invitado:</span>
                        <span className="result-value">
                          {formatearMoneda(resultado.invitados.precioUnitario)}
                        </span>
                      </div>
                      <div className="result-item">
                        <span className="result-label">Costo por hora:</span>
                        <span className="result-value">
                          {formatearMoneda(resultado.horas.precioUnitario)}
                        </span>
                      </div>
                      <div className="result-item">
                        <span className="result-label">Subtotal invitados:</span>
                        <span className="result-value">
                          {formatearMoneda(resultado.invitados.subtotal)}
                        </span>
                      </div>
                      <div className="result-item">
                        <span className="result-label">Subtotal horas:</span>
                        <span className="result-value">
                          {formatearMoneda(resultado.horas.subtotal)}
                        </span>
                      </div>
                      
                      <div className="result-total">
                        <span className="result-total-label">
                          Total:
                        </span>
                        <span className="result-total-value">
                          {formatearMoneda(resultado.total)}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={!resultado || !formData.cedula}
                  className="submit-button"
                >
                  ¡Registra tu cotización!
                </button>
              </form>
            </div>
          </div>

          <div className="right-panel-horizontal">
            <div className="saved-parties-section">
              <div className="section-header">
                <h2>Registro de Cotizaciones</h2>
              </div>

              {fiestas.length === 0 ? (
                <div className="empty-state">
                  <svg 
                    className="empty-state-icon" 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor"
                  >
                    <path 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      strokeWidth={1.5} 
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" 
                    />
                  </svg>
                  <p className="empty-state-text">No hay cotizaciones registradas</p>
                  <p className="empty-state-subtext">
                    Complete el formulario para crear una nueva cotización
                  </p>
                </div>
              ) : (
                <>
                  <div className="table-responsive">
                    <table className="saved-parties-table">
                      <thead>
                        <tr className="table-header">
                          <th className="table-header-item">
                            Documento
                          </th>
                          <th className="table-header-item">
                            Invitados
                          </th>
                          <th className="table-header-item">
                            Horas
                          </th>
                          <th className="table-header-item">
                            Monto Total
                          </th>
                          <th className="table-header-item">
                            Acción
                          </th>
                        </tr>
                      </thead>
                      <tbody className="table-body">
                        {fiestas.map((fiesta) => (
                          <tr 
                            key={fiesta.id} 
                            className="table-row"
                          >
                            <td className="table-data">
                              {fiesta.cedula}
                            </td>
                            <td className="table-data text-center">
                              {fiesta.invitados}
                            </td>
                            <td className="table-data text-center">
                              {fiesta.horas}
                            </td>
                            <td className="table-data text-right font-semibold">
                              {formatearMoneda(fiesta.total)}
                            </td>
                            <td className="table-data text-center">
                              <button
                                onClick={() => eliminarFiesta(fiesta.id)}
                                className="delete-button"
                                title="Eliminar cotización"
                              >
                                <svg 
                                  className="delete-icon" 
                                  fill="none" 
                                  viewBox="0 0 24 24" 
                                  stroke="currentColor"
                                >
                                  <path 
                                    strokeLinecap="round" 
                                    strokeLinejoin="round" 
                                    strokeWidth={2} 
                                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" 
                                  />
                                </svg>
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="table-footer">
                    <div className="total-general">
                      <span className="total-label">
                        Total General:
                      </span>
                      <span className="total-value">
                        {formatearMoneda(fiestas.reduce((sum, f) => sum + f.total, 0))}
                      </span>
                    </div>
                  </div>
                </>
              )}
            </div>

            <div className="reference-tables">
              <div className="table-section">
                <div className="table-header">
                  <h3 className="table-title">
                    Tarifas por Invitado
                  </h3>
                </div>
                <div className="table-content">
                  <table className="reference-table">
                    <thead>
                      <tr className="table-row">
                        <th className="table-header-item">
                          Rango
                        </th>
                        <th className="table-header-item">
                          Tarifa
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {PRECIOS_INVITADOS.map((rango, index) => (
                        <tr key={index} className="table-row">
                          <td className="table-data">
                            {rango.min}-{rango.max === Infinity ? '+' : rango.max}
                          </td>
                          <td className="table-data">
                            {formatearMoneda(rango.precio)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="table-section">
                <div className="table-header">
                  <h3 className="table-title">
                    Tarifas por Hora
                  </h3>
                </div>
                <div className="table-content">
                  <table className="reference-table">
                    <thead>
                      <tr className="table-row">
                        <th className="table-header-item">
                          Horas
                        </th>
                        <th className="table-header-item">
                          Tarifa
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {PRECIOS_HORAS.map((rango, index) => (
                        <tr key={index} className="table-row">
                          <td className="table-data">
                            {rango.min}-{rango.max}
                          </td>
                          <td className="table-data">
                            {formatearMoneda(rango.precio)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}