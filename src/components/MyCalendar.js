import React, { useState, useEffect } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import '../styles/popup.css';
import { Link } from 'react-router-dom';
import Booking from './Booking';

function MyCalendar({ onBookingTrigger }) {
  const [date, setDate] = useState(new Date());
  const [dayEvents, setDayEvents] = useState([]);
  const [monthEvents, setMonthEvents] = useState([]);
  const [yearEvents, setYearEvents] = useState([]);
  const [openbooking, SetOpenBooking] = useState(false);

  const fetchEventData = (selectedDate) => {
    const formattedDate = selectedDate.toLocaleDateString('en-CA'); // 'YYYY-MM-DD' in local time
    fetch('https://taxtimez.com/fetchevents.php', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ selected_date: formattedDate }),
    })
      .then(async (res) => {
        const text = await res.text();

        try {
          const data = JSON.parse(text);
          console.log("Fetched data:", data);
          setDayEvents(data.day || []);
          setMonthEvents(data.month || []);
          setYearEvents(data.year || []);
        } catch (e) {
          console.error('Failed to parse JSON:', text);
        }
      })
      .catch((err) => console.error('Error fetching events:', err));
  };

  useEffect(() => {
    fetchEventData(date);
  }, [date]);

  return (
    <div className="mycal-container">
      <div className="mycal-row">
        {/* Left Column */}
        <div className="mycal-left-col">
          {/* Calendar */}
          <div className="mycal-card mycal-calendar-card">
            <h2 className="mycal-heading">Check Date for Booking</h2>
            <div className="custom-calendar">
              <Calendar onChange={setDate} value={date} />
            </div>
          </div>

          {/* Monthly Notifications */}
          <div className="mycal-card mycal-monthly-notif">
            <h1 className="mycal-heading text-center m-2 p-2">Timely insights to help you stay ahead, every month.</h1>
            <ul>
              {monthEvents.length > 0 ? (
                monthEvents.map((event, idx) => {
                  const rawDate = event.news_date;
                  let month = '???';
                  let day = '--';

                  if (rawDate) {
                    const eventDate = new Date(rawDate);
                    if (!isNaN(eventDate.getTime())) {
                      month = eventDate.toLocaleString('default', { month: 'short' }); // e.g., "Jul"
                      day = eventDate.getDate();
                    } else {
                      console.warn("Invalid date format:", rawDate);
                    }
                  } else {
                    console.warn("Missing event.date in event:", event);
                  }

                  return (
                    <li
                      key={idx}
                      className="m-3"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        fontSize: '24px',
                        lineHeight: '1.8',
                      }}
                    >
                      <div className="event-circle">
                        <span className="event-month">{month}</span>
                        <span className="event-day">{day}</span>
                      </div>
                      <span style={{ marginLeft: '25px' }}>{event.description}</span>
                    </li>
                  );
                })
              ) : (
                <li>No monthly events</li>
              )}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div style={{ width: '4px', height: 'auto', backgroundColor: '#A37600', margin: '2px 20px' }} />

        {/* Right Column */}
        <div className="mycal-right-col">
          <div className="mycal-card mycal-yearly-notif">
            <h1 className="mycal-heading text-center mb-2">Never miss an important date, get all your updates in one place.</h1>
            <ul>
              {yearEvents.length > 0 ? (
                yearEvents.map((event, idx) => (
                  <li
                    key={idx}
                    style={{ fontSize: '24px', lineHeight: '1.8', cursor: 'pointer' }}
                    onClick={() => onBookingTrigger()}
                  >
                    {event.description}
                  </li>
                ))
              ) : (
                <li>No yearly events</li>
              )}
            </ul>
          </div>
        </div>
      </div>

      {/* Exact Date Events (Optional Display) */}
      <div className="mycal-card mt-4">
        <h3 style={{ fontSize: '24px', lineHeight: '1.8' }} className='mycal-heading'>Selected Date Events ({date.toLocaleDateString()}):</h3>
        <ul>
          {dayEvents.length > 0 ? (
            dayEvents.map((event, idx) => <li key={idx} style={{ fontSize: '20px', lineHeight: '1.8' }}>{event.description}</li>)
          ) : (
            <li>No events for this date</li>
          )}
        </ul>
      </div>
    </div>
  );
}

export default MyCalendar;
