'use client';

export function ExcelDownloadButton({ data }) {
  const downloadExcel = () => {
    if (data.length === 0) {
      alert('No data to export');
      return;
    }

    // Create CSV content
    const headers = ['Name', 'Email', 'Age'];
    const csvContent = [
      headers.join(','),
      ...data.map((student) =>
        [
          `"${student.name}"`,
          `"${student.email}"`,
          student.age,
        ].join(',')
      ),
    ].join('\n');

    // Create Blob
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);

    // Set filename with timestamp
    const timestamp = new Date().toISOString().split('T')[0];
    link.setAttribute('href', url);
    link.setAttribute('download', `students_${timestamp}.csv`);
    link.style.visibility = 'hidden';

    // Trigger download
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <button
      onClick={downloadExcel}
      className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition-colors"
    >
      <svg
        className="w-4 h-4"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 16v-4m0 0l-3 3m3-3l3 3M4 20h16a2 2 0 002-2V6a2 2 0 00-2-2H4a2 2 0 00-2 2v12a2 2 0 002 2z"
        />
      </svg>
      Export CSV
    </button>
  );
}
