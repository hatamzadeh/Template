import React from 'react';
import { motion } from 'framer-motion';

export interface ChartData {
  label: string;
  value: number;
  color?: string;
}

export interface ChartProps {
  data: ChartData[];
  type?: 'bar' | 'line' | 'pie' | 'area';
  title?: string;
  height?: number;
  showLegend?: boolean;
  className?: string;
}

export const Chart: React.FC<ChartProps> = ({
  data,
  type = 'bar',
  title,
  height = 300,
  showLegend = true,
  className = '',
}) => {
  const maxValue = Math.max(...data.map(item => item.value));
  const colors = [
    '#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6',
    '#06B6D4', '#84CC16', '#F97316', '#EC4899', '#6366F1'
  ];

  const getColor = (index: number, item: ChartData) => 
    item.color || colors[index % colors.length];

  const renderBarChart = () => (
    <div className="flex items-end justify-between h-full space-x-2 space-x-reverse">
      {data.map((item, index) => (
        <div key={index} className="flex flex-col items-center flex-1">
          <div
            className="w-full rounded-t transition-all duration-500 hover:opacity-80"
            style={{
              height: `${(item.value / maxValue) * 100}%`,
              backgroundColor: getColor(index, item),
              minHeight: '4px'
            }}
          />
          <span className="text-xs text-gray-600 dark:text-gray-400 mt-2 text-center">
            {item.label}
          </span>
        </div>
      ))}
    </div>
  );

  const renderLineChart = () => (
    <div className="relative h-full">
      <svg width="100%" height="100%" className="overflow-visible">
        <polyline
          fill="none"
          stroke="#3B82F6"
          strokeWidth="3"
          points={data.map((item, index) => {
            const x = (index / (data.length - 1)) * 100;
            const y = 100 - (item.value / maxValue) * 100;
            return `${x},${y}`;
          }).join(' ')}
        />
        {data.map((item, index) => {
          const x = (index / (data.length - 1)) * 100;
          const y = 100 - (item.value / maxValue) * 100;
          return (
            <circle
              key={index}
              cx={x}
              cy={y}
              r="4"
              fill="#3B82F6"
              className="hover:r-6 transition-all duration-200"
            />
          );
        })}
      </svg>
    </div>
  );

  const renderPieChart = () => {
    let cumulativePercentage = 0;
    const radius = 80;
    const centerX = 100;
    const centerY = 100;

    return (
      <div className="flex items-center justify-center h-full">
        <svg width="200" height="200" viewBox="0 0 200 200">
          {data.map((item, index) => {
            const percentage = (item.value / data.reduce((sum, d) => sum + d.value, 0)) * 100;
            const startAngle = (cumulativePercentage / 100) * 360;
            const endAngle = ((cumulativePercentage + percentage) / 100) * 360;
            
            const startAngleRad = (startAngle - 90) * (Math.PI / 180);
            const endAngleRad = (endAngle - 90) * (Math.PI / 180);
            
            const x1 = centerX + radius * Math.cos(startAngleRad);
            const y1 = centerY + radius * Math.sin(startAngleRad);
            const x2 = centerX + radius * Math.cos(endAngleRad);
            const y2 = centerY + radius * Math.sin(endAngleRad);
            
            const largeArcFlag = percentage > 50 ? 1 : 0;
            
            const pathData = [
              `M ${centerX} ${centerY}`,
              `L ${x1} ${y1}`,
              `A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2}`,
              'Z'
            ].join(' ');

            cumulativePercentage += percentage;

            return (
              <path
                key={index}
                d={pathData}
                fill={getColor(index, item)}
                className="hover:opacity-80 transition-opacity duration-200"
              />
            );
          })}
        </svg>
      </div>
    );
  };

  const renderAreaChart = () => (
    <div className="relative h-full">
      <svg width="100%" height="100%" className="overflow-visible">
        <defs>
          <linearGradient id="areaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.3"/>
            <stop offset="100%" stopColor="#3B82F6" stopOpacity="0"/>
          </linearGradient>
        </defs>
        <polygon
          fill="url(#areaGradient)"
          points={[
            `0,100`,
            ...data.map((item, index) => {
              const x = (index / (data.length - 1)) * 100;
              const y = 100 - (item.value / maxValue) * 100;
              return `${x},${y}`;
            }),
            `100,100`
          ].join(' ')}
        />
        <polyline
          fill="none"
          stroke="#3B82F6"
          strokeWidth="3"
          points={data.map((item, index) => {
            const x = (index / (data.length - 1)) * 100;
            const y = 100 - (item.value / maxValue) * 100;
            return `${x},${y}`;
          }).join(' ')}
        />
      </svg>
    </div>
  );

  const renderChart = () => {
    switch (type) {
      case 'line':
        return renderLineChart();
      case 'pie':
        return renderPieChart();
      case 'area':
        return renderAreaChart();
      default:
        return renderBarChart();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 ${className}`}
    >
      {title && (
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 text-right">
          {title}
        </h3>
      )}
      
      <div style={{ height: `${height}px` }} className="relative">
        {renderChart()}
      </div>

      {showLegend && type !== 'pie' && (
        <div className="mt-4 flex flex-wrap gap-4 justify-center">
          {data.map((item, index) => (
            <div key={index} className="flex items-center space-x-2 space-x-reverse">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: getColor(index, item) }}
              />
              <span className="text-sm text-gray-600 dark:text-gray-400">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      )}
    </motion.div>
  );
};
