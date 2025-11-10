import React from 'react';
import MyCalendar from './MyCalendar';

const popupStyle = {
  position: 'fixed',
  top: '30%',
  left: '70%',
  transform: 'translate(-50%, -20%)',
  zIndex: 1050,
  background: 'black',
  padding: '20px',
  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)',
  borderRadius: '12px',
  width:'50%',
  
};

function CalendarPopup({ onClose, onClick }) {
  return (
    <div style={popupStyle} onClick={onClick}>
      <button
        onClick={onClose}
        style={{
          position: 'absolute',
          top: '8px',
          right: '12px',
          border: 'none',
          background: 'transparent',
          fontSize: '35px',
          cursor: 'pointer',
          color:'white',
          paddingBottom:'10px'
        }}
      >
        ✖
      </button> 
      <MyCalendar  onClick={onClick} />
    </div>
  );
}

export default CalendarPopup;
