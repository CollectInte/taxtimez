import React, { useState, useEffect } from 'react';
import '../styles/Booking.css';

function PopupForm({ isOpen, onClose }) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    service: '',
    date: '',
    timeslot: '',
  });

  const [services] = useState([
    'GST Registration',
    'GST Return Filing',
    'GST Amendment',
    'GST Cancellation',
    'GST Reconciliation',
    'GST Annual Return',
    'GST Refund',
    'E-Way Bill Generation',
    'GST Audit',
    'Input Tax Credit',
    'GST Migration',
    'GST Advisory',
    'GST Invoice Preparation',
    'GSTR-1 Filing',
    'GSTR-3B Filing',
    'GSTR-9C Certification',
    'Composition Scheme Filing',
    'GST Notice Reply',
    'GST LUT Filing',
    'GST Compliance Review',
  ]);

  const [timeslots, setTimeslots] = useState([]);

useEffect(() => {
  if (form.date) {
    fetch('https://taxtimez.com/fetchslots.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ date: form.date }),
    })
      .then(res => res.json())
      .then(data => {
        console.log('Slots fetched:', data,form.date);  // DEBUG HERE
        setTimeslots(data.slots || []);
      })
      .catch(err => {
        console.error('Fetch error:', err);
      });
  }
}, [form.date]);



  const handleChange = e => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const res = await fetch('https://taxtimez.com/add_booking.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const result = await res.json();
      alert(result.message);

      if (result.success) {
        setForm({
          name: '',
          phone: '',
          service: '',
          date: '',
          timeslot: '',
        });
        onClose();
      }
    } catch (err) {
      alert('Something went wrong. Please try again later.');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="popup-overlay">
      <div className="popup-container">
        <div className="popup-image">
          <img src="/images/home/banner/popup.jpg" alt="Booking" />
        </div>
        <div className="popup-form">
          <button className="close-btn" onClick={onClose}>✕</button>
          <h2 className="form-heading text-black">Book Your GST Service</h2>
          <form onSubmit={handleSubmit}>
            <label className='label-name text-black'>Name:</label>
            <input name="name" value={form.name} onChange={handleChange} required />

            <label className='label-name text-black'>Phone:</label>
            <input name="phone" value={form.phone} onChange={handleChange} required />

            <label className='label-name text-black'>Select GST Service:</label>
            <select name="service" value={form.service} onChange={handleChange} required>
              <option value="">Select service</option>
              {services.map(service => (
                <option key={service} value={service}>{service}</option>
              ))}
            </select>

            <label className='label-name text-black'>Select Date:</label>
            <input type="date" name="date" value={form.date} onChange={handleChange} required />

            <label className='label-name text-black'>Select Time Slot:</label>
              <select name="timeslot" value={form.timeslot} onChange={handleChange} required>
            <option value="">Select time</option>
            {timeslots.length > 0 ? (
              timeslots.map((slot, idx) => (
                <option key={idx} value={slot}>{slot}</option>
              ))
            ) : (
              <option disabled>No available slots</option>
            )}
          </select>


            <button type="submit">Submit</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default PopupForm;
