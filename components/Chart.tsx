
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { DataPoint } from '../types';

interface ChartProps {
  data: DataPoint[];
}

const CustomTooltip: React.FC<any> = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white dark:bg-gray-800 p-3 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg">
        <p className="font-bold text-gray-800 dark:text-white">{`المجال: ${label}`}</p>
        <p className="text-blue-600 dark:text-blue-400">{`التقييم: ${payload[0].value}`}</p>
      </div>
    );
  }

  return null;
};

const Chart: React.FC<ChartProps> = ({ data }) => {
  const chartData = data.filter(p => p.domain.trim() !== '');

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg w-full h-full flex flex-col">
       <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">المنحنى البياني</h2>
      <div className="flex-grow">
      {chartData.length > 0 ? (
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={chartData}
            margin={{
              top: 5,
              right: 20,
              left: -10,
              bottom: 5,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#4A5568" />
            <XAxis dataKey="domain" tick={{ fill: '#A0AEC0' }} />
            <YAxis tick={{ fill: '#A0AEC0' }} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ color: '#E2E8F0' }} />
            <Line type="monotone" dataKey="evaluation" name="التقييم" stroke="#4F46E5" strokeWidth={3} dot={{ r: 6, fill: '#4F46E5' }} activeDot={{ r: 8, stroke: '#818CF8' }} />
          </LineChart>
        </ResponsiveContainer>
      ) : (
        <div className="flex items-center justify-center h-full text-gray-500 dark:text-gray-400">
            <p>أضف بعض البيانات لرسم المنحنى البياني.</p>
        </div>
      )}
      </div>
    </div>
  );
};

export default Chart;
