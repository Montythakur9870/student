const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  mobile: {
    type: Number, // Changed to Number based on your schema, though String is often safer for phones
    required: true,
  },
  age: {
    type: Number,
    required: true,
  },
}, { timestamps: true });

// Password hashing hook
studentSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

const Student = mongoose.model('Student', studentSchema);

// --- THIS LINE IS CRITICAL ---
module.exports = Student;