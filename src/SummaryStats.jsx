import React from 'react';
import { ArrowDownToLine, ArrowUpRight, TrendingUp } from 'lucide-react';

const SummaryStats = () => {
  return (
    <div className="summary-cards-wrapper">
      <div className="glass-card stat-card">
        <div className="stat-icon-wrapper" style={{ background: 'var(--gradient-income)', boxShadow: '0 8px 20px -5px rgba(16, 185, 129, 0.4)' }}>
          <ArrowDownToLine size={28} />
        </div>
        <div className="stat-info">
          <div className="stat-title">Tổng Thu</div>
          <div className="stat-value">10.5M</div>
        </div>
      </div>
      
      <div className="glass-card stat-card">
        <div className="stat-icon-wrapper" style={{ background: 'var(--gradient-expense)', boxShadow: '0 8px 20px -5px rgba(244, 63, 94, 0.4)' }}>
          <ArrowUpRight size={28} />
        </div>
        <div className="stat-info">
          <div className="stat-title">Tổng Chi</div>
          <div className="stat-value">2.0M</div>
        </div>
      </div>
      
      <div className="glass-card stat-card">
        <div className="stat-icon-wrapper" style={{ background: 'var(--gradient-savings)', boxShadow: '0 8px 20px -5px rgba(59, 130, 246, 0.4)' }}>
          <TrendingUp size={28} />
        </div>
        <div className="stat-info">
          <div className="stat-title">Tỷ lệ Tiết kiệm</div>
          <div className="stat-value">81%</div>
        </div>
      </div>
    </div>
  );
};

export default SummaryStats;
