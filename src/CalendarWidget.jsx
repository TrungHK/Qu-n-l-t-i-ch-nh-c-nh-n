import React from 'react';
import { ChevronLeft, ChevronRight, Calendar } from 'lucide-react';

const CalendarWidget = () => {
  const daysOfWeek = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
  
  const days = [
    { num: 23, otherMonth: true }, { num: 24, otherMonth: true }, { num: 25, otherMonth: true }, { num: 26, otherMonth: true }, { num: 27, otherMonth: true }, { num: 28, otherMonth: true }, { num: 1, otherMonth: false },
    { num: 2, event: true }, { num: 3, event: true }, { num: 4, event: true }, { num: 5, event: true }, { num: 6, event: true }, { num: 7 }, { num: 8 },
    { num: 9 }, { num: 10, event: true }, { num: 11, event: true }, { num: 12, event: true }, { num: 13, event: true }, { num: 14 }, { num: 15 },
    { num: 16, event: true }, { num: 17 }, { num: 18, event: true }, { num: 19, event: true }, { num: 20, event: true }, { num: 21 }, { num: 22 },
    { num: 23, event: true }, { num: 24, active: true }, { num: 25, event: true }, { num: 26, event: true }, { num: 27 }, { num: 28 }, { num: 29 },
    { num: 30 }, { num: 31 }, { num: 1, otherMonth: true }, { num: 2, otherMonth: true }, { num: 3, otherMonth: true }, { num: 4, otherMonth: true }, { num: 5, otherMonth: true }
  ];

  return (
    <div className="glass-card calendar-widget">
      <div className="chart-title" style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '32px' }}>
        <Calendar size={20} color="var(--accent-blue)" /> Lịch Chi Tiêu
      </div>
      
      <div className="calendar-header" style={{ marginBottom: '24px', fontSize: '1.05rem' }}>
        <button className="nav-btn" style={{ padding: '8px', borderRadius: '50%', background: '#f1f5f9', color: '#475569' }}><ChevronLeft size={18} /></button>
        <span style={{ fontWeight: '700', color: 'var(--text-dark)' }}>Tháng 03, 2026</span>
        <button className="nav-btn" style={{ padding: '8px', borderRadius: '50%', background: '#f1f5f9', color: '#475569' }}><ChevronRight size={18} /></button>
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
    </div>
  );
};

export default CalendarWidget;
