import react,{useState,useEffect} from 'react';
import HomeBanner from './HomeBanner';
import HomeFinance from './HomeFinance';
import HomeServices from './HomeServices';
import HomeAbout from './HomeAbout';
import HomeContact from './HomeContact';
import Footer from './Footer';
import CalendarPopup from './Popup'; // adjust path

import Header from './Header';
import PopupForm from './Booking';
import  '../styles/Home.css';

const Home = () => {
  const [popupState, setPopupState] = useState('calendar'); // 'calendar' or 'booking' or null

  useEffect(() => {
    setPopupState('calendar'); // Open calendar initially
  }, []);

  const handleClose = () => setPopupState(null);

  return (
    <div>
      {popupState === 'calendar' && (
        <CalendarPopup
          onClose={handleClose}
          onOpenBooking={() => setPopupState('booking')}
        />
      )}

      {popupState === 'booking' && (
        <PopupForm
          isOpen={true}
          onClose={handleClose}
        />
      )}

      <HomeBanner />
      <HomeFinance />
      <HomeServices />
      <HomeAbout />
      <HomeContact />
    </div>
  );
};


export default Home;