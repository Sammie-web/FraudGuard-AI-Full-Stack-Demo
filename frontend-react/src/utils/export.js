import Papa from 'papaparse';
import { jsPDF } from 'jspdf';
import 'jspdf-autotable';

export const exportToCSV = (data, filename) => {
  const csv = Papa.unparse(data);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.setAttribute('download', `${filename}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const exportToPDF = (data, columns, filename, title = "FraudGuard AI — Confidential Report") => {
  const doc = new jsPDF();
  
  // Header
  doc.setFontSize(16);
  doc.text(title, 14, 22);
  doc.setFontSize(10);
  doc.setTextColor(100);
  doc.text(`Generated on: ${new Date().toLocaleString()}`, 14, 30);

  // Table
  const rows = data.map(item => columns.map(col => item[col.key]));
  const head = [columns.map(col => col.label)];

  doc.autoTable({
    startY: 36,
    head: head,
    body: rows,
    theme: 'grid',
    styles: { fontSize: 8 },
    headStyles: { fillColor: [15, 23, 42] } // matching slate-900 background
  });

  doc.save(`${filename}.pdf`);
};
