'use client';

import { useState } from 'react';
import DeleteConfirmationDialog from './DeleteConfirmationDialog';

export default function StudentTable({
  students,
  onEdit,
  onDelete,
  editingId,
}) {
  const [deleteModal, setDeleteModal] = useState({
    isOpen: false,
    studentId: null,
    studentName: '',
  });

  const handleDeleteClick = (id, name) => {
    setDeleteModal({
      isOpen: true,
      studentId: id,
      studentName: name,
    });
  };

  const handleConfirmDelete = () => {
    onDelete(deleteModal.studentId);
    setDeleteModal({ isOpen: false, studentId: null, studentName: '' });
  };

  const handleCancelDelete = () => {
    setDeleteModal({ isOpen: false, studentId: null, studentName: '' });
  };

  if (students.length === 0) {
    return (
      <div className="text-center py-12">
        <svg
          className="mx-auto h-12 w-12 text-slate-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
          />
        </svg>
        <p className="text-slate-600 mt-4 text-lg">No students found</p>
        <p className="text-slate-500 text-sm">Add a new student to get started</p>
      </div>
    );
  }

  return (
    <>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="border-b-2 border-slate-200 bg-slate-50">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-semibold text-slate-900">
                Name
              </th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-slate-900">
                Email
              </th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-slate-900">
                Age
              </th>
              <th className="px-4 py-3 text-center text-sm font-semibold text-slate-900">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr
                key={student.id}
                className={`border-b border-slate-200 transition-colors ${
                  editingId === student.id
                    ? 'bg-blue-50'
                    : 'hover:bg-slate-50'
                }`}
              >
                <td className="px-4 py-3 text-slate-900 font-medium">
                  {student.name}
                </td>
                <td className="px-4 py-3 text-slate-600">
                  <a
                    href={`mailto:${student.email}`}
                    className="text-blue-600 hover:underline"
                  >
                    {student.email}
                  </a>
                </td>
                <td className="px-4 py-3 text-slate-600">
                  {student.age} years
                </td>
                <td className="px-4 py-3">
                  <div className="flex justify-center gap-2">
                    <button
                      onClick={() => onEdit(student)}
                      className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                        editingId === student.id
                          ? 'bg-blue-600 text-white'
                          : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                      }`}
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteClick(student.id, student.name)}
                      className="px-3 py-1 rounded-lg text-sm font-medium bg-red-100 text-red-700 hover:bg-red-200 transition-colors"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Delete Confirmation Modal */}
      <DeleteConfirmationDialog
        isOpen={deleteModal.isOpen}
        studentName={deleteModal.studentName}
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
      />
    </>
  );
}
