
import React from 'react';
import type { DataPoint } from '../types';

interface DataInputProps {
  dataPoints: DataPoint[];
  setDataPoints: React.Dispatch<React.SetStateAction<DataPoint[]>>;
}

const PlusIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
  </svg>
);

const TrashIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
  </svg>
);


const DataInput: React.FC<DataInputProps> = ({ dataPoints, setDataPoints }) => {
  const handleAddPoint = () => {
    setDataPoints([...dataPoints, { id: crypto.randomUUID(), domain: '', evaluation: 0 }]);
  };

  const handleUpdatePoint = (id: string, field: 'domain' | 'evaluation', value: string | number) => {
    setDataPoints(dataPoints.map(p => p.id === id ? { ...p, [field]: value } : p));
  };

  const handleDeletePoint = (id: string) => {
    setDataPoints(dataPoints.filter(p => p.id !== id));
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg w-full h-full flex flex-col">
      <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">إدخال البيانات</h2>
      <div className="flex-grow overflow-y-auto pr-2">
        <div className="space-y-4">
          {dataPoints.map((point, index) => (
            <div key={point.id} className="grid grid-cols-12 gap-3 items-center animate-fade-in">
              <span className="col-span-1 text-gray-500 dark:text-gray-400 font-medium">{index + 1}</span>
              <div className="col-span-5">
                <label htmlFor={`domain-${point.id}`} className="sr-only">المجال</label>
                <input
                  id={`domain-${point.id}`}
                  type="text"
                  placeholder="مثال: الشهر الأول"
                  value={point.domain}
                  onChange={(e) => handleUpdatePoint(point.id, 'domain', e.target.value)}
                  className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 dark:text-gray-200"
                />
              </div>
              <div className="col-span-5">
                <label htmlFor={`evaluation-${point.id}`} className="sr-only">التقييم</label>
                <input
                  id={`evaluation-${point.id}`}
                  type="number"
                  placeholder="التقييم"
                  value={point.evaluation}
                  onChange={(e) => handleUpdatePoint(point.id, 'evaluation', Number(e.target.value))}
                  className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 dark:text-gray-200"
                />
              </div>
              <div className="col-span-1">
                <button
                  onClick={() => handleDeletePoint(point.id)}
                  className="p-2 text-gray-500 hover:text-red-600 dark:hover:text-red-400 transition-colors duration-200"
                  aria-label="حذف النقطة"
                >
                  <TrashIcon className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      <button
        onClick={handleAddPoint}
        className="mt-6 flex items-center justify-center w-full bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-75 transition-transform duration-200 transform hover:scale-105"
      >
        <PlusIcon className="w-5 h-5 ml-2" />
        إضافة نقطة جديدة
      </button>
    </div>
  );
};

export default DataInput;
