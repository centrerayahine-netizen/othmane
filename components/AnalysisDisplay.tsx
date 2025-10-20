import React from 'react';

interface AnalysisDisplayProps {
  analysis: string;
  isLoading: boolean;
  error: string | null;
}

const LoadingSpinner: React.FC = () => (
    <div className="flex flex-col items-center justify-center space-y-2">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
        <p className="text-gray-500 dark:text-gray-400">...جاري التحليل</p>
    </div>
);


const AnalysisDisplay: React.FC<AnalysisDisplayProps> = ({ analysis, isLoading, error }) => {
  const formatAnalysis = (text: string) => {
    return text
      .split('\n')
      .map((line, index) => {
        if (line.startsWith('**') && line.endsWith('**')) {
          // Fix: Use `replace` with a global regex for wider compatibility instead of `replaceAll`.
          return <h3 key={index} className="text-lg font-semibold text-gray-800 dark:text-gray-200 mt-3 mb-1">{line.replace(/\*\*/g, '')}</h3>;
        }
        if (line.match(/^\d\.\s/)) {
            return <p key={index} className="text-gray-600 dark:text-gray-300 my-1 pr-4">{line}</p>;
        }
        return <p key={index} className="text-gray-600 dark:text-gray-300 my-1">{line}</p>;
      });
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg w-full h-full flex flex-col">
       <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">تحليل التغيرات</h2>
       <div className="flex-grow overflow-y-auto pr-2 text-base leading-relaxed">
        {isLoading && <LoadingSpinner />}
        {error && <p className="text-red-500 dark:text-red-400">{error}</p>}
        {!isLoading && !error && analysis && <div>{formatAnalysis(analysis)}</div>}
        {!isLoading && !error && !analysis && (
            <div className="flex items-center justify-center h-full">
                <p className="text-gray-500 dark:text-gray-400">اضغط على زر "تحليل البيانات" للحصول على رؤى.</p>
            </div>
        )}
       </div>
    </div>
  );
};

export default AnalysisDisplay;
