import React, { useState } from "react";
import FormularioPago from "./components/FormularioPago";
import VistaPrevia from "./components/VistaPrevia";
import "./App.css";

function App() {
  const [datos, setDatos] = useState(null);

  return (
    <div className="app-container">
      <h1>Generador de Comprobante de Pago</h1>

      {/* Formulario para ingresar datos */}
      <FormularioPago onGenerar={setDatos} />

      {/* Vista previa solo aparece si hay datos */}
      {datos && <VistaPrevia datos={datos} />}
    </div>
  );
}

export default App;


