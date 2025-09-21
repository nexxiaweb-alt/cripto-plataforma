const mongoose = require('mongoose');
const UserSchema = new mongoose.Schema({
  username: { type: String, required:true, unique:true },
  email: { type: String, required:true, unique:true },
  password: { type: String, required:true },
  saldo: { type: Number, default:0 },
  referidos: { type:Array, default:[] },
  historial: { type:Array, default:[] },
  fecha_registro: { type: Date, default: Date.now }
});
module.exports = mongoose.model('User', UserSchema);
