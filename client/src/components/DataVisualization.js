import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { ChevronDown, ChevronUp, Table } from 'lucide-react';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82CA9D'];

function DataVisualization({ data, stats }) {
  const [selectedSheet, setSelectedSheet] = useState(stats.sheetNames[0]);
  const [showDataPreview, setShowDataPreview] = useState(false);

  // Prepare data for visualization
  const prepareChartData = (sheetData) => {
    if (!sheetData || sheetData.length === 0) return [];
    
    // Get numeric columns
    const numericColumns = Object.keys(sheetData[0]).filter(key => {
      return sheetData.some(row => !isNaN(parseFloat(row[key])) && isFinite(row[key]));
    });

    if (numericColumns.length === 0) return [];

    // Create chart data from first 10 rows
    return sheetData.slice(0, 10).map((row, index) => {
      const chartRow = { name: `Row ${index + 1}` };
      numericColumns.forEach(col => {
        chartRow[col] = parseFloat(row[col]) || 0;
      });
      return chartRow;
    });
  };

  // Prepare pie chart data for column distribution
  const preparePieData = (sheetData) => {
    if (!sheetData || sheetData.length === 0) return [];
    
    const columnCounts = {};
    Object.keys(sheetData[0]).forEach(key => {
      columnCounts[key] = sheetData.filter(row => row[key] && row[key].toString().trim() !== '').length;
    });

    return Object.entries(columnCounts).map(([name, value]) => ({ name, value }));
  };

  const currentSheetData = data[selectedSheet] || [];
  const chartData = prepareChartData(currentSheetData);
  const pieData = preparePieData(currentSheetData);

  return (
    <div className="bg-white rounded-lg shadow-sm border p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-900 flex items-center">
          <Table className="h-5 w-5 mr-2" />
          Data Visualization
        </h2>
        
        {/* Sheet Selector */}
        <select
          value={selectedSheet}
          onChange={(e) => setSelectedSheet(e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          {stats.sheetNames.map(sheetName => (
            <option key={sheetName} value={sheetName}>
              {sheetName}
            </option>
          ))}
        </select>
      </div>

      {currentSheetData.length > 0 ? (
        <div className="space-y-8">
          {/* Bar Chart */}
          {chartData.length > 0 && (
            <div>
              <h3 className="text-lg font-medium text-gray-800 mb-4">Numeric Data Overview</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    {Object.keys(chartData[0] || {}).filter(key => key !== 'name').map((key, index) => (
                      <Bar key={key} dataKey={key} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {/* Pie Chart */}
          {pieData.length > 0 && (
            <div>
              <h3 className="text-lg font-medium text-gray-800 mb-4">Data Completeness by Column</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {/* Data Preview */}
          <div>
            <button
              onClick={() => setShowDataPreview(!showDataPreview)}
              className="flex items-center text-lg font-medium text-gray-800 hover:text-indigo-600 transition-colors mb-4"
            >
              Data Preview
              {showDataPreview ? (
                <ChevronUp className="h-5 w-5 ml-2" />
              ) : (
                <ChevronDown className="h-5 w-5 ml-2" />
              )}
            </button>
            
            {showDataPreview && (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      {Object.keys(currentSheetData[0] || {}).map(header => (
                        <th
                          key={header}
                          className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                        >
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {currentSheetData.slice(0, 5).map((row, index) => (
                      <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                        {Object.values(row).map((cell, cellIndex) => (
                          <td key={cellIndex} className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {cell?.toString() || '-'}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
                {currentSheetData.length > 5 && (
                  <p className="text-sm text-gray-500 mt-2 text-center">
                    Showing first 5 rows of {currentSheetData.length} total rows
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="text-center py-8">
          <p className="text-gray-500">No data available for this sheet</p>
        </div>
      )}
    </div>
  );
}

export default DataVisualization;