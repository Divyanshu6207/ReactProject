import React from 'react';

const Contact = () => {
  const inputStyle = {
    width: '100%',
    padding: '10px 14px',
    borderRadius: '6px',
    border: '1px solid #cbd5e1',
    fontSize: '15px',
    color: '#333',
    outline: 'none',
    marginTop: '6px',
  };

  return (
    <div className="container section" style={{ textAlign: 'center' }}>
      <h1 className="section-title">Contact Us</h1>
      <p style={{ color: '#64748b', marginBottom: '30px', fontSize: '16px' }}>Have any questions? We'd love to hear from you.</p>

      <form style={{ maxWidth: '520px', margin: '0 auto', background: 'white', padding: '40px', borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 12px rgba(0,0,0,0.06)', textAlign: 'left' }}>
        <div style={{ marginBottom: '20px' }}>
          <label style={{ fontWeight: '600', fontSize: '14px', color: '#475569' }}>Name</label>
          <input type="text" placeholder="Divyanshu Darshan" style={inputStyle} />
        </div>
        <div style={{ marginBottom: '20px' }}>
          <label style={{ fontWeight: '600', fontSize: '14px', color: '#475569' }}>Email</label>
          <input type="email" placeholder="divyanshu@gmail.com" style={inputStyle} />
        </div>
        <div style={{ marginBottom: '24px' }}>
          <label style={{ fontWeight: '600', fontSize: '14px', color: '#475569' }}>Message</label>
          <textarea rows="5" placeholder="How can we help you?" style={{ ...inputStyle, resize: 'vertical' }}></textarea>
        </div>
        <button type="button" className="btn" style={{ width: '100%' }}>Send Message</button>
      </form>
    </div>
  );
};

export default Contact;
