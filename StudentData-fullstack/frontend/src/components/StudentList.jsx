import React from "react";
import { Pencil, Trash2, Users } from "lucide-react";

function StudentList({ students, onEdit, onDelete }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">

      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold text-gray-800">
            Student Records
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Manage all registered students
          </p>
        </div>

        <div className="bg-blue-50 text-blue-600 px-4 py-2 rounded-lg flex items-center gap-2">
          <Users size={18} />
          <span className="font-semibold">{students.length}</span>
        </div>
      </div>

      {students.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          <Users size={40} className="mx-auto mb-3 text-gray-300" />
          <p>No students found</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left">

            <thead>
              <tr className="bg-gray-50 text-gray-500 text-sm">
                <th className="p-4">Student</th>
                <th className="p-4">Phone</th>
                <th className="p-4">Age</th>
                <th className="p-4">Course</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>

            <tbody>
              {students.map((student) => (
                <tr
                  key={student._id}
                  className="border-b border-gray-100 hover:bg-gray-50"
                >
                  <td className="p-4">
                    <p className="font-medium text-gray-800">
                      {student.name}
                    </p>
                    <p className="text-sm text-gray-500">
                      {student.email}
                    </p>
                  </td>

                  <td className="p-4 text-gray-600 text-sm">
                    {student.phone}
                  </td>

                  <td className="p-4 text-gray-600">
                    {student.age}
                  </td>

                  <td className="p-4">
                    <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-medium">
                      {student.course}
                    </span>
                  </td>

                  <td className="p-4">
                    <div className="flex gap-2">
                      <button
                        onClick={() => onEdit(student)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                        title="Edit student"
                      >
                        <Pencil size={17} />
                      </button>

                      <button
                        onClick={() => onDelete(student._id)}
                        className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                        title="Delete student"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>
      )}

    </div>
  );
}

export default StudentList;