'use client';

import { useEffect, useState } from 'react';
import {
  TextField,
  Button,
  IconButton,
  Card,
  CardContent,
  Typography,
  Grid,
  InputAdornment,
} from '@mui/material';
import { Schedule, Delete, CalendarToday } from '@mui/icons-material';
import { LocalizationProvider, DatePicker } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from 'dayjs';

const BookSchedule = () => {
  const [showForm, setShowForm] = useState(false);
  const [date, setDate] = useState(null); // date as dayjs object
  const [slots, setSlots] = useState(['']);
  const [scheduleData, setScheduleData] = useState([]);

  useEffect(() => {
  fetch('https://taxtimez.com/get_schedule.php')
    .then(res => res.json())
    .then(data => {

  if (Array.isArray(data)) {
    setScheduleData(data);
  } else {
    console.error("Unexpected response:", data);
    setScheduleData([]); // Fallback to avoid map crash
  }
    });
}, []);



  const handleSlotChange = (index, value) => {
    const updatedSlots = [...slots];
    updatedSlots[index] = value;
    setSlots(updatedSlots);
  };

  const addSlot = () => setSlots([...slots, '']);

  const removeSlot = index => {
    const updatedSlots = slots.filter((_, i) => i !== index);
    setSlots(updatedSlots);
  };

  const handleSubmit = async () => {
    if (!date) {
      alert('Please select a date');
      return;
    }
    const response = await fetch(
      'https://taxtimez.com/add_schedule.php',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          date: dayjs(date).format('YYYY-MM-DD'),
          slots,
        }),
      }
    );

    const result = await response.json();
    alert(result.message);

    // Refresh schedule list
    const updated = await fetch(
      'https://taxtimez.com/get_schedule.php'
    ).then(res => res.json());
    setScheduleData(updated);
    setShowForm(false);
    setDate(null);
    setSlots(['']);
  };

  const handleDelete = async id => {
    await fetch(
      'https://taxtimez.com/delete_schedule.php',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
      }
    );

    setScheduleData(scheduleData.filter(entry => entry.id !== id));
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <div
        className="p-4"
        style={{ backgroundColor: '#001f3f', minHeight: '100vh' }}
      >
        <div className="flex justify-end mb-4">
          <Button
            startIcon={<Schedule sx={{ color: 'black' }} />}
            variant="contained"
            color="primary"
            onClick={() => setShowForm(!showForm)}
            sx={{ color: 'black', width: '250px', marginBottom: '40px' }}
          >
            Add Schedule
          </Button>
        </div>

        {showForm && (
          <div
            className="rounded-lg shadow mb-6"
            style={{ backgroundColor: 'white', padding: '16px',width:"20%" }}
          >
            <DatePicker
              label="Date"
              value={date}
              onChange={newValue => setDate(newValue)}
              inputFormat="MMMM D, YYYY"
              disablePast
              renderInput={params => (
                <TextField
                  {...params}
                  fullWidth
                  sx={{
                    color:"black",
                    mb: 2,
                    input: {
                      color: 'black',
                      textAlign: 'left',
                      fontWeight: 500,
                    },
                    label: {
                      color: 'black',
                      '&.Mui-focused': {
                        color: 'black',
                      },
                    },
                    '& .MuiOutlinedInput-root': {
                      '& fieldset': {
                        borderColor: 'black',
                      },
                      '&:hover fieldset': {
                        borderColor: 'black',
                      },
                      '&.Mui-focused fieldset': {
                        borderColor: 'black',
                        borderWidth: '2px',
                      },
                    },
                    '& .MuiInputAdornment-root svg': {
                      color: 'black',
                    }
                  }}
                  InputProps={{
                    ...params.InputProps,
                    endAdornment: (
                      <InputAdornment position="end" sx={{ color: 'black' ,backgroundColor:'black'}}>
                        <CalendarToday />
                      </InputAdornment>
                    ),
                  }}
                />
              )}
            />

            {slots.map((slot, index) => (
              <div
                key={index}
                className="flex items-center gap-2 mb-2"
                style={{ alignItems: 'center' }}
              >
                <TextField
                  label={`Time Slot ${index + 1}`}
                  placeholder="e.g. 10:00 AM"
                  value={slot}
                  onChange={e => handleSlotChange(index, e.target.value)}
                  fullWidth
                  sx={{
                    input: {
                      color: 'black',
                      textAlign: 'left',
                      fontWeight: 500,
                    },
                    label: {
                      color: 'black',
                      '&.Mui-focused': {
                        color: 'white',
                      },
                    },
                    '& .MuiOutlinedInput-root': {
                      '& fieldset': {
                        borderColor: 'black',
                      },
                      '&:hover fieldset': {
                        borderColor: 'black',
                      },
                      '&.Mui-focused fieldset': {
                        borderColor: 'black',
                        borderWidth: '2px',
                      },
                    },
                    width:"80%",
                  }}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end" sx={{ color: 'black' }}>
                        <IconButton
                          color="inherit"
                          onClick={() => removeSlot(index)}
                          edge="end"
                          aria-label="delete slot"
                          sx={{ color: 'black' }}
                        >
                          <Delete />
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />
              </div>
            ))}

            <Button
              variant="outlined"
              onClick={addSlot}
              sx={{
                borderColor: 'black',
                color: 'black',
                mr: 2,
                '&:hover': {
                  borderColor: 'lightblue',
                  color: 'lightblue',
                },
                mb: 2,
                marginTop:"20px",
                padding:"10px",
              }}
            >
              Add Time Slot
            </Button>
            <Button
              variant="contained"
              onClick={handleSubmit}
              color="success"
              sx={{ color: 'black' }}
            >
              Submit Schedule
            </Button>
          </div>
        )}

        {/* Display saved schedules */}
        <Grid container spacing={3}>
          {scheduleData.map(item => (
            <Grid item xs={12} md={6} lg={4} key={item.id}>
              <Card
                className="shadow hover:shadow-xl transition"
                sx={{ backgroundColor: '#003366', color: 'white' }}
              >
                <CardContent>
                  <Typography variant="h6" sx={{ color: 'lightblue' }}>
                    {dayjs(item.date).format('MMMM D, YYYY')}
                  </Typography>
                  <ul
                    className="mt-2 list-disc list-inside"
                    style={{ color: 'white' }}
                  >
                    {JSON.parse(item.time_slots).map((slot, idx) => (
                      <li key={idx}>{slot}</li>
                    ))}
                  </ul>
                  <Button
                    variant="text"
                    color="error"
                    size="small"
                    onClick={() => handleDelete(item.id)}
                    sx={{ mt: 2 }}
                  >
                    Delete
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </div>
    </LocalizationProvider>
  );
};

export default BookSchedule;
