import React from 'react';
import styled from 'styled-components';
import { Container, Section, Grid, FlexBox } from '../components/common/Layout';
import { Button } from '../components/common/Button';
import { useSiteConfig } from '../hooks/useApi';

const PageHeader = styled.div`
  background: linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('/images/about-hero.jpg');
  background-size: cover;
  background-position: center;
  color: ${({ theme }) => theme.colors.white};
  padding: ${({ theme }) => theme.spacing.xxl} 0;
  text-align: center;
`;

const PageTitle = styled.h1`
  font-size: ${({ theme }) => theme.fontSizes.xxxl};
  font-weight: 700;
  margin-bottom: ${({ theme }) => theme.spacing.sm};
  
  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
    font-size: 3.5rem;
  }
`;

const PageSubtitle = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.xl};
  opacity: 0.9;
  max-width: 600px;
  margin: 0 auto;
`;

const StorySection = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${({ theme }) => theme.spacing.xxl};
  align-items: center;
  margin-bottom: ${({ theme }) => theme.spacing.xxl};
  
  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
    gap: ${({ theme }) => theme.spacing.lg};
  }
`;

const StoryContent = styled.div`
  h2 {
    font-size: ${({ theme }) => theme.fontSizes.xxl};
    font-weight: 700;
    margin-bottom: ${({ theme }) => theme.spacing.lg};
    color: ${({ theme }) => theme.colors.text};
  }
  
  p {
    font-size: ${({ theme }) => theme.fontSizes.lg};
    line-height: 1.7;
    color: ${({ theme }) => theme.colors.textSecondary};
    margin-bottom: ${({ theme }) => theme.spacing.md};
  }
`;

const StoryImage = styled.img`
  width: 100%;
  height: 400px;
  object-fit: cover;
  border-radius: ${({ theme }) => theme.borderRadius.lg};
`;

const StatsSection = styled.div`
  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.white};
  padding: ${({ theme }) => theme.spacing.xxl} 0;
  text-align: center;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: ${({ theme }) => theme.spacing.lg};
`;

const StatItem = styled.div`
  .number {
    font-size: 3rem;
    font-weight: 700;
    display: block;
    margin-bottom: ${({ theme }) => theme.spacing.xs};
  }
  
  .label {
    font-size: ${({ theme }) => theme.fontSizes.lg};
    opacity: 0.9;
  }
`;

const ValuesSection = styled.div`
  text-align: center;
  margin-bottom: ${({ theme }) => theme.spacing.xxl};
  
  h2 {
    font-size: ${({ theme }) => theme.fontSizes.xxl};
    font-weight: 700;
    margin-bottom: ${({ theme }) => theme.spacing.lg};
    color: ${({ theme }) => theme.colors.text};
  }
  
  p {
    font-size: ${({ theme }) => theme.fontSizes.lg};
    color: ${({ theme }) => theme.colors.textSecondary};
    max-width: 600px;
    margin: 0 auto ${({ theme }) => theme.spacing.xl};
    line-height: 1.7;
  }
`;

const ValueCard = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  padding: ${({ theme }) => theme.spacing.xl};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  text-align: center;
  border: 1px solid ${({ theme }) => theme.colors.border};
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: ${({ theme }) => theme.shadows.lg};
  }
  
  .icon {
    font-size: 3rem;
    margin-bottom: ${({ theme }) => theme.spacing.md};
  }
  
  h3 {
    font-size: ${({ theme }) => theme.fontSizes.xl};
    font-weight: 600;
    margin-bottom: ${({ theme }) => theme.spacing.sm};
    color: ${({ theme }) => theme.colors.text};
  }
  
  p {
    color: ${({ theme }) => theme.colors.textSecondary};
    line-height: 1.6;
  }
`;

const TeamSection = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  padding: ${({ theme }) => theme.spacing.xxl} 0;
  
  h2 {
    font-size: ${({ theme }) => theme.fontSizes.xxl};
    font-weight: 700;
    text-align: center;
    margin-bottom: ${({ theme }) => theme.spacing.lg};
    color: ${({ theme }) => theme.colors.text};
  }
  
  p {
    font-size: ${({ theme }) => theme.fontSizes.lg};
    color: ${({ theme }) => theme.colors.textSecondary};
    text-align: center;
    max-width: 600px;
    margin: 0 auto ${({ theme }) => theme.spacing.xl};
    line-height: 1.7;
  }
`;

const TeamGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: ${({ theme }) => theme.spacing.lg};
`;

const TeamMember = styled.div`
  text-align: center;
  
  .avatar {
    width: 150px;
    height: 150px;
    border-radius: ${({ theme }) => theme.borderRadius.full};
    object-fit: cover;
    margin: 0 auto ${({ theme }) => theme.spacing.md};
    border: 4px solid ${({ theme }) => theme.colors.primary};
  }
  
  h4 {
    font-size: ${({ theme }) => theme.fontSizes.lg};
    font-weight: 600;
    margin-bottom: ${({ theme }) => theme.spacing.xs};
    color: ${({ theme }) => theme.colors.text};
  }
  
  .role {
    color: ${({ theme }) => theme.colors.primary};
    font-weight: 500;
    margin-bottom: ${({ theme }) => theme.spacing.sm};
  }
  
  p {
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: ${({ theme }) => theme.fontSizes.sm};
    line-height: 1.6;
  }
`;

const CTASection = styled.div`
  text-align: center;
  padding: ${({ theme }) => theme.spacing.xxl} 0;
  
  h2 {
    font-size: ${({ theme }) => theme.fontSizes.xxl};
    font-weight: 700;
    margin-bottom: ${({ theme }) => theme.spacing.md};
    color: ${({ theme }) => theme.colors.text};
  }
  
  p {
    font-size: ${({ theme }) => theme.fontSizes.lg};
    color: ${({ theme }) => theme.colors.textSecondary};
    margin-bottom: ${({ theme }) => theme.spacing.lg};
    max-width: 500px;
    margin-left: auto;
    margin-right: auto;
  }
`;

export const AboutPage: React.FC = () => {
  const { data: siteConfig } = useSiteConfig();

  const stats = [
    { number: '15+', label: 'Years of Experience' },
    { number: '500+', label: 'Happy Clients' },
    { number: '1000+', label: 'Projects Completed' },
    { number: '50+', label: 'Expert Team Members' }
  ];

  const values = [
    {
      icon: '🏆',
      title: 'Quality Excellence',
      description: 'We source only the highest quality materials from trusted manufacturers and brands.'
    },
    {
      icon: '🤝',
      title: 'Customer Focus',
      description: 'Our customers are at the heart of everything we do. We provide personalized service and support.'
    },
    {
      icon: '⚡',
      title: 'Innovation',
      description: 'We stay ahead of industry trends and continuously improve our products and services.'
    },
    {
      icon: '🌍',
      title: 'Sustainability',
      description: 'We are committed to environmental responsibility and sustainable business practices.'
    }
  ];

  const teamMembers = [
    {
      name: 'Ahmed Al-Mansouri',
      role: 'CEO & Founder',
      avatar: '/images/team/ceo.jpg',
      description: 'Leading the company with over 20 years of experience in the construction industry.'
    },
    {
      name: 'Sarah Johnson',
      role: 'Operations Manager',
      avatar: '/images/team/ops-manager.jpg',
      description: 'Ensuring smooth operations and exceptional customer service across all departments.'
    },
    {
      name: 'Mohammed Hassan',
      role: 'Technical Director',
      avatar: '/images/team/tech-director.jpg',
      description: 'Expert in construction materials with deep knowledge of industry standards and innovations.'
    },
    {
      name: 'Lisa Chen',
      role: 'Sales Manager',
      avatar: '/images/team/sales-manager.jpg',
      description: 'Building strong relationships with clients and helping them find the right solutions.'
    }
  ];

  return (
    <>
      <PageHeader>
        <Container>
          <PageTitle>About {siteConfig?.siteName || 'APEX Gulf Building'}</PageTitle>
          <PageSubtitle>
            {siteConfig?.tagline || 'Premium Construction Material Hub in Dubai'}
          </PageSubtitle>
        </Container>
      </PageHeader>

      <Section>
        <Container>
          <StorySection>
            <StoryContent>
              <h2>Our Story</h2>
              <p>
                Founded in 2008, APEX Gulf Building has grown from a small local supplier 
                to one of the leading building material distributors in the UAE. Our journey 
                began with a simple mission: to provide construction professionals with access 
                to the highest quality materials and tools from trusted global brands.
              </p>
              <p>
                Over the years, we have built strong partnerships with industry leaders like 
                Bosch, DeWalt, Stanley, Makita, and 3M, ensuring our customers have access to 
                the latest innovations and most reliable products in the market.
              </p>
              <p>
                Today, we serve hundreds of construction companies, contractors, and 
                professionals across Dubai and the wider UAE region, helping them build 
                better, safer, and more efficiently.
              </p>
            </StoryContent>
            <StoryImage 
              src="/images/about-story.jpg" 
              alt="APEX Gulf Building warehouse"
              onError={(e) => {
                e.currentTarget.src = '/images/placeholder-about.jpg';
              }}
            />
          </StorySection>
        </Container>
      </Section>

      <StatsSection>
        <Container>
          <StatsGrid>
            {stats.map((stat, index) => (
              <StatItem key={index}>
                <span className="number">{stat.number}</span>
                <span className="label">{stat.label}</span>
              </StatItem>
            ))}
          </StatsGrid>
        </Container>
      </StatsSection>

      <Section>
        <Container>
          <ValuesSection>
            <h2>Our Values</h2>
            <p>
              These core values guide everything we do and help us deliver exceptional 
              service to our customers while building a sustainable business for the future.
            </p>
            <Grid columns={2} gap="2rem">
              {values.map((value, index) => (
                <ValueCard key={index}>
                  <div className="icon">{value.icon}</div>
                  <h3>{value.title}</h3>
                  <p>{value.description}</p>
                </ValueCard>
              ))}
            </Grid>
          </ValuesSection>
        </Container>
      </Section>

      <TeamSection>
        <Container>
          <h2>Meet Our Team</h2>
          <p>
            Our experienced team of professionals is dedicated to providing you with 
            expert advice, quality products, and exceptional service.
          </p>
          <TeamGrid>
            {teamMembers.map((member, index) => (
              <TeamMember key={index}>
                <img 
                  className="avatar"
                  src={member.avatar} 
                  alt={member.name}
                  onError={(e) => {
                    e.currentTarget.src = '/images/placeholder-avatar.jpg';
                  }}
                />
                <h4>{member.name}</h4>
                <div className="role">{member.role}</div>
                <p>{member.description}</p>
              </TeamMember>
            ))}
          </TeamGrid>
        </Container>
      </TeamSection>

      <Section>
        <Container>
          <CTASection>
            <h2>Ready to Work With Us?</h2>
            <p>
              Get in touch with our team to discuss your project requirements 
              and discover how we can help you achieve your construction goals.
            </p>
            <FlexBox justify="center" gap="1rem">
              <Button variant="primary" size="lg">
                Contact Us Today
              </Button>
              <Button variant="outline" size="lg">
                Request Quote
              </Button>
            </FlexBox>
          </CTASection>
        </Container>
      </Section>
    </>
  );
};
