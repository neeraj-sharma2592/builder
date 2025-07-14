import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, Mail } from 'lucide-react';
import { Container, FlexBox } from '../common/Layout';
import { useSiteConfig } from '../../hooks/useApi';

const HeaderWrapper = styled.header`
  position: sticky;
  top: 0;
  z-index: ${({ theme }) => theme.zIndex.sticky};
  background: ${({ theme }) => theme.colors.background};
  box-shadow: ${({ theme }) => theme.shadows.sm};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`;

const TopBar = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  padding: ${({ theme }) => theme.spacing.xs} 0;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  
  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    display: none;
  }
`;

const TopBarContent = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: ${({ theme }) => theme.fontSizes.sm};
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const ContactInfo = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.md};
  align-items: center;
`;

const ContactItem = styled.a`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.xs};
  color: ${({ theme }) => theme.colors.textSecondary};
  text-decoration: none;
  
  &:hover {
    color: ${({ theme }) => theme.colors.primary};
  }
`;

const MainHeader = styled.div`
  padding: ${({ theme }) => theme.spacing.sm} 0;
`;

const Logo = styled(Link)`
  display: flex;
  flex-direction: column;
  text-decoration: none;
  color: ${({ theme }) => theme.colors.text};
  font-family: ${({ theme }) => theme.fonts.secondary};
  line-height: 1.2;
  
  &:hover {
    color: ${({ theme }) => theme.colors.primary};
  }
`;

const LogoText = styled.div`
  display: flex;
  flex-direction: column;
`;

const CompanyName = styled.div`
  font-size: ${({ theme }) => theme.fontSizes.xxl};
  font-weight: 700;
  color: ${({ theme }) => theme.colors.primary};
  text-transform: uppercase;
  letter-spacing: 0.5px;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    font-size: ${({ theme }) => theme.fontSizes.xl};
  }
`;

const Tagline = styled.div`
  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: 500;
  color: ${({ theme }) => theme.colors.textSecondary};
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-top: 2px;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    font-size: ${({ theme }) => theme.fontSizes.xs};
    letter-spacing: 0.5px;
  }
`;

const HeaderActions = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
`;

const MobileMenuToggle = styled.button`
  background: none;
  border: none;
  color: ${({ theme }) => theme.colors.text};
  cursor: pointer;
  padding: ${({ theme }) => theme.spacing.xs};
  
  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
    display: none;
  }
`;

const Navigation = styled.nav`
  background: ${({ theme }) => theme.colors.primary};
  
  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    display: none;
  }
`;

const NavList = styled.ul`
  display: flex;
  list-style: none;
  margin: 0;
  padding: 0;
`;

const NavItem = styled.li`
  position: relative;
`;

const NavLink = styled(Link)`
  display: block;
  padding: ${({ theme }) => theme.spacing.sm} ${({ theme }) => theme.spacing.md};
  color: ${({ theme }) => theme.colors.white};
  text-decoration: none;
  font-weight: 500;
  transition: background-color 0.2s;
  
  &:hover {
    background: rgba(255, 255, 255, 0.1);
  }
`;

const MobileMenu = styled(motion.div)`
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background: ${({ theme }) => theme.colors.background};
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  z-index: ${({ theme }) => theme.zIndex.modal};
`;

const MobileNavList = styled.ul`
  list-style: none;
  margin: 0;
  padding: ${({ theme }) => theme.spacing.sm} 0;
`;

const MobileNavItem = styled.li``;

const MobileNavLink = styled(Link)`
  display: block;
  padding: ${({ theme }) => theme.spacing.sm} ${({ theme }) => theme.spacing.md};
  color: ${({ theme }) => theme.colors.text};
  text-decoration: none;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  
  &:hover {
    background: ${({ theme }) => theme.colors.surface};
  }
`;

export const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { data: siteConfig } = useSiteConfig();

  const navigationItems = [
    { label: 'Home', path: '/' },
    { label: 'Products', path: '/products' },
    { label: 'Categories', path: '/categories' },
    { label: 'Brands', path: '/brands' },
    { label: 'About Us', path: '/about' },
    { label: 'Contact', path: '/contact' },
  ];

  return (
    <HeaderWrapper>
      {siteConfig && (
        <TopBar>
          <Container>
            <TopBarContent>
              <ContactInfo>
                <ContactItem href={`tel:${siteConfig.contactInfo.phone}`}>
                  <Phone size={16} />
                  {siteConfig.contactInfo.phone}
                </ContactItem>
                <ContactItem href={`mailto:${siteConfig.contactInfo.email}`}>
                  <Mail size={16} />
                  {siteConfig.contactInfo.email}
                </ContactItem>
              </ContactInfo>
              <div>{siteConfig.contactInfo.workingHours}</div>
            </TopBarContent>
          </Container>
        </TopBar>
      )}
      
      <MainHeader>
        <Container>
          <FlexBox align="center" justify="between">
            <Logo to="/">
              <LogoText>
                <CompanyName>RaVenisa</CompanyName>
                <Tagline>Built to last delivered fast</Tagline>
              </LogoText>
            </Logo>

            <HeaderActions>
              <MobileMenuToggle onClick={() => setIsMenuOpen(!isMenuOpen)}>
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </MobileMenuToggle>
            </HeaderActions>
          </FlexBox>
        </Container>
      </MainHeader>

      <Navigation>
        <Container>
          <NavList>
            {navigationItems.map((item) => (
              <NavItem key={item.path}>
                <NavLink to={item.path}>{item.label}</NavLink>
              </NavItem>
            ))}
          </NavList>
        </Container>
      </Navigation>

      <AnimatePresence>
        {isMenuOpen && (
          <MobileMenu
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
          >
            <Container>
              <MobileNavList>
                {navigationItems.map((item) => (
                  <MobileNavItem key={item.path}>
                    <MobileNavLink 
                      to={item.path} 
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item.label}
                    </MobileNavLink>
                  </MobileNavItem>
                ))}
              </MobileNavList>
            </Container>
          </MobileMenu>
        )}
      </AnimatePresence>
    </HeaderWrapper>
  );
};
