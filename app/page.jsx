'use client';

import { useState } from 'react';
import StudentForm from '@/components/StudentForm';
import StudentTable from '@/components/StudentTable';
import { ExcelDownloadButton } from '@/components/ExcelDownloadButton';

export default function Home() {
  const [students, setStudents] = useState([
    {
      id: 1,
      name: 'Rohit Gupta',
      email: 'rohitgupta1938@gmail.com',
      age: 20,
    },
    {
      id: 2,
      name: 'Amit',
      email: 'amitgupta1938@gmail.com',
      age: 22,
    },
    {
      id: 3,
      name: 'Amrita',
      email: 'amrita@gmail.com',
      age: 21,
    },
  ]);

  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  // Simulate loading state
  const simulateLoading = async (callback) => {
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    callback();
    setLoading(false);
  };

  const addStudent = (studentData) => {
    simulateLoading(() => {
      const newStudent = {
        id: Math.max(...students.map((s) => s.id), 0) + 1,
        ...studentData,
      };
      setStudents([...students, newStudent]);
      setEditingId(null);
    });
  };

  const updateStudent = (id, studentData) => {
    simulateLoading(() => {
      setStudents(
        students.map((student) =>
          student.id === id ? { ...student, ...studentData } : student
        )
      );
      setEditingId(null);
    });
  };

  const deleteStudent = (id) => {
    simulateLoading(() => {
      setStudents(students.filter((student) => student.id !== id));
    });
  };

  const handleEdit = (student) => {
    setEditingId(student.id);
  };

  const handleCancel = () => {
    setEditingId(null);
  };

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-linear-to-br from-slate-50 to-slate-100 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">
            Students Table
          </h1>
          <p className="text-slate-600">
            Manage, add, edit, and delete student records
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Form Section */}
          <div className="lg:col-span-1">
            <StudentForm
              onAddStudent={addStudent}
              onUpdateStudent={updateStudent}
              editingStudent={editingId ? students.find((s) => s.id === editingId) : null}
              onCancel={handleCancel}
              loading={loading}
            />
          </div>

          {/* Table Section */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md p-6">
              {/* Search and Export */}
              <div className="mb-6 flex flex-col sm:flex-row gap-4 justify-between">
                <input
                  type="text"
                  placeholder="Search by name or email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="flex-1 px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <ExcelDownloadButton data={filteredStudents} />
              </div>

              {/* Loading State */}
              {loading && (
                <div className="flex items-center justify-center py-8">
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-8 h-8 border-4 border-slate-300 border-t-blue-500 rounded-full animate-spin"></div>
                    <p className="text-slate-600">Processing...</p>
                  </div>
                </div>
              )}

              {!loading && (
                <StudentTable
                  students={filteredStudents}
                  onEdit={handleEdit}
                  onDelete={deleteStudent}
                  editingId={editingId}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
