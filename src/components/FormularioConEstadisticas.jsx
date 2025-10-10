import { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, onSnapshot } from "firebase/firestore";
import './FormularioConEstadisticas.css';

function obtenerEstadisticas(fiestas) {
  const totalInvitados = fiestas.reduce((sum, f) => sum + (f.invitados || 0), 0);
  const totalHoras = fiestas.reduce((sum, f) => sum + (f.horas || 0), 0);

  const rangoHoras = {
    corto: 0,
    medio: 0,
    largo: 0
  };

  fiestas.forEach(f => {
    if (f.horas >= 1 && f.horas <= 3) rangoHoras.corto++;
    else if (f.horas >= 4 && f.horas <= 6) rangoHoras.medio++;
    else if (f.horas >= 7 && f.horas <= 8) rangoHoras.largo++;
  });

  return { totalInvitados, totalHoras, rangoHoras };
}

export default function FormularioConEstadisticas() {
  const [fiestas, setFiestas] = useState([]);
  const [estadisticas, setEstadisticas] = useState({
    totalInvitados: 0,
    totalHoras: 0,
    rangoHoras: { corto: 0, medio: 0, largo: 0 }
  });

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "cotizaciones"), (snapshot) => {
      const datos = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setFiestas(datos);
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    setEstadisticas(obtenerEstadisticas(fiestas));
  }, [fiestas]);

  return (
    <div className="estadisticas-wrapper">
      <div className="estadisticas-container">
        <header className="estadisticas-header">
          <h1>Estadísticas de Fiestas</h1>
        </header>

        <div className="estadisticas-grid">
          <div className="estadisticas-card">
            <div className="card-header">
              <h2>Estadísticas del Mes</h2>
            </div>

            <div className="card-body">
              <section className="estadisticas-section estadisticas-principales">
                <div className="estadistica-item">
                  <div className="estadistica-contenido">
                    <span className="estadistica-label">Total invitados</span>
                    <span className="estadistica-value">{estadisticas.totalInvitados}</span>
                  </div>
                </div>
                <div className="estadistica-item">
                  <div className="estadistica-contenido">
                    <span className="estadistica-label">Total horas</span>
                    <span className="estadistica-value">{estadisticas.totalHoras}</span>
                  </div>
                </div>
              </section>

              <div className="estadisticas-divider"></div>

              <section className="estadisticas-section">
                <h3 className="seccion-subtitulo">Distribución por Duración</h3>
                <div className="estadistica-item">
                  <span className="estadistica-label">Fiestas cortas (1-3h)</span>
                  <span className="estadistica-value estadistica-badge">{estadisticas.rangoHoras.corto}</span>
                </div>
                <div className="estadistica-item">
                  <span className="estadistica-label">Fiestas medianas (4-6h)</span>
                  <span className="estadistica-value estadistica-badge">{estadisticas.rangoHoras.medio}</span>
                </div>
                <div className="estadistica-item">
                  <span className="estadistica-label">Fiestas largas (7-8h)</span>
                  <span className="estadistica-value estadistica-badge">{estadisticas.rangoHoras.largo}</span>
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}