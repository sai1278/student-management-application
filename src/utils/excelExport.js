import * as XLSX from 'xlsx';

export const exportToExcel = (students) => {
  // Prepare data for export
  const exportData = students.map((student) => ({
    Name: student.name,
    Email: student.email,
    Age: student.age,
  }));

  // Create workbook and worksheet
  const ws = XLSX.utils.json_to_sheet(exportData);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Students');

  // Set column widths
  ws['!cols'] = [
    { wch: 20 }, // Name
    { wch: 30 }, // Email
    { wch: 10 }, // Age
  ];

  // Generate file name with timestamp
  const fileName = `students_${new Date().toISOString().slice(0, 10)}.xlsx`;

  // Write file
  XLSX.writeFile(wb, fileName);
};
