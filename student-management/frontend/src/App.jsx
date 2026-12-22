import { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [name, setName] = useState("");
  const [rollNo, setRollNo] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("");
  const [age, setAge] = useState("");
  const [address, setAddress] = useState("");
  const [students, setStudents] = useState([]);

  const getStudents = async () => {
    try {
      const response = await axios.get("http://localhost:4000/api/students");
      setStudents(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getStudents();
  }, []);

  const addStudent = async (e) => {
    e.preventDefault();
    const student = { name, rollNo, email, course, age, address };
    try {
      await axios.post("http://localhost:4000/api/students/add", student);
      alert("Student added successfully");
      setName("");
      setRollNo("");
      setEmail("");
      setCourse("");
      setAge("");
      setAddress("");
      getStudents();
    } catch (error) {
      console.log(error);
      alert("Unable to add student");
    }
  };

  const deleteStudent = async (id) => {
    try {
      await axios.delete(`http://localhost:4000/api/students/${id}`);
      alert("Student deleted successfully");
      getStudents();
    } catch (error) {
      console.log(error);
      alert("Unable to delete student");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-6">Student Management</h1>
        <div className="bg-white p-6 rounded-lg shadow mb-6">
          <h2 className="text-xl font-semibold mb-4">Add Student</h2>
          <form onSubmit={addStudent}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input type="text" placeholder="Student Name" value={name} onChange={e => setName(e.target.value)} className="border p-3 rounded" required />
              <input type="text" placeholder="Roll No" value={rollNo} onChange={e => setRollNo(e.target.value)} className="border p-3 rounded" required />
              <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} className="border p-3 rounded" required />
              <input type="text" placeholder="Course" value={course} onChange={e => setCourse(e.target.value)} className="border p-3 rounded" required />
              <input type="number" placeholder="Age" value={age} onChange={e => setAge(e.target.value)} className="border p-3 rounded" min="1" required />
              <input type="text" placeholder="Address" value={address} onChange={e => setAddress(e.target.value)} className="border p-3 rounded" required />
            </div>
            <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded mt-4">Add Student</button>
          </form>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">Student List</h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead className="bg-gray-200">
                <tr>
                  <th className="border p-3">Name</th><th className="border p-3">Roll No</th>
                  <th className="border p-3">Email</th><th className="border p-3">Course</th>
                  <th className="border p-3">Age</th><th className="border p-3">Address</th>
                  <th className="border p-3">Action</th>
                </tr>
              </thead>
              <tbody>
                {students.map(student => (
                  <tr key={student._id}>
                    <td className="border p-3">{student.name}</td>
                    <td className="border p-3">{student.rollNo}</td>
                    <td className="border p-3">{student.email}</td>
                    <td className="border p-3">{student.course}</td>
                    <td className="border p-3">{student.age}</td>
                    <td className="border p-3">{student.address}</td>
                    <td className="border p-3">
                      <button onClick={() => deleteStudent(student._id)} className="bg-red-600 text-white px-4 py-2 rounded">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {students.length === 0 && <p className="text-center text-gray-500 mt-4">No students found</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
export default App;
