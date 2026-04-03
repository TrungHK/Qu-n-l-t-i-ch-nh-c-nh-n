import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Wallet, 
  PieChart as PieChartIcon, 
  Settings, 
  LogOut,
  Bell,
  Search,
  Component
} from 'lucide-react';
import './App.css';
import CalendarWidget from './CalendarWidget';
import SummaryStats from './SummaryStats';
import { ChartsRow } from './Charts';
import FinBot from './FinBot';

function App() {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(true);
  }, []);

  return (
    <div className="app-container">
      {/* Thanh điều hướng bên trái */}
      <aside className="sidebar">
        <div className="sidebar-logo">
          <Component size={32} color="#60a5fa" />
          <span>FinApp</span>
        </div>
        
        <nav className="sidebar-menu">
          <a href="#" className="menu-item active">
            <LayoutDashboard size={20} />
            <span>Tổng quan</span>
          </a>
          <a href="#" className="menu-item">
            <Wallet size={20} />
            <span>Giao dịch</span>
          </a>
          <a href="#" className="menu-item">
            <PieChartIcon size={20} />
            <span>Báo cáo</span>
          </a>
          <a href="#" className="menu-item" style={{ marginTop: 'auto' }}>
            <Settings size={20} />
            <span>Cài đặt</span>
          </a>
          <a href="#" className="menu-item">
            <LogOut size={20} />
            <span>Đăng xuất</span>
          </a>
        </nav>
      </aside>

      {/* Khu vực hiển thị chính */}
      <main className="main-area scrollbar-hide">
        {/* Tiêu đề trên cùng */}
        <header className="top-header animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          <div className="page-title">
            Báo cáo Tổng quan
            <div style={{ fontSize: '1rem', color: '#64748b', fontWeight: '500', marginTop: '4px' }}>
              Tháng 03, 2026
            </div>
          </div>
          
          <div className="header-right">
            <div className="balance-indicator">
              <span className="balance-label">Số dư hiện tại</span>
              <span className="balance-amount">8.500.000 VNĐ</span>
            </div>
            <div className="user-profile">
              <div className="user-avatar">
                D
              </div>
              <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>Doan</div>
              <Bell size={18} color="#64748b" style={{ marginLeft: '8px' }} />
            </div>
          </div>
        </header>

        {/* Nội dung bảng điều khiển */}
        <div className="dashboard-grid">
          {/* Cột trái - Lịch */}
          <div className="dashboard-left animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <CalendarWidget />
          </div>

          {/* Cột phải - Thống kê & Biểu đồ */}
          <div className="dashboard-right">
            <div className="animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
              <SummaryStats />
            </div>
            
            <div className="animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              <ChartsRow />
            </div>
          </div>
        </div>
      </main>

      {/* Trợ lý FinBot */}
      <FinBot />
    </div>
  );
}

export default App;
