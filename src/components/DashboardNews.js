import React,{useState} from 'react';
import '../styles/DashboardNews.css';

const DashboardNews =()=>{
   const [formDate,setFormData]=useState({
        title :'',
        description:'',
        date:''
   })
   const handleChange =(e)=>{
      const   {name,value}=e.target;
      setFormData( (prevData)=>({
         ...prevData,[name]:value
      }))

   }
 const handleSubmit = (e) => {
    e.preventDefault();

    fetch('https://taxtimez.com/newsform.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(formDate)
    })
    .then(async (response) => {
        const data = await response.json();

        if (!response.ok) {
            // Server returned 4xx or 5xx
            throw new Error(data.error || 'Submission failed');
        }

        alert(data.message || "News submitted!");
        setFormData({
            title: '',
            description: '',
            date: ''
        });
    })
    .catch((error) => {
        console.error('Error:', error);
        alert("Error: " + error.message);
    });
};

    return (
       <div className="display-news-form">
  <form onSubmit={handleSubmit} className="news-form">
    <h1 className="notification-text">Add Notification here</h1>

    <div className="dashboard-news">
      <label>Title:</label>
      <input
        type="text"
        name="title"
        value={formDate.title}
        onChange={handleChange}
        required
      />
    </div>

    <div className="dashboard-news">
      <label>Description:</label>
      <textarea
        name="description"
        rows="4"
        value={formDate.description}
        onChange={handleChange}
        required
      ></textarea>
    </div>

    <div className="dashboard-news">
      <label>Date:</label>
      <input
        type="date"
        name="date"
        value={formDate.date}
        onChange={handleChange}
        required
      />
    </div>

    <div className="form-button">
      <button type="submit">Submit</button>
    </div>
  </form>
</div>

    )
}

export default DashboardNews;