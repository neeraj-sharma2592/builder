import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { Facebook, Twitter, Instagram, Linkedin, Phone, Mail, MapPin, Clock } from 'lucide-react';
import { Container, FlexBox, Grid } from '../common/Layout';
import { useSiteConfig } from '../../hooks/useApi';

const FooterWrapper = styled.footer`
  background: ${({ theme }) => theme.colors.text};
  color: ${({ theme }) => theme.colors.white};
  margin-top: auto;
`;

const FooterMain = styled.div`
  padding: ${({ theme }) => theme.spacing.xxl} 0 ${({ theme }) => theme.spacing.xl} 0;
`;

const FooterSection = styled.div`
  h3 {
    font-size: ${({ theme }) => theme.fontSizes.lg};
    font-weight: 600;
    margin-bottom: ${({ theme }) => theme.spacing.md};
    color: ${({ theme }) => theme.colors.white};
  }
`;

const FooterLogo = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
  margin-bottom: ${({ theme }) => theme.spacing.md};
  
  img {
    height: 50px;
    width: auto;
    filter: brightness(0) invert(1);
  }
  
  div {
    font-size: ${({ theme }) => theme.fontSizes.xl};
    font-weight: 700;
    font-family: ${({ theme }) => theme.fonts.secondary};
  }
`;

const FooterDescription = styled.p`
  color: rgba(255, 255, 255, 0.8);
  line-height: 1.6;
  margin-bottom: ${({ theme }) => theme.spacing.md};
`;

const ContactList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`;

const ContactItem = styled.li`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
  margin-bottom: ${({ theme }) => theme.spacing.sm};
  color: rgba(255, 255, 255, 0.8);
  
  a {
    color: rgba(255, 255, 255, 0.8);
    text-decoration: none;
    
    &:hover {
      color: ${({ theme }) => theme.colors.primary};
    }
  }
`;

const QuickLinks = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`;

const QuickLink = styled.li`
  margin-bottom: ${({ theme }) => theme.spacing.sm};
  
  a {
    color: rgba(255, 255, 255, 0.8);
    text-decoration: none;
    transition: color 0.2s;
    
    &:hover {
      color: ${({ theme }) => theme.colors.primary};
    }
  }
`;

const CategoryLinks = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`;

const CategoryLink = styled.li`
  margin-bottom: ${({ theme }) => theme.spacing.sm};
  
  a {
    color: rgba(255, 255, 255, 0.8);
    text-decoration: none;
    transition: color 0.2s;
    
    &:hover {
      color: ${({ theme }) => theme.colors.primary};
    }
  }
`;

const SocialLinks = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.sm};
  margin-top: ${({ theme }) => theme.spacing.md};
`;

const SocialLink = styled.a`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  background: rgba(255, 255, 255, 0.1);
  color: rgba(255, 255, 255, 0.8);
  border-radius: ${({ theme }) => theme.borderRadius.md};
  text-decoration: none;
  transition: all 0.2s;
  
  &:hover {
    background: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.white};
    transform: translateY(-2px);
  }
`;

const PaymentMethods = styled.div`
  margin-top: ${({ theme }) => theme.spacing.md};
  
  img {
    height: 40px;
    width: auto;
  }
`;

const FooterBottom = styled.div`
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  padding: ${({ theme }) => theme.spacing.md} 0;
  text-align: center;
  color: rgba(255, 255, 255, 0.6);
  font-size: ${({ theme }) => theme.fontSizes.sm};
`;

export const Footer: React.FC = () => {
  const { data: siteConfig } = useSiteConfig();

  const quickLinks = [
    { label: 'Home', path: '/' },
    { label: 'About Us', path: '/about' },
    { label: 'Products', path: '/products' },
    { label: 'Brands', path: '/brands' },
    { label: 'Contact', path: '/contact' },
    { label: 'Privacy Policy', path: '/privacy' },
    { label: 'Terms of Service', path: '/terms' },
  ];

  const popularCategories = [
    { label: 'Power Tools', path: '/categories/power-tools' },
    { label: 'Hand Tools', path: '/categories/hand-tools' },
    { label: 'Safety Products', path: '/categories/safety-products' },
    { label: 'Plumbing Products', path: '/categories/plumbing-products' },
    { label: 'Welding Products', path: '/categories/welding-products' },
    { label: 'Electrical Products', path: '/categories/electrical-products' },
  ];

  return (
    <FooterWrapper>
      <FooterMain>
        <Container>
          <Grid columns={4} gap="2rem">
            <FooterSection>
              <FooterLogo>
                <img 
                  src={siteConfig?.logo || '/images/logo.png'} 
                  alt={siteConfig?.siteName || 'APEX Gulf Building'}
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
                <div>{siteConfig?.siteName || 'APEX Gulf Building'}</div>
              </FooterLogo>
              <FooterDescription>
                {siteConfig?.tagline || 'Premium Construction Material Hub in Dubai'}. 
                We provide high-quality building materials and tools from leading brands 
                to construction professionals across the UAE.
              </FooterDescription>
              <SocialLinks>
                {siteConfig?.socialLinks?.facebook && (
                  <SocialLink href={siteConfig.socialLinks.facebook} target="_blank" rel="noopener noreferrer">
                    <Facebook size={20} />
                  </SocialLink>
                )}
                {siteConfig?.socialLinks?.twitter && (
                  <SocialLink href={siteConfig.socialLinks.twitter} target="_blank" rel="noopener noreferrer">
                    <Twitter size={20} />
                  </SocialLink>
                )}
                {siteConfig?.socialLinks?.instagram && (
                  <SocialLink href={siteConfig.socialLinks.instagram} target="_blank" rel="noopener noreferrer">
                    <Instagram size={20} />
                  </SocialLink>
                )}
                {siteConfig?.socialLinks?.linkedin && (
                  <SocialLink href={siteConfig.socialLinks.linkedin} target="_blank" rel="noopener noreferrer">
                    <Linkedin size={20} />
                  </SocialLink>
                )}
              </SocialLinks>
            </FooterSection>

            <FooterSection>
              <h3>Quick Links</h3>
              <QuickLinks>
                {quickLinks.map((link) => (
                  <QuickLink key={link.path}>
                    <Link to={link.path}>{link.label}</Link>
                  </QuickLink>
                ))}
              </QuickLinks>
            </FooterSection>

            <FooterSection>
              <h3>Popular Categories</h3>
              <CategoryLinks>
                {popularCategories.map((category) => (
                  <CategoryLink key={category.path}>
                    <Link to={category.path}>{category.label}</Link>
                  </CategoryLink>
                ))}
              </CategoryLinks>
            </FooterSection>

            <FooterSection>
              <h3>Contact Us</h3>
              {siteConfig && (
                <ContactList>
                  <ContactItem>
                    <Phone size={18} />
                    <a href={`tel:${siteConfig.contactInfo.phone}`}>
                      {siteConfig.contactInfo.phone}
                    </a>
                  </ContactItem>
                  <ContactItem>
                    <Mail size={18} />
                    <a href={`mailto:${siteConfig.contactInfo.email}`}>
                      {siteConfig.contactInfo.email}
                    </a>
                  </ContactItem>
                  <ContactItem>
                    <MapPin size={18} />
                    <span>{siteConfig.contactInfo.address}</span>
                  </ContactItem>
                  <ContactItem>
                    <Clock size={18} />
                    <span>{siteConfig.contactInfo.workingHours}</span>
                  </ContactItem>
                </ContactList>
              )}
              <PaymentMethods>
                <img 
                  src="/images/payment-methods.png" 
                  alt="Secure payment methods"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </PaymentMethods>
            </FooterSection>
          </Grid>
        </Container>
      </FooterMain>

      <FooterBottom>
        <Container>
          <FlexBox justify="between" align="center">
            <div>
              © {new Date().getFullYear()} {siteConfig?.siteName || 'APEX Gulf Building'}. 
              All rights reserved.
            </div>
            <div>
              Designed with ❤️ for construction professionals
            </div>
          </FlexBox>
        </Container>
      </FooterBottom>
    </FooterWrapper>
  );
};
