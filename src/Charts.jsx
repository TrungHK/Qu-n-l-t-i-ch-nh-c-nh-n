import React from 'react';
import { 
  PieChart, Pie, Cell, 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, Legend, LabelList
} from 'recharts';

export const ChartsRow = ({ categoryData, weeklyData }) => {
  // Tính tổng để lấy phần trăm
  const totalExpense = categoryData?.reduce((acc, curr) => acc + Number(curr.amount), 0) || 1;

  const isNoData = !categoryData || categoryData.length === 0;

  const pieData = !isNoData 
    ? categoryData.map(item => ({
        name: item.name,
        value: Math.round((Number(item.amount) / totalExpense) * 100),
        color: item.color || '#3b82f6'
      })) 
    : [{ name: 'Chưa có chi tiêu trong tháng này', value: 100, color: '#e2e8f0' }];

  const barData = weeklyData || [
    { name: 'Tuần 1', value: 0, fill: '#f43f5e' },
    { name: 'Tuần 2', value: 0, fill: '#3b82f6' },
    { name: 'Tuần 3', value: 0, fill: '#10b981' },
    { name: 'Tuần 4', value: 0, fill: '#8b5cf6' },
  ];

  const customTooltipStyle = {
    background: 'rgba(255, 255, 255, 0.95)',
    border: 'none',
    borderRadius: '12px',
    boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)',
    fontWeight: '500',
    padding: '8px 12px'
  };

  const RADIAN = Math.PI / 180;
  const renderPieLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent, index }) => {
    if (isNoData) return null;
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);
    return (
      <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize={11} fontWeight="bold">
        {`${pieData[index].value}%`}
      </text>
    );
  };

  return (
    <div className="charts-row">
      <div className="glass-card chart-card">
        <div className="chart-title">Phân bổ Chi tiêu</div>
        <div className="chart-content" style={{ height: '260px', position: 'relative' }}>
          {isNoData ? (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: '12px' }}>
              <svg width="120" height="120" viewBox="0 0 120 120">
                <circle cx="60" cy="60" r="45" fill="none" stroke="#e2e8f0" strokeWidth="20" opacity="0.6" />
              </svg>
              <span style={{ color: '#94a3b8', fontSize: '0.9rem', fontWeight: 500 }}>Chưa có chi tiêu trong tháng này</span>
            </div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                <Pie
                  data={pieData}
                  cx="40%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={85}
                  paddingAngle={4}
                  dataKey="value"
                  stroke="none"
                  cornerRadius={6}
                  labelLine={false}
                  label={renderPieLabel}
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={customTooltipStyle} itemStyle={{color: '#1e293b'}} formatter={(value) => `${value}%`} />
                <Legend 
                   layout="vertical" 
                   verticalAlign="middle" 
                   align="right" 
                   iconType="circle"
                   wrapperStyle={{ fontSize: '0.85rem', color: '#64748b', fontWeight: 500, lineHeight: '2' }}
                />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      <div className="glass-card chart-card">
        <div className="chart-title">Thống kê chi tiêu theo tuần</div>
        <div className="chart-content" style={{ height: '260px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={barData}
              margin={{ top: 20, right: 20, left: 10, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="name" tick={{fontSize: '0.85rem', fill: '#64748b'}} axisLine={false} tickLine={false} dy={10} />
              <YAxis tick={{fontSize: '0.85rem', fill: '#64748b'}} width={80} axisLine={false} tickLine={false} tickFormatter={(tick) => tick.toLocaleString('vi-VN')} />
              <Tooltip cursor={{fill: 'rgba(226, 232, 240, 0.4)'}} contentStyle={customTooltipStyle} formatter={(value) => new Intl.NumberFormat('vi-VN').format(value) + ' VNĐ'} />
              <Bar dataKey="value" radius={6} barSize={40}>
                <LabelList dataKey="value" position="top" fill="#64748b" fontSize={11} fontWeight={600} formatter={(v) => { if(v>=1000000) return (v/1000000).toFixed(1)+'M'; if(v>=1000) return Math.round(v/1000)+'k'; return v; }} />
                {barData.map((entry, index) => (
                   <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export const TrendLineChart = () => {
    const lineData = [];
    let balance = 500;
    let savings = 600;
    const days = [1, 3, 5, 7, 9, 10, 12, 13, 14, 15, 17, 19, 21];
    
    for (let i = 0; i < days.length; i++) {
        balance += Math.random() * 800 + 200;
        savings += Math.random() * 600 + 100;
        if (i===7) balance -= 1000;

        lineData.push({
            day: days[i].toString(),
            Balance: Math.round(balance),
            Savings: Math.round(savings)
        });
    }

    return (
        <div className="glass-card" style={{ minHeight: '320px', paddingRight: '24px' }}>
          <div className="chart-title">Xu hướng Số dư & Tiết kiệm</div>
          <div className="chart-content" style={{ height: '320px', marginTop: '20px' }}>
             <ResponsiveContainer width="100%" height="100%">
               <LineChart
                 data={lineData}
                 margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
               >
                 <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                 <XAxis dataKey="day" tick={{fontSize: '0.85rem', fill: '#64748b'}} axisLine={false} tickLine={false} dy={10} />
                 <YAxis tick={{fontSize: '0.85rem', fill: '#64748b'}} axisLine={false} tickLine={false} width={70} tickFormatter={(tick) => tick.toLocaleString('vi-VN')} />
                 <Tooltip 
                    contentStyle={{background: 'rgba(255, 255, 255, 0.95)', border: 'none', borderRadius: '12px', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)'}} 
                    formatter={(value) => value.toLocaleString('vi-VN')} 
                 />
                 <Legend iconType="circle" iconSize={8} wrapperStyle={{fontSize: "0.9rem", color: "#64748b", paddingBottom: "10px"}} verticalAlign="top" height={40} />
                 
                 {/* Thêm hiệu ứng đổ bóng cho các đường dây bằng bộ lọc SVG */}
                 <defs>
                   <filter id="shadowBalance" height="200%">
                     <feDropShadow dx="0" dy="8" stdDeviation="5" floodColor="#3b82f6" floodOpacity="0.2"/>
                   </filter>
                   <filter id="shadowSavings" height="200%">
                     <feDropShadow dx="0" dy="8" stdDeviation="5" floodColor="#10b981" floodOpacity="0.2"/>
                   </filter>
                 </defs>

                 <Line type="smooth" dataKey="Balance" stroke="#3b82f6" strokeWidth={3} dot={false} activeDot={{ r: 6, strokeWidth: 0, fill: '#3b82f6' }} filter="url(#shadowBalance)" />
                 <Line type="smooth" dataKey="Savings" stroke="#10b981" strokeWidth={3} dot={false} activeDot={{ r: 6, strokeWidth: 0, fill: '#10b981' }} filter="url(#shadowSavings)" />
               </LineChart>
             </ResponsiveContainer>
          </div>
        </div>
    );
};
