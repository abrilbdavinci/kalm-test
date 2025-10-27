import mongoose from "mongoose";

// Schema para cada respuesta del usuario
const respuestaSchema = new mongoose.Schema({
  preguntaId: { type: mongoose.Schema.Types.ObjectId, required: true },
  opcionElegidaId: { type: mongoose.Schema.Types.ObjectId, required: true },
  scoreKey: { type: String, required: true }
}, { _id: false });

const resultadoTestSchema = new mongoose.Schema({
  usuarioId: { type: mongoose.Schema.Types.ObjectId, ref: 'Usuario', required: true },
  testKey: { type: String, required: true },
  testTitle: { type: String, required: true },
  respuestas: [respuestaSchema],
  resultadoFinal: { type: String, required: true },
  fechaRealizacion: { type: Date, default: Date.now }
});

export default mongoose.model("ResultadoTest", resultadoTestSchema);