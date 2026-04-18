import React from 'react';
import { ArrowDownToLine, ArrowUpRight, TrendingUp } from 'lucide-react';

const SummaryStats = ({ totalIncome, totalExpense, currentBalance }) => {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('vi-VN').format(amount || 0) + ' VNĐ';
  };
  
  const savingsRate = totalIncome > 0 ? Math.round(((totalIncome - totalExpense) / totalIncome) * 100) : 0;

  return (
    <div className="summary-cards-wrapper">
      <div className="glass-card stat-card">
        <div className="stat-icon-wrapper" style={{ background: 'var(--gradient-income)', boxShadow: '0 8px 20px -5px rgba(16, 185, 129, 0.4)' }}>
          <ArrowDownToLine size={28} />
        </div>
        <div className="stat-info">
          <div className="stat-title">Tổng Thu</div>
          <div className="stat-value" style={{fontSize: '1.2rem'}}>{formatCurrency(totalIncome)}</div>
        </div>
      </div>
      
      <div className="glass-card stat-card">
        <div className="stat-icon-wrapper" style={{ background: 'var(--gradient-expense)', boxShadow: '0 8px 20px -5px rgba(244, 63, 94, 0.4)' }}>
          <ArrowUpRight size={28} />
        </div>
        <div className="stat-info">
          <div className="stat-title">Tổng Chi</div>
          <div className="stat-value" style={{fontSize: '1.2rem'}}>{formatCurrency(totalExpense)}</div>
        </div>
      </div>
      
      <div className="glass-card stat-card">
        <div className="stat-icon-wrapper" style={{ background: 'var(--gradient-savings)', boxShadow: '0 8px 20px -5px rgba(59, 130, 246, 0.4)' }}>
          <TrendingUp size={28} />
        </div>
        <div className="stat-info">
          <div className="stat-title">Tỷ lệ Tiết kiệm</div>
          <div className="stat-value">{savingsRate}%</div>
        </div>
      </div>
    </div>
  );
};

export default SummaryStats;
