import React, { useEffect, useState } from "react";
import axios from "axios";

import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";

import { GraduationCap, Users } from "lucide-react";

function App() {
  const [students, setStudents] = useState([]);
  const [editingStudent, setEditingStudent] = useState(null);
  const [loading, setLoading] = useState(false);

  const API = "http://localhost:5000/api/students";

  // Get all students
  const fetchStudents = async () => {
    try {
      setLoading(true);

      const response = await axios.get(API);

      setStudents(response.data);
    } catch (error) {
      console.log(error);
      alert("Failed to fetch students");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // Add or Update student
  const handleSubmit = async (formData) => {
    try {
      if (editingStudent) {
        await axios.put(
          `${API}/${editingStudent._id}`,
          formData
        );

        alert("Student updated successfully");
        setEditingStudent(null);
      } else {
        await axios.post(API, formData);

        alert("Student added successfully");
      }

      fetchStudents();

    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || "Something went wrong");
      throw error;
    }
  };

  // Edit student
  const handleEdit = (student) => {
    setEditingStudent(student);
  };

  // Delete student
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(`${API}/${id}`);

      alert("Student deleted successfully");

      if (editingStudent?._id === id) {
        setEditingStudent(null);
      }

      fetchStudents();

    } catch (error) {
      console.log(error);
      alert("Failed to delete student");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 outfit">

      {/* Navbar */}
      <nav className="bg-white border-b border-gray-200 px-8 py-4">
        <div className="max-w-7xl mx-auto flex items-center gap-3">

          <div className="bg-blue-600 text-white p-2 rounded-lg">
            <GraduationCap size={25} />
          </div>

          <div>
            <h1 className="text-xl font-bold text-gray-800">
              Student Management
            </h1>
            <p className="text-xs text-gray-500">
              Manage your student records
            </p>
          </div>

        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">

        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-800">
            Dashboard
          </h2>
          <p className="text-gray-500 mt-1">
            Add, view, update and manage student information.
          </p>
        </div>

        {/* Student Count */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 mb-8 flex items-center gap-4 max-w-xs">

          <div className="bg-blue-50 text-blue-600 p-3 rounded-lg">
            <Users size={25} />
          </div>

          <div>
            <p className="text-sm text-gray-500">
              Total Students
            </p>
            <h3 className="text-2xl font-bold text-gray-800">
              {students.length}
            </h3>
          </div>

        </div>

        {/* Form and Student List */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          <div className="lg:col-span-1">
            <StudentForm
              editingStudent={editingStudent}
              onSubmit={handleSubmit}
              onCancel={() => setEditingStudent(null)}
            />
          </div>

          <div className="lg:col-span-2">
            {loading ? (
              <div className="bg-white rounded-xl p-10 text-center text-gray-500">
                Loading students...
              </div>
            ) : (
              <StudentList
                students={students}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            )}
          </div>

        </div>

      </main>

    </div>
  );
}

export default App;