import React, { useState } from 'react';
import { Calendar, User, Phone, Mail, Activity, FileText, CheckCircle2 } from 'lucide-react';

export default function BookingForm({ onAddBooking }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    customService: '',
    date: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [whatsappWarning, setWhatsappWarning] = useState('');

  const getTodayDateString = () => {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  };

  const services = [
    "Sports Injury Rehabilitation",
    "Orthopedic Physical Therapy",
    "Post-Operative Recovery",
    "Neurological Physiotherapy",
    "Geriatric Mobility & Strength",
    "Pediatric Physical Therapy",
    "Other"
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const validateForm = () => {
    let newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Full name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please provide a valid email';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\+?[0-9\s-]{8,15}$/.test(formData.phone.trim())) {
      newErrors.phone = 'Please provide a valid phone number';
    }
    if (!formData.service) newErrors.service = 'Please select a treatment service';
    if (formData.service === 'Other' && !formData.customService.trim()) {
      newErrors.customService = 'Please specify the service you require';
    }
    if (!formData.date) {
      newErrors.date = 'Preferred date is required';
    } else {
      const todayStr = getTodayDateString();
      if (formData.date < todayStr) {
        newErrors.date = 'Booking date cannot be in the past';
      }
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validateForm()) {
      setIsSubmitting(true);
      setSubmitError('');
      setWhatsappWarning('');

      const selectedService = formData.service === 'Other' ? formData.customService : formData.service;
      const newBooking = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        service: selectedService,
        date: formData.date,
        message: formData.message,
        status: 'Pending'
      };
      
      try {
        const apiBase = import.meta.env.VITE_API_URL || 'http://localhost:5000';
        const response = await fetch(`${apiBase}/api/bookings`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(newBooking)
        });

        const data = await response.json();

        if (response.ok && data.success) {
          onAddBooking(data.booking);
          if (data.whatsappFailed) {
            setWhatsappWarning('Booking saved, but WhatsApp notification alert could not be sent to receptionist.');
          }
          setSubmitted(true);
        } else {
          setSubmitError(data.error || 'Failed to submit appointment request.');
        }
      } catch (err) {
        console.error('Booking submit error:', err);
        setSubmitError('Network error. Failed to reach server. Make sure backend is running.');
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const styles = {
    section: {
      background: 'linear-gradient(135deg, #d2ece8 0%, #e5f4f1 50%, #cceae5 100%)',
      padding: '80px 24px 120px'
    },
    card: {
      maxWidth: '850px',
      margin: '0 auto',
      background: 'linear-gradient(135deg, rgba(244, 252, 251, 0.96) 0%, rgba(222, 244, 240, 0.96) 100%)',
      borderRadius: 'var(--radius-lg)',
      boxShadow: '0 20px 60px rgba(8, 105, 114, 0.12)',
      border: '1px solid rgba(8, 105, 114, 0.25)',
      padding: '48px',
      position: 'relative',
      overflow: 'hidden'
    },
    formGrid: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '24px',
      marginBottom: '24px'
    },
    inputBox: {
      display: 'flex',
      flexDirection: 'column',
      gap: '8px',
      position: 'relative'
    },
    inputContainer: {
      position: 'relative',
      width: '100%',
      display: 'flex',
      alignItems: 'center'
    },
    label: {
      fontSize: '0.875rem',
      fontWeight: '600',
      color: 'var(--text-main)',
      display: 'flex',
      alignItems: 'center',
      gap: '6px'
    },
    iconWrapper: {
      position: 'absolute',
      left: '16px',
      top: '50%',
      transform: 'translateY(-50%)',
      color: 'var(--primary)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      pointerEvents: 'none',
      zIndex: 2
    },
    input: {
      width: '100%',
      padding: '14px 16px 14px 48px',
      borderRadius: 'var(--radius-sm)',
      border: '1px solid rgba(8, 105, 114, 0.2)',
      backgroundColor: 'rgba(255, 255, 255, 0.85)',
      fontSize: '0.95rem',
      color: 'var(--text-main)',
      transition: 'var(--transition-fast)',
      outline: 'none',
      height: '52px',
      boxSizing: 'border-box'
    },
    textareaContainer: {
      position: 'relative',
      width: '100%'
    },
    textareaIconWrapper: {
      position: 'absolute',
      left: '16px',
      top: '16px',
      color: 'var(--primary)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      pointerEvents: 'none',
      zIndex: 2
    },
    textarea: {
      width: '100%',
      padding: '14px 16px 14px 48px',
      borderRadius: 'var(--radius-sm)',
      border: '1px solid rgba(8, 105, 114, 0.2)',
      backgroundColor: 'rgba(255, 255, 255, 0.85)',
      fontSize: '0.95rem',
      color: 'var(--text-main)',
      transition: 'var(--transition-fast)',
      outline: 'none',
      minHeight: '120px',
      resize: 'vertical',
      boxSizing: 'border-box'
    },
    errorText: {
      color: '#ef4444',
      fontSize: '0.75rem',
      marginTop: '4px'
    },
    successBox: {
      textAlign: 'center',
      padding: '40px 0',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '20px'
    },
    successTitle: {
      fontSize: '1.75rem',
      color: 'var(--bg-dark)'
    },
    successText: {
      fontSize: '1.05rem',
      color: 'var(--text-muted)',
      maxWidth: '460px',
      lineHeight: '1.6'
    }
  };

  return (
    <section id="booking" style={styles.section}>
      <div className="container">
        <div className="text-center">
          <span className="section-tag">Direct Scheduling</span>
          <h2 className="section-title">Book an Appointment</h2>
          <p className="section-desc">
            Take the first step toward restoring your strength and movement. Fill out the booking form below, and we will confirm your schedule within 2 hours.
          </p>
        </div>

        <div style={styles.card} className="booking-card">
          {submitted ? (
            <div style={styles.successBox}>
              <CheckCircle2 size={64} color="var(--success)" />
              <h3 style={styles.successTitle}>Request Submitted Successfully!</h3>
              <p style={styles.successText}>
                Thank you, <strong>{formData.name}</strong>. Your appointment request for <strong>{formData.date}</strong> has been logged. Our reception specialist will contact you shortly to finalize details.
              </p>
              {whatsappWarning && (
                <div style={{ color: '#b45309', backgroundColor: '#fef3c7', border: '1px solid #fcd34d', padding: '12px 16px', borderRadius: 'var(--radius-sm)', fontSize: '0.85rem', fontWeight: '700', maxWidth: '500px', marginTop: '8px', textAlign: 'center' }}>
                  ⚠️ Note: {whatsappWarning}
                </div>
              )}
              <button 
                onClick={() => { setSubmitted(false); setFormData({ name:'', email:'', phone:'', service:'', customService: '', date:'', message:'' }); setWhatsappWarning(''); setSubmitError(''); }}
                className="btn-primary"
                style={{ marginTop: '16px' }}
              >
                Schedule Another Appointment
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div style={styles.formGrid} className="booking-form-grid">
                
                {/* Full Name */}
                <div style={styles.inputBox}>
                  <label style={styles.label}><User size={16} /> Full Name</label>
                  <div style={styles.inputContainer}>
                    <div style={styles.iconWrapper}><User size={18} /></div>
                    <input 
                      type="text" 
                      name="name" 
                      placeholder="John Doe" 
                      value={formData.name}
                      onChange={handleInputChange}
                      className="input-with-icon"
                      style={{
                        ...styles.input,
                        borderColor: errors.name ? '#ef4444' : 'var(--border-light)'
                      }} 
                    />
                  </div>
                  {errors.name && <span style={styles.errorText}>{errors.name}</span>}
                </div>

                {/* Email Address */}
                <div style={styles.inputBox}>
                  <label style={styles.label}><Mail size={16} /> Email Address</label>
                  <div style={styles.inputContainer}>
                    <div style={styles.iconWrapper}><Mail size={18} /></div>
                    <input 
                      type="email" 
                      name="email" 
                      placeholder="john@example.com" 
                      value={formData.email}
                      onChange={handleInputChange}
                      className="input-with-icon"
                      style={{
                        ...styles.input,
                        borderColor: errors.email ? '#ef4444' : 'var(--border-light)'
                      }} 
                    />
                  </div>
                  {errors.email && <span style={styles.errorText}>{errors.email}</span>}
                </div>

                {/* Phone Number */}
                <div style={styles.inputBox}>
                  <label style={styles.label}><Phone size={16} /> Phone Number</label>
                  <div style={styles.inputContainer}>
                    <div style={styles.iconWrapper}><Phone size={18} /></div>
                    <input 
                      type="tel" 
                      name="phone" 
                      placeholder="+1 234 567 890" 
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="input-with-icon"
                      style={{
                        ...styles.input,
                        borderColor: errors.phone ? '#ef4444' : 'var(--border-light)'
                      }} 
                    />
                  </div>
                  {errors.phone && <span style={styles.errorText}>{errors.phone}</span>}
                </div>

                {/* Treatment Service */}
                <div style={styles.inputBox}>
                  <label style={styles.label}><Activity size={16} /> Select Service</label>
                  <div style={styles.inputContainer}>
                    <div style={styles.iconWrapper}><Activity size={18} /></div>
                    <select 
                      name="service" 
                      value={formData.service}
                      onChange={handleInputChange}
                      className="input-with-icon"
                      style={{
                        ...styles.input,
                        borderColor: errors.service ? '#ef4444' : 'var(--border-light)'
                      }}
                    >
                      <option value="">Choose program</option>
                      {services.map((s, i) => <option key={i} value={s}>{s}</option>)}
                    </select>
                  </div>
                  {errors.service && <span style={styles.errorText}>{errors.service}</span>}
                </div>

                {/* Custom Service Input (Displayed when "Other" is selected) */}
                {formData.service === 'Other' && (
                  <div style={{ ...styles.inputBox, gridColumn: 'span 2' }} className="booking-message-span">
                    <label style={styles.label}><Activity size={16} /> Specify Service Required</label>
                    <div style={styles.inputContainer}>
                      <div style={styles.iconWrapper}><Activity size={18} /></div>
                      <input 
                        type="text" 
                        name="customService" 
                        placeholder="Please specify the treatment type or condition..." 
                        value={formData.customService}
                        onChange={handleInputChange}
                        className="input-with-icon"
                        style={{
                          ...styles.input,
                          borderColor: errors.customService ? '#ef4444' : 'var(--border-light)'
                        }} 
                      />
                    </div>
                    {errors.customService && <span style={styles.errorText}>{errors.customService}</span>}
                  </div>
                )}

                {/* Preferred Date */}
                <div style={styles.inputBox}>
                  <label style={styles.label}><Calendar size={16} /> Preferred Date</label>
                  <div style={styles.inputContainer}>
                    <div style={styles.iconWrapper}><Calendar size={18} /></div>
                    <input 
                      type="date" 
                      name="date" 
                      min={getTodayDateString()}
                      value={formData.date}
                      onChange={handleInputChange}
                      className="input-with-icon"
                      style={{
                        ...styles.input,
                        borderColor: errors.date ? '#ef4444' : 'var(--border-light)'
                      }} 
                    />
                  </div>
                  {errors.date && <span style={styles.errorText}>{errors.date}</span>}
                </div>


                {/* Brief Message */}
                <div style={{ ...styles.inputBox, gridColumn: 'span 2' }} className="booking-message-span">
                  <label style={styles.label}><FileText size={16} /> Message / Describe Symptoms</label>
                  <div style={styles.textareaContainer}>
                    <div style={styles.textareaIconWrapper}><FileText size={18} /></div>
                    <textarea 
                      name="message" 
                      placeholder="Describe any pain points or injury history..." 
                      value={formData.message}
                      onChange={handleInputChange}
                      className="input-with-icon"
                      style={styles.textarea} 
                    />
                  </div>
                </div>
              </div>

              {submitError && (
                <div style={{ color: '#ef4444', fontSize: '0.85rem', fontWeight: '600', marginBottom: '16px', textAlign: 'center' }}>
                  ❌ {submitError}
                </div>
              )}

              <div className="text-center">
                <button 
                  type="submit" 
                  className="btn-primary" 
                  disabled={isSubmitting}
                  style={{ width: '100%', justifyContent: 'center', padding: '16px', opacity: isSubmitting ? 0.7 : 1, cursor: isSubmitting ? 'not-allowed' : 'pointer' }}
                >
                  {isSubmitting ? 'Submitting Appointment Request...' : 'Submit Appointment Request'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>

      <style>{`
        .input-with-icon {
          padding-left: 48px !important;
        }
        @media (max-width: 768px) {
          .booking-card {
            padding: 24px 18px !important;
          }
          .booking-form-grid {
            grid-template-columns: 1fr !important;
            gap: 20px !important;
          }
          .booking-message-span {
            grid-column: span 1 !important;
          }
          .booking-card input,
          .booking-card select,
          .booking-card textarea {
            padding-left: 48px !important;
          }
        }
      `}</style>
    </section>
  );
}
