import { FaMapMarkerAlt, FaClock, FaPhone } from 'react-icons/fa';

const Restaurant = () => {
  return (
    <div style={{ color: 'var(--text-primary)' }}>
      <div style={{ position: 'relative', height: '250px', borderRadius: '20px', overflow: 'hidden', marginBottom: '2rem' }}>
        <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1000&auto=format&fit=crop" alt="Restaurant Cover" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', background: 'linear-gradient(transparent, rgba(0,0,0,0.8))', padding: '20px' }}>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '5px' }}>Rastro Fine Dining</h1>
          <p style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#ccc' }}><FaMapMarkerAlt /> Park Street, Mumbai, India</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
        <div>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', borderBottom: '2px solid var(--bg-card)', paddingBottom: '10px' }}>About Us</h2>
          <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6', marginBottom: '1.5rem' }}>
            Rastro is an award-winning restaurant delivering the finest culinary experience in the heart of Mumbai. Our chefs use only the freshest locally sourced ingredients to create mouth-watering dishes that blend tradition with innovation. Whether you are here for a quick lunch or a romantic dinner, we promise an unforgettable experience.
          </p>
          
          <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', marginTop: '2rem', borderBottom: '2px solid var(--bg-card)', paddingBottom: '10px' }}>Opening Hours</h2>
          <ul style={{ color: 'var(--text-secondary)' }}>
            <li style={{display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #333'}}><span>Mon - Fri</span> <span>09:00 AM - 11:00 PM</span></li>
            <li style={{display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #333'}}><span>Saturday</span> <span>10:00 AM - 12:00 MID</span></li>
            <li style={{display: 'flex', justifyContent: 'space-between', padding: '10px 0'}}><span>Sunday</span> <span>05:00 PM - 12:00 MID</span></li>
          </ul>
        </div>

        <div style={{ backgroundColor: 'var(--bg-sidebar)', padding: '1.5rem', borderRadius: '15px', height: 'fit-content' }}>
          <h3 style={{ marginBottom: '1rem' }}>Contact Info</h3>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1rem', color: 'var(--text-secondary)' }}>
            <FaPhone color="var(--accent-blue)" />
            <span>+91 98765 43210</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1rem', color: 'var(--text-secondary)' }}>
            <FaClock color="var(--accent-blue)" />
            <span>Open Now</span>
          </div>
          
          {/* Google Map Embed */}
          <div style={{ width: '100%', height: '200px', borderRadius: '10px', overflow: 'hidden' }}>
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d120638.19692398453!2d72.833543!3d19.075936!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c6306644edc1%3A0x5da4ed8f8d648c69!2sMumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1709825123456!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Restaurant;
