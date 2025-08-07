import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const AddStudent = () => {
    const navigate = useNavigate()
    const [student, setStudent] = useState({
        "title":"",
        "age":"",
        "faculty":"",
        "address":""
    })

    const handleChange=(e)=>{
        const {name, value} = e.target
        console.log(value)
        setStudent({
            ...student,
            [name]:value
        })

    }

    const CreateStudent =async(e)=>{
        e.preventDefault()    /// page lai refresh garaudaina
       const response = await axios.post('http://127.0.0.1:8000/api/student',student)
       if(response.status === 201){
        navigate("/")
       }
       
    }




  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="w-full max-w-xl bg-white p-8 rounded-lg shadow">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          Add New Student
        </h2>
        <form onSubmit={CreateStudent} className="space-y-4">
          {/* Title */}
          <div>
            <label className="block mb-1 font-medium text-gray-700">Full Name</label>
            <input
              type="text"
              name="title"
              required
              className="w-full px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Enter full name" onChange={handleChange}
            />
          </div>

          {/* Faculty */}
          <div>
            <label className="block mb-1 font-medium text-gray-700">Faculty</label>
            <input
              type="text"
              name="faculty"
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Enter faculty (e.g., BSc CSIT)"
            />
          </div>

          {/* Address */}
          <div>
            <label className="block mb-1 font-medium text-gray-700">Address</label>
            <input
              type="text"
              name="address"
              required
              className="w-full px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Enter address" onChange={handleChange}
            />
          </div>

          {/* Age */}
          <div>
            <label className="block mb-1 font-medium text-gray-700">Age</label>
            <input
              type="number"
              name="age" onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Enter age"
            />
          </div>

          {/* Buttons */}
          <div className="flex justify-between mt-6">
          
            <button
              type="submit"
              className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddStudent;
