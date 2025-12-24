import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function AddStudent() {
  // Start with 4 empty rows to match the image
  const [rows, setRows] = useState([
    { name: '', email: '', mobile: '', age: '' },
  ]);
  
  const navigate = useNavigate();

  const handleChange = (index, e) => {
    const newRows = [...rows];
    newRows[index][e.target.name] = e.target.value;
    setRows(newRows);
  };

  const addRow = () => {
    setRows([...rows, { name: '', email: '', mobile: '', age: '' }]);
  };

  const saveAll = async () => {
    // Filter out completely empty rows before sending
    const validRows = rows.filter(r => r.name && r.email);
    if(validRows.length === 0) {
        alert("Please fill at least one row");
        return;
    }

    try {
      const response = await axios.post('http://localhost:5000/api/students', validRows);
      if (response.status === 201) {
        alert('Students saved successfully');
        navigate('/list'); // Go back to list after save
      }
    } catch (error) {
      console.error(error);
      alert("Error saving students: " + (error.response?.data?.message || error.message));
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2 style={{ textAlign: 'center' }}>Student Details Master</h2>
      
      <table border="1" cellPadding="5" style={{ width: '80%', margin: '0 auto' }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Mobile No.</th>
            <th>Age</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((student, index) => (
            <tr key={index}>
              <td><input name="name" value={student.name} onChange={(e) => handleChange(index, e)} style={{ width: '90%' }} /></td>
              <td><input name="email" value={student.email} onChange={(e) => handleChange(index, e)} style={{ width: '90%' }} /></td>
              <td><input name="mobile" value={student.mobile} onChange={(e) => handleChange(index, e)} style={{ width: '90%' }} /></td>
              <td><input name="age" value={student.age} onChange={(e) => handleChange(index, e)} style={{ width: '90%' }} /></td>
              <td>
                <button onClick={addRow} style={{ borderRadius: '15px', padding: '5px 10px' }}>Add More</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div style={{ marginTop: "20px", textAlign: "center" }}>
        <button onClick={saveAll} style={{ borderRadius: '20px', padding: '10px 40px', background: 'white', border: '1px solid black' }}>Save</button>
      </div>
    </div>
  );
}

export default AddStudent;