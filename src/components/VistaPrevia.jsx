import React from "react";
// Importamos React para poder usar JSX (estructura HTML dentro de JS).

import generarComprobante from "../utils/generarComprobante";
// Importamos la función que crea el PDF desde la carpeta utils.

/*
Este componente muestra una vista previa de los datos ingresados en el formulario.
También incluye un botón que, al hacer clic, genera y descarga el comprobante en formato PDF.
*/

const VistaPrevia = ({ datos }) => {
  // 'datos' llega como una propiedad (prop) desde el componente padre (App.jsx).
  // Contiene la información del formulario: nombre, fecha, concepto y monto.

  return (
    <div className="vista-previa">
      {/* Título de la sección */}
      <h2>Vista Previa del Comprobante</h2>

      {/* Mostramos cada dato recibido del formulario */}
      <p>
        <strong>Nombre:</strong> {datos.nombre}
      </p>
      <p>
        <strong>Fecha:</strong> {datos.fecha}
      </p>
      <p>
        <strong>Concepto:</strong> {datos.concepto}
      </p>
      <p>
        <strong>Monto:</strong> ${datos.monto}
      </p>

      {/* Botón para generar y descargar el PDF */}
      <button
        className="btn descargar"
        onClick={() => generarComprobante(datos)} // Al hacer clic, ejecuta la función que genera el PDF.
      >
        Descargar PDF
      </button>
    </div>
  );
};

// Exportamos el componente para poder usarlo en App.jsx
export default VistaPrevia;


