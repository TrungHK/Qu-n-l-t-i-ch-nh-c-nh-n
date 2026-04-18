import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Calendar } from 'lucide-react';

const CalendarWidget = ({ selectedMonth, setSelectedMonth, transactionDays = [], monthlyTransactions = [] }) => {
  const formatCurrency = (amount) => new Intl.NumberFormat('vi-VN').format(amount) + ' VNĐ';
  const daysOfWeek = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
  
  const [showPicker, setShowPicker] = useState(false);
  const [pickerYear, setPickerYear] = useState(parseInt((selectedMonth || '2026-03').split('-')[0], 10));
  
  const [yearStr, monthStr] = (selectedMonth || '2026-03').split('-');
  const year = parseInt(yearStr, 10);
  const month = parseInt(monthStr, 10);

  const handlePrevMonth = () => {
    let newM = month - 1;
    let newY = year;
    if (newM < 1) { newM = 12; newY--; }
    if(setSelectedMonth) setSelectedMonth(`${newY}-${String(newM).padStart(2, '0')}`);
  };
  
  const handleNextMonth = () => {
    let newM = month + 1;
    let newY = year;
    if (newM > 12) { newM = 1; newY++; }
    if(setSelectedMonth) setSelectedMonth(`${newY}-${String(newM).padStart(2, '0')}`);
  };
  
  const daysInMonth = new Date(year, month, 0).getDate();
  const firstDayIndex = new Date(year, month - 1, 1).getDay();
  const startDay = firstDayIndex === 0 ? 6 : firstDayIndex - 1;

  const daysPrevMonth = new Date(year, month - 1, 0).getDate();
  
  const days = [];
  
  for (let i = startDay - 1; i >= 0; i--) {
    days.push({ num: daysPrevMonth - i, otherMonth: true });
  }
  
  const today = new Date();
  const isCurrentMonth = today.getFullYear() === year && (today.getMonth() + 1) === month;

  const [selectedDay, setSelectedDay] = useState(isCurrentMonth ? today.getDate() : 1);

  useEffect(() => {
    setSelectedDay(isCurrentMonth ? today.getDate() : 1);
  }, [isCurrentMonth]);
  
  for (let i = 1; i <= daysInMonth; i++) {
    days.push({ 
      num: i, 
      event: transactionDays.includes(i),
      active: i === selectedDay
    });
  }
  
  const remainingCells = 42 - days.length;
  for (let i = 1; i <= remainingCells; i++) {
    days.push({ num: i, otherMonth: true });
  }

  return (
    <div className="glass-card calendar-widget">
      <div className="chart-title" style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '32px' }}>
        <Calendar size={20} color="var(--accent-blue)" /> Lịch Chi Tiêu
      </div>
      
      <div className="calendar-header" style={{ marginBottom: '24px', fontSize: '1.05rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <button onClick={handlePrevMonth} className="nav-btn" style={{ padding: '8px', borderRadius: '50%', background: '#f1f5f9', color: '#475569' }}><ChevronLeft size={18} /></button>
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span 
            onClick={() => { setShowPicker(!showPicker); setPickerYear(year); }}
            style={{ fontWeight: '700', color: 'var(--text-dark)', cursor: 'pointer', padding: '6px 12px', borderRadius: '8px', transition: 'background 0.2s', display: 'flex', alignItems: 'center', gap: '6px' }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(0,0,0,0.04)'}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
          >
            Tháng {String(month).padStart(2, '0')}, {year}
          </span>
          
          {showPicker && (
            <div style={{ 
              position: 'absolute', top: '100%', left: '50%', transform: 'translateX(-50%)', 
              background: 'rgba(255, 255, 255, 0.98)', border: '1px solid #e2e8f0', borderRadius: '16px', 
              padding: '16px', boxShadow: '0 10px 25px rgba(0,0,0,0.1)', zIndex: 100, width: '250px', marginTop: '10px',
              backdropFilter: 'blur(10px)'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <button onClick={() => setPickerYear(y => y - 1)} style={{ padding: '8px', borderRadius: '50%', background: '#f1f5f9', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center' }}><ChevronLeft size={16} color="#475569" /></button>
                <span style={{ fontWeight: 'bold', fontSize: '0.95rem', color: 'var(--text-dark)' }}>Năm {pickerYear}</span>
                <button onClick={() => setPickerYear(y => y + 1)} style={{ padding: '8px', borderRadius: '50%', background: '#f1f5f9', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center' }}><ChevronRight size={16} color="#475569" /></button>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px' }}>
                {[1,2,3,4,5,6,7,8,9,10,11,12].map(m => {
                  const isSelected = m === month && pickerYear === year;
                  return (
                    <button 
                      key={m}
                      onClick={() => {
                        if(setSelectedMonth) setSelectedMonth(`${pickerYear}-${String(m).padStart(2, '0')}`);
                        setShowPicker(false);
                      }}
                      style={{ 
                        padding: '10px 0', borderRadius: '10px', border: 'none', 
                        background: isSelected ? 'var(--accent-blue)' : '#f8fafc',
                        color: isSelected ? 'white' : '#475569', 
                        cursor: 'pointer', fontWeight: '600', fontSize: '0.85rem', transition: 'all 0.2s'
                      }}
                      onMouseEnter={(e) => { if (!isSelected) e.currentTarget.style.background = '#e2e8f0'; }}
                      onMouseLeave={(e) => { if (!isSelected) e.currentTarget.style.background = '#f8fafc'; }}
                    >
                      T{m}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
        <button onClick={handleNextMonth} className="nav-btn" style={{ padding: '8px', borderRadius: '50%', background: '#f1f5f9', color: '#475569' }}><ChevronRight size={18} /></button>
      </div>

      <div className="calendar-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', textAlign: 'center', gap: '16px 0' }}>
        {daysOfWeek.map((day) => (
          <div key={day} className="calendar-day-name" style={{ fontWeight: '600', color: '#94a3b8', marginBottom: '12px' }}>{day}</div>
        ))}

        {days.map((day, index) => {
            const isEvent = day.event;
            const isActive = day.active;
            const isOther = day.otherMonth;
            
            return (
              <div key={index} style={{
                position: 'relative',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                height: '44px',
                width: '44px',
                margin: '0 auto',
                borderRadius: '14px',
                cursor: 'pointer',
                fontWeight: isActive ? '700' : '500',
                color: isOther ? '#cbd5e1' : (isActive ? 'white' : 'var(--text-dark)'),
                background: isActive ? 'var(--gradient-savings)' : 'transparent',
                boxShadow: isActive ? '0 8px 20px -6px rgba(59, 130, 246, 0.5)' : 'none',
                transition: 'all 0.2s ease'
              }}
              onClick={() => {
                if (!isOther) setSelectedDay(prev => prev === day.num ? null : day.num);
              }}
              onMouseEnter={(e) => { if(!isActive) e.currentTarget.style.background = '#f1f5f9'; }}
              onMouseLeave={(e) => { if(!isActive) e.currentTarget.style.background = 'transparent'; }}
              >
                {day.num}
                {isEvent && !isActive && (
                  <div style={{ position: 'absolute', bottom: '6px', width: '4px', height: '4px', borderRadius: '50%', background: '#f43f5e' }} />
                )}
                {isEvent && isActive && (
                  <div style={{ position: 'absolute', bottom: '6px', width: '4px', height: '4px', borderRadius: '50%', background: 'white' }} />
                )}
              </div>
            );
        })}
      </div>

      {/* Chi tiết giao dịch ngày được chọn */}
      {selectedDay !== null && (
        <div style={{ marginTop: '30px', paddingTop: '20px', borderTop: '1px solid #e2e8f0' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '16px', color: 'var(--text-dark)' }}>
            Chi tiết ngày {selectedDay}/{month}/{year}
          </h3>
          
          {(() => {
            const txForDay = monthlyTransactions.filter(tx => Number(tx.event_day) === selectedDay);

            return txForDay.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '20px', color: 'var(--text-secondary)', background: '#f8fafc', borderRadius: '12px', fontSize: '0.95rem' }}>
                Ngày này chưa có giao dịch
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {txForDay.map(t => (
                  <div key={t.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px', background: 'white', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: t.color }}></div>
                      <div>
                        <div style={{ fontWeight: 500, fontSize: '0.95rem', color: 'var(--text-dark)' }}>{t.category_name}</div>
                        {t.description && <div style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '2px' }}>{t.description}</div>}
                      </div>
                    </div>
                    <div style={{ fontWeight: 600, fontSize: '0.95rem', color: t.type === 'income' ? '#10b981' : '#f43f5e' }}>
                      {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount)}
                    </div>
                  </div>
                ))}
              </div>
            );
          })()}
        </div>
      )}
    </div>
  );
};

export default CalendarWidget;
