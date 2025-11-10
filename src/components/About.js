import React from 'react';
import '../styles/About.css';
import Header from './Header';
const About = () => {
  return (
    <div>
         
       <div className="about-container">
       
      <section className="about-section">
        <h1 className="about-section-head">About Our Firm</h1>
        <h6 className="about-section-sub-head">Tax Timez Consultancy Services</h6>
        <div className="about-headings">
            <h1>History</h1>
        </div>
        <p className="about-section-para">
          Established in 2005, Tax Timez Consultancy Services has been a trusted partner for individuals and businesses seeking expert tax advice. Founded by [Founder's Name], a seasoned tax professional with over 20 years of experience, our firm began with a simple mission: to provide clear, accurate, and reliable tax solutions tailored to each client's unique needs. Over the years, we've grown from a small practice to a dynamic team of experienced tax consultants, serving a diverse clientele across various industries.
        </p>
      </section>

      <section className="mission-section">
         <div className="about-headings">
            <h1>Our Mission</h1>
        </div>
        <p className="about-section-para">
          Our mission is to empower our clients with the knowledge and strategies they need to navigate the complex world of taxation. We are committed to providing exceptional service, building long-term relationships based on trust and integrity, and helping our clients achieve their financial goals. We strive to stay at the forefront of tax law, ensuring our clients receive the most up-to-date and effective advice.
        </p>
      </section>

      <section className="services-section">
        <div className="about-headings">
               <h1>Our Services</h1>
        </div>
       <div className="about-section-para-list">

        <div className="about-section-para-list1">
          <ul >
             <li>IRS Representation</li>
             <li>Tax Planning & Preparation</li>
             <li>Tax Audit Support</li>
             <li>Individual Tax Services</li>
          </ul>
        </div>
           
          <div className="about-section-para-list2">
            <ul>
               <li>Tax Controversy Resolution</li>
               <li>Business Tax Services</li>
               <li>International Tax Services</li>
            </ul>
          </div>
         
        
       </div>
       
      </section>

      <section className="contact-section">
         <div className="about-headings">
               <h1>Contact Us</h1>
        </div>
        <p className="about-section-para">We're here to help! Contact us today to schedule a consultation and discover how Tax Timez Consultancy Services can assist you with your tax needs.</p>
      
       <div className="about-form">
          <form className="contact-form">
            <label>Name</label>
          <input type="text" placeholder="Name" required />
          <label>Mobile Number</label>
          <input type="tel" placeholder="Mobile Number" required />
            <label>Email</label>
          <input type="email" placeholder="Email" required />
              <label>Website URL</label>
          <input type="url" placeholder="Website URL" />
          <button type="submit">Submit</button>
        </form>
           {/* <p className="thankyou-msg">We look forward to hearing from you!</p> */}
       </div>
      
      
       
      </section>
    </div>
    </div>
   
  );
};

export default About;