import { useState } from 'react';

function ContactUs() {
  // State to manage button hover effect dynamically
  const [isHovered, setIsHovered] = useState(false);

  // Form submission handler
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent successfully! (Simulated)");
  };

  return (
    <div style={{ maxWidth: '1000px', margin: '40px auto', fontFamily: 'sans-serif', padding: '0 20px' }}>
      
      <h2 style={{ textAlign: 'center', marginBottom: '10px', color: '#333' }}>Get In Touch</h2>
      <p style={{ textAlign: 'center', color: '#666', marginBottom: '40px' }}>
        Have questions? Contact our medical support desk directly.
      </p>

      {/* Two-Column Responsive Layout Grid */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
        gap: '40px' 
      }}>
        
        {/* Left Column: The Contact Form */}
        <div style={{ backgroundColor: '#ffffff', padding: '25px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
          <h3 style={{ marginTop: 0, marginBottom: '20px', color: '#007bff' }}>Send a Message</h3>
          
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '5px' }}>Full Name</label>
              <input 
                type="text" 
                placeholder="Enter your full name" 
                required
                style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ccc', boxSizing: 'border-box' }} 
              />
            </div>

            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '5px' }}>Email Address</label>
              <input 
                type="email" 
                placeholder="name@example.com" 
                required
                style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ccc', boxSizing: 'border-box' }} 
              />
            </div>

            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '5px' }}>Your Message</label>
              <textarea 
                rows="5" 
                placeholder="How can we help you today?" 
                required
                style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ccc', boxSizing: 'border-box', resize: 'vertical' }}
              ></textarea>
            </div>

            {/* Interactive Button with Hover Transition */}
            <button 
              type="submit"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              style={{ 
                width: '100%', 
                padding: '12px', 
                backgroundColor: isHovered ? '#0056b3' : '#007bff', 
                color: '#fff', 
                border: 'none', 
                borderRadius: '4px', 
                cursor: 'pointer', 
                fontWeight: 'bold',
                fontSize: '16px',
                transition: 'background-color 0.3s ease' 
              }}
            >
              Submit Message
            </button>
          </form>
        </div>

        {/* Right Column: Contact Details & Simulated Map */}
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          
          {/* Info Details Block */}
          <div style={{ marginBottom: '25px' }}>
            <h3 style={{ marginTop: 0, marginBottom: '15px', color: '#333' }}>Contact Information</h3>
            <p style={{ margin: '8px 0', fontSize: '15px' }}>
              <strong>📞 Phone Number:</strong> +92 (51) 111-222-333
            </p>
            <p style={{ margin: '8px 0', fontSize: '15px' }}>
              <strong>✉️ Email Address:</strong> support@sehatconnect.pk
            </p>
            <p style={{ margin: '8px 0', fontSize: '15px' }}>
              <strong>📍 Address:</strong> Plot 45, Sector G-11, Islamabad, Pakistan
            </p>
          </div>

          {/* Simulated Google Map Integration Requirement */}
          <div style={{ flexGrow: 1, minHeight: '220px', backgroundColor: '#e5e3df', borderRadius: '8px', border: '1px solid #ccc', overflow: 'hidden', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {/* Grid Pattern Background to look like a Map grid */}
            <div style={{ position: 'absolute', width: '100%', height: '100%', opacity: 0.15, background: 'radial-gradient(circle, #000 10%, transparent 11%)', backgroundSize: '15px 15px' }}></div>
            
            <div style={{ textAlign: 'center', zIndex: 1, padding: '20px' }}>
              <span style={{ fontSize: '32px' }}>📍</span>
              <h4 style={{ margin: '5px 0', color: '#333' }}>Google Map View</h4>
              <p style={{ margin: 0, fontSize: '12px', color: '#666' }}>Islamabad Clinic Branch Location</p>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

export default ContactUs;