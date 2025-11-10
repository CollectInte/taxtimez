'use client';

import { useEffect, useState } from 'react';
import {
  Box,
  Button,
  TextField,
  IconButton,
  Grid,
  Card,
  CardContent,
  Typography
} from '@mui/material';
import { Schedule, Delete } from '@mui/icons-material';
import dayjs from 'dayjs';

const ScheduleComponent = () => {
  const [showForm, setShowForm] = useState(false);
  const [date, setDate] = useState('');
  const [slots, setSlots] = useState(['']);
  const [scheduleData, setScheduleData] = useState([]);

  useEffect(() => {
    fetch('https://taxtimez.com/get_schedule.php')
      .then(res => res.json())
      .then(data => setScheduleData(data));
  }, []);

  const handleSlotChange = (index, value) => {
    const updatedSlots = [...slots];
    updatedSlots[index] = value;
    setSlots(updatedSlots);
  };

  const addSlot = () => setSlots([...slots, '']);

  const removeSlot = (index) => {
    const updatedSlots = slots.filter((_, i) => i !== index);
    setSlots(updatedSlots);
  };

  const handleSubmit = async () => {
    const response = await fetch('https://taxtimez.com/add_schedule.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ date, slots })
    });

    const result = await response.json();
    alert(result.message);

    const updated = await fetch('https://taxtimez.com/get_schedule.php').then(res => res.json());
    setScheduleData(updated);
    setShowForm(false);
    setDate('');
    setSlots(['']);
  };

  const handleDelete = async (id) => {
    await fetch('https://taxtimez.com/delete_schedule.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id })
    });

    setScheduleData(scheduleData.filter(entry => entry.id !== id));
  };

  return (
    <Box sx={{ padding: 4, backgroundColor: '#f9f9f9', minHeight: '100vh' }}>
      {/* Add Schedule Button */}
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', margin:"10px",padding:"10px" }}>
        <Button
          startIcon={<Schedule />}
          variant="contained"
          color="white"
          onClick={() => setShowForm(!showForm)}
          sx={{
            height: "100px",
            fontSize: 18,
            padding: 4,
            minWidth: 200,
            color:"white"
          }}
        >
          Add Schedule
        </Button>
      </Box>

      {/* Form Section */}
      {showForm && (
        <Box
          sx={{
            backgroundColor: '#fff',
            padding: "10px",
            borderRadius: 2,
            boxShadow: 3,
            margin: "10px"
          }}
        >
          <TextField
            label="Date"
            type="date"
            value={date}
            onChange={e => setDate(e.target.value)}
            fullWidth
            InputLabelProps={{ shrink: true }}
            sx={{ margin: "5px" }}
          />

          {slots.map((slot, index) => (
            <Box
              key={index}
              sx={{
                display: 'flex',
                gap: 2,
                alignItems: 'center',
                margin: "5px",
                flexDirection: { xs: 'column', sm: 'row' }
              }}
            >
              <TextField
                label={`Time Slot ${index + 1}`}
                placeholder="e.g. 10:00 AM"
                value={slot}
                onChange={e => handleSlotChange(index, e.target.value)}
                fullWidth
              />
              <IconButton
                color="error"
                onClick={() => removeSlot(index)}
                sx={{ alignSelf: 'center' }}
              >
                <Delete />
              </IconButton>
            </Box>
          ))}

          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', mt: 3 }}>
            <Button variant="outlined" onClick={addSlot}>
              Add Time Slot
            </Button>
            <Button variant="contained" color="success" onClick={handleSubmit}>
              Submit Schedule
            </Button>
          </Box>
        </Box>
      )}

      {/* Schedule List */}
      <Grid container spacing={4} sx={{margin:"10px",padding:"10px"}}>
        {scheduleData.map(item => (
          <Grid item xs={12} sm={6} md={4} key={item.id}>
            <Card sx={{ boxShadow: 2, '&:hover': { boxShadow: 6 } }}>
              <CardContent>
                <Typography variant="h6" color="primary" gutterBottom>
                  {dayjs(item.date).format('MMMM D, YYYY')}
                </Typography>
                <Box component="ul" sx={{ pl: 3, mb: 2, color: '#444' }}>
                  {JSON.parse(item.time_slots).map((slot, idx) => (
                    <li key={idx}>{slot}</li>
                  ))}
                </Box>
                <Button
                  variant="text"
                  color="error"
                  size="small"
                  onClick={() => handleDelete(item.id)}
                >
                  Delete
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default ScheduleComponent;
