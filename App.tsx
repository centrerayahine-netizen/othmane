
import React, { useState, useCallback } from 'react';
import DataInput from './components/DataInput';
import Chart from './components/Chart';
import AnalysisDisplay from './components/AnalysisDisplay';
import { analyzeDataWithGemini } from './services/geminiService';
import type { DataPoint } from './types';

const App: React.FC = () => {
  const [dataPoints, setDataPoints] = useState<DataPoint[]>([
    { id: '1', domain: 'الربع الأول', evaluation: 65 },
    { id: '2', domain: 'الربع الثاني', evaluation: 78 },
    { id: '3', domain: 'الربع الثالث', evaluation: 72 },
    { id: '4', domain: 'الربع الرابع', evaluation: 85 },
  ]);
  const [analysis, setAnalysis] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    setAnalysis('');
    try {
      const result = await analyzeDataWithGemini(dataPoints);
      setAnalysis(result);
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred.");
    } finally {
      setIsLoading(false);
    }
  }, [dataPoints]);

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 p-4 sm:p-6 lg:p-8 font-[sans-serif]">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-10">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-800 dark:text-white">
            محلل المنحنيات البيانية
          </h1>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            أدخل نقاط بياناتك، وسنقوم برسم المنحنى وتحليل التغيرات والاتجاهات باستخدام الذكاء الاصطناعي.
          </p>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="flex flex-col gap-8">
            <section className="h-[450px]">
              <DataInput dataPoints={dataPoints} setDataPoints={setDataPoints} />
            </section>
            <section>
              <button
                onClick={handleAnalyze}
                disabled={isLoading || dataPoints.length < 2}
                className="w-full bg-indigo-600 text-white font-bold py-3 px-6 rounded-lg text-lg hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-500 focus:ring-opacity-50 transition-all duration-300 ease-in-out disabled:bg-gray-400 disabled:cursor-not-allowed disabled:dark:bg-gray-600 transform hover:scale-105 disabled:transform-none"
              >
                {isLoading ? '...جاري التحليل' : 'تحليل البيانات'}
              </button>
            </section>
            <section className="lg:hidden h-[450px]">
                <AnalysisDisplay analysis={analysis} isLoading={isLoading} error={error} />
            </section>
          </div>
          <div className="flex flex-col gap-8">
            <section className="h-[450px]">
                <Chart data={dataPoints} />
            </section>
             <section className="hidden lg:block h-[450px]">
                <AnalysisDisplay analysis={analysis} isLoading={isLoading} error={error} />
            </section>
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
