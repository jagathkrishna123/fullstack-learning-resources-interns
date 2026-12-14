import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addStudent,
  deleteStudent,
  updateStudent
} from "./features/students/studentSlice";

function App() {
  const dispatch = useDispatch();
  const students = useSelector((state) => state.studentData.students);

// - state represents the entire Redux store state.
// - studentData is the key we created in store.js.
// - students is the property inside the initial state of studentSlice.js.
//..........................................................................................
// 1. useSelector() accesses the Redux store.
// 2. (state) => receives the complete Redux state.
// 3. state.studentData.students selects only the students array.
// 4. The selected array is stored in the students variable.

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("");
  const [editId, setEditId] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    const studentData = { name, email, course };

    if (editId !== null) {
      dispatch(updateStudent({ id: editId, ...studentData }));
      setEditId(null);
    } else {
      dispatch(addStudent(studentData));
    }

    setName("");
    setEmail("");
    setCourse("");
  };

  const handleEdit = (student) => {
    setName(student.name);
    setEmail(student.email);
    setCourse(student.course);
    setEditId(student.id);
  };

  const handleCancel = () => {
    setName("");
    setEmail("");
    setCourse("");
    setEditId(null);
  };

  return (
    <div>
      <h1>Student Management</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <br /><br />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <br /><br />

        <input
          type="text"
          placeholder="Course"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
          required
        />
        <br /><br />

        <button type="submit">
          {editId !== null ? "Update Student" : "Add Student"}
        </button>

        {editId !== null && (
          <button type="button" onClick={handleCancel}>
            Cancel
          </button>
        )}
      </form>

      <hr />
      <h2>Student List</h2>

      {students.length === 0 ? (
        <p>No students available</p>
      ) : (
        students.map((student) => (
          <div key={student.id}>
            <h3>{student.name}</h3>
            <p>{student.email}</p>
            <p>{student.course}</p>

            <button onClick={() => handleEdit(student)}>Edit</button>
            <button onClick={() => dispatch(deleteStudent(student.id))}>
              Delete
            </button>
            <hr />
          </div>
        ))
      )}
    </div>
  );
}

export default App;
