import React, { useEffect, useState } from 'react';
import '../styles/DashboardContact.css'; // make sure this path matches your file structure

const DashboardContact = () => {
  const [contacts, setContacts] = useState([]);

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = () => {
    fetch('https://taxtimez.com/get_contacts.php')
      .then(res => res.json())
      .then(data => setContacts(data))
      .catch(err => console.error('Error fetching contacts:', err));
  };

  const handleDelete = (id) => {
    if (!window.confirm('Are you sure you want to delete this contact?')) return;

    fetch('https://taxtimez.com/delete_contact.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id })
    })
      .then(res => res.json())
      .then(response => {
        alert(response.message);
        if (response.success) {
          setContacts(contacts.filter(contact => contact.id !== id));
        }
      })
      .catch(err => console.error('Error deleting contact:', err));
  };

  return (
    <div className="dashboard-container">
      <h2>Dashboard Contact List</h2>
      <div className="table-wrapper">
        <table className="contact-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Created At</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {contacts.map((contact, index) => (
              <tr key={contact.id}>
                <td>{index + 1}</td>
                <td>{contact.name}</td>
                <td>{contact.email}</td>
                <td>{contact.phone}</td>
                <td>{new Date(contact.created_at).toLocaleString()}</td>
                <td>
                  <button className="delete-btn" onClick={() => handleDelete(contact.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DashboardContact;
