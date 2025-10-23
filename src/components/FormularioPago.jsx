import { useState } from "react"; 
// Importamos React y el hook useState para manejar estados dentro del componente.

/*
Este componente se encarga de mostrar un formulario donde el usuario
ingresa los datos del pago (nombre, fecha, concepto y monto).
Cuando se envía el formulario, los datos se mandan al componente padre (App.jsx).
*/

const FormularioPago = ({ onGenerar }) => {
  // Creamos un estado 'formData' que guarda todos los valores del formulario.
  // useState recibe un objeto con los campos vacíos por defecto.
  const [formData, setFormData] = useState({
    nombre: "",
    fecha: "",
    concepto: "",
    monto: "",
  });

  // Esta función se ejecuta cada vez que el usuario escribe o cambia un valor en un input.
  // Actualiza el estado 'formData' con el nuevo valor correspondiente.
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    // Usamos el spread operator (...) para mantener los otros campos sin borrar su contenido.
  };

  // Esta función se ejecuta cuando el usuario presiona el botón "Generar Vista Previa".
  const handleSubmit = (e) => {
    e.preventDefault(); // Evita que la página se recargue al enviar el formulario.
    onGenerar(formData); // Llama a la función 'onGenerar' del componente padre y le pasa los datos.
  };

  // Retornamos el formulario con los inputs controlados.
  // Cada input está conectado al estado (value={formData.campo})
  // y se actualiza con onChange={handleChange}.
  return (
    <form className="formulario" onSubmit={handleSubmit}>
      {/* Campo para el nombre del cliente */}
      <input
        type="text"
        name="nombre"
        placeholder="Nombre"
        value={formData.nombre}
        onChange={handleChange}
        required
      />

      {/* Campo para seleccionar la fecha */}
      <input
        type="date"
        name="fecha"
        value={formData.fecha}
        onChange={handleChange}
        required
      />

      {/* Campo para el concepto del pago */}
      <input
        type="text"
        name="concepto"
        placeholder="Concepto"
        value={formData.concepto}
        onChange={handleChange}
        required
      />

      {/* Campo para el monto */}
      <input
        type="number"
        name="monto"
        placeholder="Monto"
        value={formData.monto}
        onChange={handleChange}
        required
      />

      {/* Botón para enviar el formulario */}
      <button type="submit" className="btn">
        Generar Vista Previa
      </button>
    </form>
  );
};

// Exportamos el componente para poder usarlo en App.jsx
export default FormularioPago;


