//! Student Management App using useReducer with Add, Display, Delete and Update functionality.


import { useReducer, useState } from "react";

function reducer(state, action) {

    switch (action.type) {

        case "ADD-STUDENT":
            return [...state, action.payload];

        case "DELETE-STUDENT":
            return state.filter(student => student.id !== action.payload);

        case "UPDATE-STUDENT":
            return state.map(student =>
                student.id === action.payload.id
                    ? action.payload
                    : student
            );

        default:
            return state;
    }
}

const Sample4 = () => {

    const [name, setName] = useState("");
    const [course, setCourse] = useState("bca");

    const [students, dispatch] = useReducer(reducer, []);

    const [editId, setEditId] = useState(null);

    function handleSubmit() {

        if (name.trim() === "" || course === "") {
            alert("Fields are empty");
            return;
        }

        if (editId) {

            dispatch({
                type: "UPDATE-STUDENT",
                payload: {
                    id: editId,
                    name,
                    course
                }
            });

            setEditId(null);

        } else {

            dispatch({
                type: "ADD-STUDENT",
                payload: {
                    id: Date.now(),
                    name,
                    course
                }
            });
        }

        setName("");
        setCourse("bca");
    }

    function editStudent(student) {
        setName(student.name);
        setCourse(student.course);
        setEditId(student.id);
    }

    function deleteStudent(id) {
        dispatch({
            type: "DELETE-STUDENT",
            payload: id
        });
    }

    return (
        <div>

            <h1>Student Management</h1>

            <input
                type="text"
                placeholder="Enter name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />

            <select
                value={course}
                onChange={(e) => setCourse(e.target.value)}
            >
                <option value="bca">BCA</option>
                <option value="bsc">BSC</option>
            </select>

            <button onClick={handleSubmit}>
                {editId ? "Update Student" : "Add Student"}
            </button>

            <h2>All Students</h2>

            {students.map((student) => (

                <div key={student.id}>

                    <h3>{student.name}</h3>

                    <p>{student.course}</p>

                    <button onClick={() => editStudent(student)}>
                        Edit
                    </button>

                    <button onClick={() => deleteStudent(student.id)}>
                        Delete
                    </button>

                </div>

            ))}

        </div>
    );
};

export default Sample4;
