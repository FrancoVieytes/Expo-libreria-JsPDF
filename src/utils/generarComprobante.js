import { jsPDF } from "jspdf";
// 🔹 Acá se importa la librería jsPDF

const generarComprobante = (datos) => {
 // 🔹 Acá se crea un nuevo documento PDF vacío
  const doc = new jsPDF();

 // A partir de este momento, TODAS las funciones con "doc."
  // son métodos que pertenecen a la librería jsPDF 👇

  // ------------------------------
  // ENCABEZADO
  // ------------------------------
  doc.setFillColor(47, 116, 166); 
  doc.rect(0, 0, 210, 30, "F"); 

  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  doc.text("Comprobante de Pago", 105, 18, { align: "center" });

  // ------------------------------
  // INFORMACIÓN DE LA EMPRESA
  // ------------------------------
  doc.setTextColor(0, 0, 0);
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.text("Mi Empresa S.A.", 20, 40);
  doc.text("CUIT: 30-12345678-9", 20, 46);
  doc.text("Dirección: Av. Siempre Viva 742", 20, 52);
  doc.text("Email: contacto@miempresa.com", 20, 58);

  // Línea separadora
  doc.setDrawColor(200, 200, 200);
  doc.line(20, 64, 190, 64);

  // ------------------------------
  // DATOS DEL CLIENTE
  // ------------------------------
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text("Datos del Cliente:", 20, 75);

  doc.setFont("helvetica", "normal");
  doc.text(`Nombre: ${datos.nombre}`, 20, 85);
  doc.text(`Fecha: ${datos.fecha}`, 20, 93);
  doc.text(`Concepto: ${datos.concepto}`, 20, 101);
  doc.text(`Monto: $${datos.monto}`, 20, 109);

  // ------------------------------
  // NÚMERO DE COMPROBANTE
  // ------------------------------
  doc.setFont("helvetica", "bold");
  doc.text(
    `N° Comprobante: ${Math.floor(Math.random() * 100000)}`,
    20,
    125
  );

  // ------------------------------
  // PIE DE PÁGINA
  // ------------------------------
  doc.setFontSize(10);
  doc.setTextColor(100);
  doc.text("Gracias por su compra", 105, 270, { align: "center" });
  doc.text("Este comprobante no tiene validez fiscal", 105, 276, { align: "center" });

  // Guardar archivo
  doc.save("comprobante.pdf");
  // 🔹 Este método también es de jsPDF:
  // Guarda y descarga el archivo en la computadora del usuario
};

export default generarComprobante;



