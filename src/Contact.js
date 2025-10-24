function ContactPage() {
  return (
    <div className="contact-page" style={{ backgroundColor: '#e8ecf5', padding: '40px' }}>
      <h2 style={{ fontSize: '2rem', marginBottom: '20px',color:'black',textAlign:'center' }}>Contact Us🤙</h2>

      {/* Contact Details */}
      <div style={{ marginBottom: '30px' }}>
        <p><strong>📍 Address:</strong> 123 Flower Lane, Chennai, India</p>
        <p><strong>📞 Phone:</strong> (+91) 98765 43210</p>
        <p><strong>📧 Email:</strong> support@bouquetly.com</p>
        <p><strong>🕑 Hours:</strong> Mon - Sat: 9am to 6pm</p>
      </div>

      {/* Link to About Us */}
      <div style={{ marginBottom: '30px' }}>
        <p>
          Want to know more about us? 👉{' '}
          <a href="#Home" style={{ color: 'blue', textDecoration: 'underline' }}>
  Click here to visit our About Us page
</a>
        </p>
      </div>

      {/* Contact Form */}
      <form style={{ display: 'flex', flexDirection: 'column', gap: '15px', maxWidth: '400px' }}>
        <input type="text" placeholder="Your Name" required style={inputStyle} />
        <input type="email" placeholder="Your Email" required style={inputStyle} />
        <textarea placeholder="Your Message" rows="4" required style={inputStyle}></textarea>
        <button type="submit" style={buttonStyle}>Send Message</button>
      </form>

      {/* Map */}
      <div style={{ marginTop: '40px' }}>
        <iframe
          title="Google Map"
          src="https://www.google.com/maps/embed?pb=!1m18..."
          width="100%"
          height="300"
          style={{ border: 0, borderRadius: '10px' }}
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </div>
    </div>
  );
}
const inputStyle = {
  padding: '10px',
  border: '1px solid #ccc',
  borderRadius: '8px',
};
const buttonStyle = {
  padding: '10px',
  backgroundColor: '#ff4d88',
  color: 'white',
  border: 'none',
  borderRadius: '8px',
  cursor: 'pointer',
};
export default ContactPage;


