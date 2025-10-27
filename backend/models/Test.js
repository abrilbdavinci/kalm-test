import mongoose from "mongoose";

// Schema para las opciones dentro de una pregunta
const optionSchema = new mongoose.Schema({
  text: String,
  scoreKey: String,
  _id: mongoose.Schema.Types.ObjectId, // Mantener el OID
}, { _id: false });

// Schema para las preguntas
const questionSchema = new mongoose.Schema({
  text: String,
  options: [optionSchema],
  _id: mongoose.Schema.Types.ObjectId, // Mantener el OID
}, { _id: false });

// Schema principal para los tests
const testSchema = new mongoose.Schema({
  key: { type: String, required: true, unique: true },
  title: String,
  description: String,
  questions: [questionSchema]
});

export default mongoose.model("Test", testSchema);