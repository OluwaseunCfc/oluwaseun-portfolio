
import { useState } from 'react';
import { FiArrowUpRight } from 'react-icons/fi';
import { toast } from 'react-toastify';

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/moewllvy';

function Contact() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required.';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required.';
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = 'Enter a valid email address.';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Please type a message.';
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          _subject: `New Portfolio Enquiry from ${formData.fullName}`,
        }),
      });

      const result = await response.json();

      if (response.ok) {
        toast.success(
          "Message sent successfully! I'll get back to you soon."
        );

        setFormData({
          fullName: '',
          email: '',
          phone: '',
          message: '',
        });

        setErrors({});
      } else {
        throw new Error(
          result.errors?.map((error) => error.message).join(', ') ||
          'Something went wrong. Please try again.'
        );
      }
    } catch (error) {
      toast.error(
        error.message || 'Unable to send your message. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="text-center mb-5">
        <h2 className="section-heading">Get In Touch</h2>
        <p className="section-subheading">
          Let's work together on your next project.
        </p>
      </div>

      <div className="contact-form-wrapper">
        <form onSubmit={handleSubmit} noValidate>
          <div className="mb-3">
            <label htmlFor="fullName" className="form-label-custom">
              Full Name
            </label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              className={`form-control-custom ${errors.fullName ? 'is-invalid-custom' : ''}`}
              placeholder="Oluwaseun Adebola"
              value={formData.fullName}
              onChange={handleChange}
            />
            {errors.fullName && (
              <p className="field-error">{errors.fullName}</p>
            )}
          </div>

          <div className="mb-3">
            <label htmlFor="email" className="form-label-custom">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              className={`form-control-custom ${errors.email ? 'is-invalid-custom' : ''}`}
              placeholder="oluwaseun@gmail.com"
              value={formData.email}
              onChange={handleChange}
            />
            {errors.email && (
              <p className="field-error">{errors.email}</p>
            )}
          </div>

          <div className="mb-3">
            <label htmlFor="phone" className="form-label-custom">
              Phone Number
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              className="form-control-custom"
              placeholder="080 000 000 00"
              value={formData.phone}
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <label htmlFor="message" className="form-label-custom">
              Type a message
            </label>
            <textarea
              id="message"
              name="message"
              className={`form-control-custom textarea-custom ${errors.message ? 'is-invalid-custom' : ''}`}
              placeholder="Tell me about your project"
              value={formData.message}
              onChange={handleChange}
            />
            {errors.message && (
              <p className="field-error">{errors.message}</p>
            )}
          </div>

          <button
            type="submit"
            className="btn-cta-filled contact-submit-button w-100 d-flex align-items-center justify-content-center gap-2 mt-4"
            disabled={isSubmitting}
          >
            <FiArrowUpRight aria-hidden="true" />
            {isSubmitting ? 'Sending...' : 'Send Message'}
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contact;
