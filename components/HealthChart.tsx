
import React from 'react';
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer,
  Tooltip
} from 'recharts';

interface HealthChartProps {
  score: number;
}

const HealthChart: React.FC<HealthChartProps> = ({ score }) => {
  const data = [
    { name: 'Health', value: score },
    { name: 'Technical Debt', value: 100 - score },
  ];

  const COLORS = ['#4f46e5', '#f1f5f9'];

  return (
    <div className="h-48 w-48 relative">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={80}
            paddingAngle={5}
            dataKey="value"
            stroke="none"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <span className="text-3xl font-bold text-indigo-600">{score}%</span>
        <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">Health</span>
      </div>
    </div>
  );
};

export default HealthChart;
