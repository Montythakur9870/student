import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function StudentList() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState('');
  const [editId, setEditId] = useState(null);
  const [editFormData, setEditFormData] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/students');
      setStudents(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // Start Editing a Row
  const handleEditClick = (student) => {
    setEditId(student._id);
    setEditFormData(student);
  };

  // Handle Input Change in Edit Mode
  const handleEditChange = (e) => {
    setEditFormData({ ...editFormData, [e.target.name]: e.target.value });
  };

  // Save Edited Row
  const handleSaveClick = async () => {
    try {
      await axios.put(`http://localhost:5000/api/students/${editId}`, editFormData);
      setEditId(null);
      fetchStudents(); // Refresh data
    } catch (err) {
      alert("Error updating student");
    }
  };

  // Delete Row
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete?")) {
      try {
        await axios.delete(`http://localhost:5000/api/students/${id}`);
        fetchStudents();
      } catch (err) {
        alert("Error deleting student");
      }
    }
  };

  // ... inside StudentList component

  // Filter based on search (SAFE VERSION)
  const filteredStudents = students.filter(s => {
    // safeName will be "" if s.name is undefined/null
    const safeName = (s.name || "").toLowerCase(); 
    const safeEmail = (s.email || "").toLowerCase();
    const searchTerm = search.toLowerCase();

    return safeName.includes(searchTerm) || safeEmail.includes(searchTerm);
  });

  // ... return (...)

  return (
    <div style={{ padding: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2>Student Details</h2>
        <div>
          <label>Search: </label>
          <input type="text" onChange={(e) => setSearch(e.target.value)} style={{ marginRight: '10px' }} />
          <button onClick={() => navigate('/add')}>Add</button>
        </div>
      </div>

      <table border="1" cellPadding="10" style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>Select</th>
            <th>Name</th>
            <th>Email</th>
            <th>Mobile</th>
            <th>Age</th>
            <th>Edit</th>
            <th>Save</th>
          </tr>
        </thead>
        <tbody>
          {filteredStudents.map((student) => (
            <tr key={student._id}>
              <td><input type="checkbox" /></td>
              
              {/* Name Field */}
              <td>
                {editId === student._id ? (
                  <input name="name" value={editFormData.name} onChange={handleEditChange} />
                ) : (student.name)}
              </td>

              {/* Email Field */}
              <td>
                {editId === student._id ? (
                  <input name="email" value={editFormData.email} onChange={handleEditChange} />
                ) : (student.email)}
              </td>

              {/* Mobile Field */}
              <td>
                {editId === student._id ? (
                  <input name="mobile" value={editFormData.mobile} onChange={handleEditChange} />
                ) : (student.mobile)}
              </td>

               {/* Age Field */}
               <td>
                {editId === student._id ? (
                  <input name="age" value={editFormData.age} onChange={handleEditChange} />
                ) : (student.age)}
              </td>

              <td>
                <button onClick={() => handleEditClick(student)} style={{ cursor: 'pointer', color: 'blue', border: 'none', background: 'none', textDecoration: 'underline' }}>Edit</button>
              </td>
              <td>
                <button onClick={handleSaveClick} disabled={editId !== student._id} style={{ cursor: 'pointer', color: 'blue', border: 'none', background: 'none', textDecoration: 'underline' }}>Save</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <button style={{ marginTop: '20px', color: 'red', borderColor: 'red' }}>Delete</button>
    </div>
  );
}

export default StudentList;