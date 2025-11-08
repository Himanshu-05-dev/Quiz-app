import React, { useRef } from 'react';
import { Download, Award } from 'lucide-react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

const CertificateGenerator = ({ score, total, subject, selectedClass, difficulty, onClose }) => {
  const certificateRef = useRef();
  const percentage = ((score / total) * 100).toFixed(0);
  const date = new Date().toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  const downloadCertificate = async () => {
    const element = certificateRef.current;
    const canvas = await html2canvas(element, {
      scale: 2,
      backgroundColor: '#ffffff'
    });

    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF({
      orientation: 'landscape',
      unit: 'px',
      format: [canvas.width, canvas.height]
    });

    pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
    pdf.save(`Quiz-Certificate-${subject}-${date}.pdf`);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-2xl max-w-4xl w-full p-6">
        <div 
          ref={certificateRef}
          className="bg-gradient-to-br from-indigo-50 to-purple-50 p-12 rounded-lg border-8 border-double border-indigo-600"
        >
          <div className="text-center">
            <Award className="w-24 h-24 text-yellow-500 mx-auto mb-6" />
            
            <h1 className="text-5xl font-bold text-indigo-900 mb-4">
              Certificate of Achievement
            </h1>
            
            <p className="text-xl text-gray-700 mb-8">
              This is to certify that
            </p>
            
            <h2 className="text-4xl font-bold text-indigo-600 mb-8">
              Quiz Master
            </h2>
            
            <p className="text-lg text-gray-700 mb-4">
              has successfully completed the <span className="font-semibold">{subject}</span> quiz
            </p>
            <p className="text-lg text-gray-700 mb-4">
              for <span className="font-semibold">Class {selectedClass}</span> with a score of
            </p>
            
            <div className="text-6xl font-bold text-indigo-600 mb-8">
              {percentage}%
            </div>
            
            <div className="flex justify-between items-end mt-12">
              <div>
                <p className="text-sm text-gray-600">Date</p>
                <p className="font-semibold text-gray-800">{date}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Difficulty</p>
                <p className="font-semibold text-gray-800 uppercase">{difficulty}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Score</p>
                <p className="font-semibold text-gray-800">{score}/{total}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <button
            onClick={downloadCertificate}
            className="flex-1 bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition-colors font-semibold flex items-center justify-center gap-2"
          >
            <Download className="w-5 h-5" />
            Download PDF
          </button>
          <button
            onClick={onClose}
            className="flex-1 bg-gray-200 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-300 transition-colors font-semibold"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default CertificateGenerator;