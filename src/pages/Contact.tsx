
import { useState, type FormEvent } from 'react';
import { API_URL } from '../config/api';
import {
  Mail,
  MessageCircle,
  MapPin,
  Send,
  LoaderCircle
} from 'lucide-react';



function Contact() {
  const [fullName, setFullName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [businessType, setBusinessType] = useState('');
  const [websitePackage, setWebsitePackage] = useState('');
  const [message, setMessage] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [feedbackType, setFeedbackType] = useState<'success' | 'error' | ''>('');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setSubmitting(true);
    setFeedback('');
    setFeedbackType('');

    try {
      const response = await fetch(`${API_URL}/requests`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          fullName,
          businessName,
          email,
          phone,
          businessType,
          websitePackage,
          message
        })
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Unable to submit your enquiry.');
      }

      setFeedback(
        `${data.message} Your reference number is ${data.requestId}.`
      );
      setFeedbackType('success');

      setFullName('');
      setBusinessName('');
      setEmail('');
      setPhone('');
      setBusinessType('');
      setWebsitePackage('');
      setMessage('');

    } catch (error) {
      setFeedback(
        error instanceof Error
          ? error.message
          : 'Could not connect to the server. Please try again.'
      );
      setFeedbackType('error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="contact-page">

      <div className="contact-heading">
        <span className="section-label">GET IN TOUCH</span>
        <h1>Let's Build Something Together.</h1>
        <p>
          Planning a business website? Tell us about your business
          and the website you would like to create.
        </p>
      </div>

      <div className="contact-layout">

        <div className="contact-information">
          <h2>Contact Information</h2>
          <p>Reach out to discuss your technology requirements.</p>

          <div className="contact-info-item">
            <Mail />
            <div>
              <strong>Email</strong>
              <a href="mailto:xellenixtechnology@gmail.com">
                xellenixtechnology@gmail.com
              </a>
            </div>
          </div>

          <div className="contact-info-item">
            <MapPin />
            <div>
              <strong>Location</strong>
              <span>Kenya · Remote services available</span>
            </div>
          </div>

          <div className="contact-info-item">
            <MessageCircle />
            <div>
              <strong>Other IT enquiries</strong>
              <span>
                Contact us by email for computer support,
                networking and CCTV enquiries.
              </span>
            </div>
          </div>
        </div>

        <div className="contact-form-container">
          <h2>Request a Website</h2>
          <p>Complete the form to submit your website project enquiry.</p>

          {feedback && (
            <div
              className={`form-feedback ${feedbackType}`}
              role="status"
            >
              {feedback}
            </div>
          )}

          <form onSubmit={handleSubmit}>

            <label htmlFor="fullName">Full Name</label>
            <input
              id="fullName"
              type="text"
              maxLength={100}
              placeholder="Enter your full name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              autoComplete="name"
              required
            />

            <label htmlFor="businessName">Business Name</label>
            <input
              id="businessName"
              type="text"
              maxLength={100}
              placeholder="Enter your business name"
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              required
            />

            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              maxLength={150}
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
            />

            <label htmlFor="phone">Phone Number</label>
            <input
              id="phone"
              type="tel"
              maxLength={30}
              placeholder="e.g. +254..."
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              autoComplete="tel"
              required
            />

            <label htmlFor="businessType">Type of Business</label>
            <select
              id="businessType"
              value={businessType}
              onChange={(e) => setBusinessType(e.target.value)}
              required
            >
              <option value="">Select business type</option>
              <option value="cleaning">Cleaning</option>
              <option value="restaurant">Restaurant</option>
              <option value="retail">Retail</option>
              <option value="construction">Construction</option>
              <option value="real-estate">Real Estate</option>
              <option value="school">School</option>
              <option value="other">Other</option>
            </select>

            <label htmlFor="websitePackage">Website Package</label>
            <select
              id="websitePackage"
              value={websitePackage}
              onChange={(e) => setWebsitePackage(e.target.value)}
              required
            >
              <option value="">Select a website package</option>
              <option value="starter">Starter</option>
              <option value="business">Business</option>
              <option value="professional">Professional</option>
              <option value="ecommerce">E-commerce</option>
            </select>

            <label htmlFor="message">Project Requirements</label>
            <textarea
              id="message"
              rows={5}
              maxLength={2000}
              placeholder="Describe the website you need..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
            />

            <button
              type="submit"
              className="primary-button form-submit"
              disabled={submitting}
            >
              {submitting ? (
                <>
                  Submitting <LoaderCircle size={18} />
                </>
              ) : (
                <>
                  Submit Website Enquiry <Send size={18} />
                </>
              )}
            </button>

          </form>

          <small className="form-disclaimer">
            Your enquiry will be submitted to Xellenix Tech Solutions
            and saved in our request system.
          </small>
        </div>
      </div>
    </section>
  );
}

export default Contact;
