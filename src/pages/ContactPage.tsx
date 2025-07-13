import React, { useState } from 'react';
import styled from 'styled-components';
import { Phone, Mail, MapPin, Clock, Send } from 'lucide-react';
import { Container, Section, Card } from '../components/common/Layout';
import { Button } from '../components/common/Button';
import { useSiteConfig } from '../hooks/useApi';

const PageHeader = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  padding: ${({ theme }) => theme.spacing.xl} 0;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`;

const PageTitle = styled.h1`
  font-size: ${({ theme }) => theme.fontSizes.xxxl};
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: ${({ theme }) => theme.spacing.sm};
  text-align: center;
`;

const PageDescription = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.lg};
  color: ${({ theme }) => theme.colors.textSecondary};
  text-align: center;
  max-width: 600px;
  margin: 0 auto;
`;

const ContactSection = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${({ theme }) => theme.spacing.xxl};
  
  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
    gap: ${({ theme }) => theme.spacing.lg};
  }
`;

const ContactInfo = styled.div`
  h2 {
    font-size: ${({ theme }) => theme.fontSizes.xxl};
    font-weight: 700;
    margin-bottom: ${({ theme }) => theme.spacing.lg};
    color: ${({ theme }) => theme.colors.text};
  }
  
  p {
    font-size: ${({ theme }) => theme.fontSizes.lg};
    color: ${({ theme }) => theme.colors.textSecondary};
    margin-bottom: ${({ theme }) => theme.spacing.xl};
    line-height: 1.7;
  }
`;

const ContactCard = styled(Card)`
  margin-bottom: ${({ theme }) => theme.spacing.lg};
  
  &:hover {
    transform: none;
  }
`;

const ContactItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: ${({ theme }) => theme.spacing.md};
  
  .icon {
    background: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.white};
    width: 48px;
    height: 48px;
    border-radius: ${({ theme }) => theme.borderRadius.md};
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }
  
  .content {
    h3 {
      font-size: ${({ theme }) => theme.fontSizes.lg};
      font-weight: 600;
      margin-bottom: ${({ theme }) => theme.spacing.xs};
      color: ${({ theme }) => theme.colors.text};
    }
    
    p {
      color: ${({ theme }) => theme.colors.textSecondary};
      margin: 0;
    }
    
    a {
      color: ${({ theme }) => theme.colors.primary};
      text-decoration: none;
      
      &:hover {
        text-decoration: underline;
      }
    }
  }
`;

const ContactForm = styled.form`
  h2 {
    font-size: ${({ theme }) => theme.fontSizes.xxl};
    font-weight: 700;
    margin-bottom: ${({ theme }) => theme.spacing.lg};
    color: ${({ theme }) => theme.colors.text};
  }
`;

const FormGroup = styled.div`
  margin-bottom: ${({ theme }) => theme.spacing.md};
  
  label {
    display: block;
    font-size: ${({ theme }) => theme.fontSizes.sm};
    font-weight: 500;
    color: ${({ theme }) => theme.colors.text};
    margin-bottom: ${({ theme }) => theme.spacing.xs};
  }
`;

const FormInput = styled.input`
  width: 100%;
  padding: ${({ theme }) => theme.spacing.sm} ${({ theme }) => theme.spacing.md};
  border: 2px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  font-size: ${({ theme }) => theme.fontSizes.md};
  background: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.text};
  transition: border-color 0.2s;
  
  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.primary};
  }
  
  &::placeholder {
    color: ${({ theme }) => theme.colors.textSecondary};
  }
`;

const FormTextarea = styled.textarea`
  width: 100%;
  min-height: 120px;
  padding: ${({ theme }) => theme.spacing.sm} ${({ theme }) => theme.spacing.md};
  border: 2px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  font-size: ${({ theme }) => theme.fontSizes.md};
  background: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.text};
  font-family: ${({ theme }) => theme.fonts.primary};
  resize: vertical;
  transition: border-color 0.2s;
  
  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.primary};
  }
  
  &::placeholder {
    color: ${({ theme }) => theme.colors.textSecondary};
  }
`;

const FormRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${({ theme }) => theme.spacing.md};
  
  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
  }
`;

const MapSection = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  padding: ${({ theme }) => theme.spacing.xxl} 0;
  
  h2 {
    font-size: ${({ theme }) => theme.fontSizes.xxl};
    font-weight: 700;
    text-align: center;
    margin-bottom: ${({ theme }) => theme.spacing.lg};
    color: ${({ theme }) => theme.colors.text};
  }
`;

const MapContainer = styled.div`
  width: 100%;
  height: 400px;
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.colors.border};
  
  iframe {
    width: 100%;
    height: 100%;
    border: none;
  }
`;

const QuickContact = styled.div`
  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.white};
  padding: ${({ theme }) => theme.spacing.xl};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  text-align: center;
  margin-top: ${({ theme }) => theme.spacing.xl};
  
  h3 {
    font-size: ${({ theme }) => theme.fontSizes.xl};
    font-weight: 600;
    margin-bottom: ${({ theme }) => theme.spacing.sm};
  }
  
  p {
    margin-bottom: ${({ theme }) => theme.spacing.md};
    opacity: 0.9;
  }
`;

interface FormData {
  name: string;
  email: string;
  phone: string;
  company: string;
  subject: string;
  message: string;
}

export const ContactPage: React.FC = () => {
  const { data: siteConfig } = useSiteConfig();
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    company: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      company: '',
      subject: '',
      message: ''
    });
    setIsSubmitting(false);
  };

  return (
    <>
      <PageHeader>
        <Container>
          <PageTitle>Contact Us</PageTitle>
          <PageDescription>
            Get in touch with our team for quotes, product information, 
            or any questions about our building materials and services.
          </PageDescription>
        </Container>
      </PageHeader>

      <Section>
        <Container>
          <ContactSection>
            <ContactInfo>
              <h2>Get in Touch</h2>
              <p>
                We're here to help you with all your building material needs. 
                Contact us today to discuss your project requirements or to get a 
                customized quote for your specific needs.
              </p>

              {siteConfig && (
                <>
                  <ContactCard>
                    <ContactItem>
                      <div className="icon">
                        <Phone size={24} />
                      </div>
                      <div className="content">
                        <h3>Phone</h3>
                        <p>
                          <a href={`tel:${siteConfig.contactInfo.phone}`}>
                            {siteConfig.contactInfo.phone}
                          </a>
                        </p>
                      </div>
                    </ContactItem>
                  </ContactCard>

                  <ContactCard>
                    <ContactItem>
                      <div className="icon">
                        <Mail size={24} />
                      </div>
                      <div className="content">
                        <h3>Email</h3>
                        <p>
                          <a href={`mailto:${siteConfig.contactInfo.email}`}>
                            {siteConfig.contactInfo.email}
                          </a>
                        </p>
                      </div>
                    </ContactItem>
                  </ContactCard>

                  <ContactCard>
                    <ContactItem>
                      <div className="icon">
                        <MapPin size={24} />
                      </div>
                      <div className="content">
                        <h3>Address</h3>
                        <p>{siteConfig.contactInfo.address}</p>
                      </div>
                    </ContactItem>
                  </ContactCard>

                  <ContactCard>
                    <ContactItem>
                      <div className="icon">
                        <Clock size={24} />
                      </div>
                      <div className="content">
                        <h3>Working Hours</h3>
                        <p>{siteConfig.contactInfo.workingHours}</p>
                      </div>
                    </ContactItem>
                  </ContactCard>
                </>
              )}

              <QuickContact>
                <h3>Need Immediate Assistance?</h3>
                <p>Call us directly for urgent inquiries or immediate support.</p>
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={() => window.location.href = `tel:${siteConfig?.contactInfo.phone}`}
                >
                  <Phone size={20} />
                  Call Now
                </Button>
              </QuickContact>
            </ContactInfo>

            <Card>
              <ContactForm onSubmit={handleSubmit}>
                <h2>Send us a Message</h2>
                
                <FormRow>
                  <FormGroup>
                    <label htmlFor="name">Name *</label>
                    <FormInput
                      id="name"
                      name="name"
                      type="text"
                      required
                      placeholder="Your full name"
                      value={formData.name}
                      onChange={handleInputChange}
                    />
                  </FormGroup>
                  
                  <FormGroup>
                    <label htmlFor="email">Email *</label>
                    <FormInput
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="your@email.com"
                      value={formData.email}
                      onChange={handleInputChange}
                    />
                  </FormGroup>
                </FormRow>

                <FormRow>
                  <FormGroup>
                    <label htmlFor="phone">Phone</label>
                    <FormInput
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="+971 50 123 4567"
                      value={formData.phone}
                      onChange={handleInputChange}
                    />
                  </FormGroup>
                  
                  <FormGroup>
                    <label htmlFor="company">Company</label>
                    <FormInput
                      id="company"
                      name="company"
                      type="text"
                      placeholder="Your company name"
                      value={formData.company}
                      onChange={handleInputChange}
                    />
                  </FormGroup>
                </FormRow>

                <FormGroup>
                  <label htmlFor="subject">Subject *</label>
                  <FormInput
                    id="subject"
                    name="subject"
                    type="text"
                    required
                    placeholder="What is this regarding?"
                    value={formData.subject}
                    onChange={handleInputChange}
                  />
                </FormGroup>

                <FormGroup>
                  <label htmlFor="message">Message *</label>
                  <FormTextarea
                    id="message"
                    name="message"
                    required
                    placeholder="Please describe your requirements or questions..."
                    value={formData.message}
                    onChange={handleInputChange}
                  />
                </FormGroup>

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  fullWidth
                  disabled={isSubmitting}
                >
                  <Send size={20} />
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </Button>
              </ContactForm>
            </Card>
          </ContactSection>
        </Container>
      </Section>

      <MapSection>
        <Container>
          <h2>Find Us</h2>
          <MapContainer>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d462560.6827486208!2d54.89733877303754!3d25.07725051825826!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f43496ad9c645%3A0xbde66e5084295162!2sDubai%20-%20United%20Arab%20Emirates!5e0!3m2!1sen!2sus!4v1642676394444!5m2!1sen!2sus"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="APEX Gulf Building Location"
            />
          </MapContainer>
        </Container>
      </MapSection>
    </>
  );
};
