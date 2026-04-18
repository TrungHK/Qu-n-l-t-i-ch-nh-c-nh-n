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
import Login from './Login';
import Transactions from './Transactions';
import Reports from './Reports';

function App() {
  const [animate, setAnimate] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState(() => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
  });
  const [dashboardData, setDashboardData] = useState({
    totalIncome: 0,
    totalExpense: 0,
    currentBalance: 0,
    expenseByCat: []
  });

  const checkAuthAndFetchData = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      setIsAuthenticated(false);
      return;
    }
    
    setIsAuthenticated(true);
    try {
      const [year, month] = selectedMonth.split('-');
      const res = await fetch(`http://localhost:5000/api/dashboard/summary?month=${month}&year=${year}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setDashboardData(data);
      } else {
        // Token hết hạn hoặc không hợp lệ
        localStorage.removeItem('token');
        setIsAuthenticated(false);
      }
    } catch (err) {
      console.error('Không thể kết nối đến backend', err);
    }
  };

  const handleTransactionAdded = (dateString) => {
    if (dateString) {
      const newMonth = dateString.substring(0, 7); // Vd: "2026-04"
      if (newMonth !== selectedMonth) {
        setSelectedMonth(newMonth); // Cập nhật state (tự động trigger useEffect phía dưới)
      } else {
        checkAuthAndFetchData();
      }
    } else {
      checkAuthAndFetchData();
    }
  };

  useEffect(() => {
    setAnimate(true);
  }, []);

  useEffect(() => {
    checkAuthAndFetchData();
  }, [selectedMonth]);

  const handleLogout = (e) => {
    e.preventDefault();
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setIsAuthenticated(false);
  };

  if (!isAuthenticated) {
    return <Login onLoginSuccess={checkAuthAndFetchData} />;
  }

  const user = JSON.parse(localStorage.getItem('user') || '{"name": "User"}');

  return (
    <div className="app-container">
      {/* Thanh điều hướng bên trái */}
      <aside className="sidebar">
        <div className="sidebar-logo">
          <Component size={32} color="#60a5fa" />
          <span>FinApp</span>
        </div>
        
        <nav className="sidebar-menu">
          <a href="#" className={`menu-item ${activeTab === 'overview' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); setActiveTab('overview'); }}>
            <LayoutDashboard size={20} />
            <span>Tổng quan</span>
          </a>
          <a href="#" className={`menu-item ${activeTab === 'transactions' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); setActiveTab('transactions'); }}>
            <Wallet size={20} />
            <span>Giao dịch</span>
          </a>
          <a href="#" className={`menu-item ${activeTab === 'reports' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); setActiveTab('reports'); }}>
            <PieChartIcon size={20} />
            <span>Báo cáo</span>
          </a>
          <a href="#" className="menu-item" style={{ marginTop: 'auto' }}>
            <Settings size={20} />
            <span>Cài đặt</span>
          </a>
          <a href="#" className="menu-item" onClick={handleLogout}>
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
            {activeTab === 'overview' ? 'Báo cáo Tổng quan' : activeTab === 'transactions' ? 'Quản lý Giao dịch' : activeTab === 'reports' ? 'Báo cáo Chi tiết' : 'FinApp'}
          </div>
          
          <div className="header-right">
            <div className="balance-indicator">
              <span className="balance-label">Số dư hiện tại</span>
              <span className="balance-amount">{new Intl.NumberFormat('vi-VN').format(dashboardData.currentBalance)} VNĐ</span>
            </div>
            <div className="user-profile">
              <div className="user-avatar">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>{user.name}</div>
              <Bell size={18} color="#64748b" style={{ marginLeft: '8px' }} />
            </div>
          </div>
        </header>

        {/* Nội dung bảng điều khiển */}
        {activeTab === 'overview' ? (
          <div className="dashboard-grid">
            {/* Cột trái - Lịch */}
            <div className="dashboard-left animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <CalendarWidget selectedMonth={selectedMonth} setSelectedMonth={setSelectedMonth} transactionDays={dashboardData.transactionDays} monthlyTransactions={dashboardData.recentTransactions} />
            </div>

            {/* Cột phải - Thống kê & Biểu đồ */}
            <div className="dashboard-right">
              <div className="animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                <SummaryStats 
                   totalIncome={dashboardData.totalIncome} 
                   totalExpense={dashboardData.totalExpense} 
                   currentBalance={dashboardData.currentBalance} 
                />
              </div>
              
              <div className="animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                <ChartsRow categoryData={dashboardData.expenseByCat} weeklyData={dashboardData.weeklyData} />
              </div>
            </div>
          </div>
        ) : activeTab === 'transactions' ? (
          <Transactions onTransactionAdded={handleTransactionAdded} />
        ) : activeTab === 'reports' ? (
          <Reports />
        ) : (
          <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-secondary)' }}>
            <Component size={48} style={{ opacity: 0.2, marginBottom: '20px' }} />
            <p>Tính năng đang phát triển...</p>
          </div>
        )}
      </main>

      {/* Trợ lý FinBot */}
      <FinBot dashboardData={dashboardData} />
    </div>
  );
}

export default App;
