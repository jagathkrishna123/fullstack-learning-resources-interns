import { createSlice } from "@reduxjs/toolkit";

const studentSlice = createSlice({
  name: "students",
  initialState: {
    students: []
  },
  reducers: {
    addStudent: (state, action) => {
      state.students.push({
        id: Date.now(),
        ...action.payload
      });
    },
    deleteStudent: (state, action) => {
      state.students = state.students.filter(
        (student) => student.id !== action.payload
      );
    },
    updateStudent: (state, action) => {
      const student = state.students.find(
        (student) => student.id === action.payload.id
      );

      if (student) {
        student.name = action.payload.name;
        student.email = action.payload.email;
        student.course = action.payload.course;
      }
    }
  }
});

export const { addStudent, deleteStudent, updateStudent } =
  studentSlice.actions;

export default studentSlice.reducer;
