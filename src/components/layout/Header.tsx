import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, Mail, Search, ShoppingCart, Sun, Moon } from 'lucide-react';
import { Container, FlexBox } from '../common/Layout';
import { Button } from '../common/Button';
import { useTheme } from '../../theme/ThemeProvider';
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
  align-items: center;
  gap: ${({ theme }) => theme.spacing.xs};
  text-decoration: none;
  color: ${({ theme }) => theme.colors.text};
  font-size: ${({ theme }) => theme.fontSizes.xl};
  font-weight: 700;
  font-family: ${({ theme }) => theme.fonts.secondary};
`;

const LogoImage = styled.img`
  height: 40px;
  width: auto;
`;

const SearchBar = styled.div`
  flex: 1;
  max-width: 400px;
  margin: 0 ${({ theme }) => theme.spacing.lg};
  position: relative;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    display: none;
  }
`;

const SearchInput = styled.input`
  width: 100%;
  padding: ${({ theme }) => theme.spacing.sm} ${({ theme }) => theme.spacing.md};
  padding-right: 50px;
  border: 2px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.full};
  font-size: ${({ theme }) => theme.fontSizes.md};
  background: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.text};
  
  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.primary};
  }
  
  &::placeholder {
    color: ${({ theme }) => theme.colors.textSecondary};
  }
`;

const SearchButton = styled.button`
  position: absolute;
  right: 8px;
  top: 50%;
  transform: translateY(-50%);
  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.white};
  border: none;
  border-radius: ${({ theme }) => theme.borderRadius.full};
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  
  &:hover {
    background: ${({ theme }) => theme.colors.primaryDark};
  }
`;

const HeaderActions = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
`;

const ThemeToggle = styled.button`
  background: none;
  border: none;
  color: ${({ theme }) => theme.colors.text};
  cursor: pointer;
  padding: ${({ theme }) => theme.spacing.xs};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  
  &:hover {
    background: ${({ theme }) => theme.colors.surface};
  }
`;

const CartButton = styled.button`
  background: none;
  border: none;
  color: ${({ theme }) => theme.colors.text};
  cursor: pointer;
  padding: ${({ theme }) => theme.spacing.xs};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  position: relative;
  
  &:hover {
    background: ${({ theme }) => theme.colors.surface};
  }
`;

const CartBadge = styled.span`
  position: absolute;
  top: -4px;
  right: -4px;
  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.white};
  border-radius: ${({ theme }) => theme.borderRadius.full};
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: ${({ theme }) => theme.fontSizes.xs};
  font-weight: 600;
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
  const [searchQuery, setSearchQuery] = useState('');
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const { data: siteConfig } = useSiteConfig();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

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
              <LogoImage 
                src={siteConfig?.logo || '/images/logo.png'} 
                alt={siteConfig?.siteName || 'APEX Gulf Building'}
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
              <div>
                <div>{siteConfig?.siteName || 'APEX Gulf Building'}</div>
                <div style={{ fontSize: '0.8em', fontWeight: 400, opacity: 0.8 }}>
                  {siteConfig?.tagline || 'Premium Construction Material Hub'}
                </div>
              </div>
            </Logo>

            <SearchBar>
              <form onSubmit={handleSearch}>
                <SearchInput
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <SearchButton type="submit">
                  <Search size={18} />
                </SearchButton>
              </form>
            </SearchBar>

            <HeaderActions>
              <ThemeToggle onClick={toggleTheme}>
                {isDark ? <Sun size={20} /> : <Moon size={20} />}
              </ThemeToggle>
              
              <CartButton>
                <ShoppingCart size={20} />
                <CartBadge>0</CartBadge>
              </CartButton>
              
              <Button variant="primary" size="sm">
                Get Quote
              </Button>
              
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
