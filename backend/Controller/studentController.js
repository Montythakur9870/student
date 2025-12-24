const Student = require('../Model/studentModel'); // Ensure path is correct
const bcrypt = require('bcryptjs');

// GET ALL
exports.getAllStudents = async (req, res) => {
    try {
        const students = await Student.find().select('-password');
        res.status(200).json(students);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// CREATE / BULK ADD
exports.createSaveStudent = async (req, res) => {
    try {
        const students = req.body;
        if (!students || !Array.isArray(students) || students.length === 0) {
            return res.status(400).json({ message: 'Invalid student data' });
        }

        // Generate hash once for efficiency
        const defaultPassword = '12345678';
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(defaultPassword, salt);

        // Add password to all student objects
        const studentsWithHash = students.map(s => ({
            ...s,
            password: hashedPassword
        }));

        // InsertMany bypasses the 'pre-save' hook in some versions, so manual hash above is good
        await Student.insertMany(studentsWithHash);
        res.status(201).json({ message: "Students added successfully", data: students });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// LOGIN
exports.loginStudent = async (req, res) => {
    try {
        const { email, password } = req.body;
        const student = await Student.findOne({ email });
        if (!student) return res.status(404).json({ message: 'Student not found' });

        const isMatch = await bcrypt.compare(password, student.password);
        if (!isMatch) return res.status(401).json({ message: 'Invalid credentials' });

        res.status(200).json({ message: 'Login successful', student });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// UPDATE
exports.updateStudent = async (req, res) => {
    try {
        const { id } = req.params; // Get ID from params
        const { name, email, mobile, age } = req.body;
        const updatedStudent = await Student.findByIdAndUpdate(id, { name, email, mobile, age }, { new: true });
        
        if (!updatedStudent) return res.status(404).json({ message: 'Student not found' });
        
        res.status(200).json(updatedStudent);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// DELETE
exports.deleteStudent = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedStudent = await Student.findByIdAndDelete(id);
        
        if (!deletedStudent) return res.status(404).json({ message: 'Student not found' });
        
        res.status(200).json({ message: 'Student deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};