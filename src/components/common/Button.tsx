import styled, { css } from 'styled-components';
import type { Theme } from '../../theme/theme';

interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  disabled?: boolean;
}

const getButtonStyles = (variant: string, theme: Theme) => {
  switch (variant) {
    case 'primary':
      return css`
        background: ${theme.colors.primary};
        color: ${theme.colors.white};
        border: 2px solid ${theme.colors.primary};
        
        &:hover {
          background: ${theme.colors.primaryDark};
          border-color: ${theme.colors.primaryDark};
        }
      `;
    case 'secondary':
      return css`
        background: ${theme.colors.secondary};
        color: ${theme.colors.white};
        border: 2px solid ${theme.colors.secondary};
        
        &:hover {
          background: #1D4ED8;
          border-color: #1D4ED8;
        }
      `;
    case 'outline':
      return css`
        background: transparent;
        color: ${theme.colors.primary};
        border: 2px solid ${theme.colors.primary};
        
        &:hover {
          background: ${theme.colors.primary};
          color: ${theme.colors.white};
        }
      `;
    case 'ghost':
      return css`
        background: transparent;
        color: ${theme.colors.text};
        border: 2px solid transparent;
        
        &:hover {
          background: ${theme.colors.surface};
        }
      `;
    default:
      return css`
        background: ${theme.colors.primary};
        color: ${theme.colors.white};
        border: 2px solid ${theme.colors.primary};
      `;
  }
};

const getSizeStyles = (size: string, theme: Theme) => {
  switch (size) {
    case 'sm':
      return css`
        padding: ${theme.spacing.xs} ${theme.spacing.sm};
        font-size: ${theme.fontSizes.sm};
      `;
    case 'md':
      return css`
        padding: ${theme.spacing.sm} ${theme.spacing.md};
        font-size: ${theme.fontSizes.md};
      `;
    case 'lg':
      return css`
        padding: ${theme.spacing.md} ${theme.spacing.lg};
        font-size: ${theme.fontSizes.lg};
      `;
    default:
      return css`
        padding: ${theme.spacing.sm} ${theme.spacing.md};
        font-size: ${theme.fontSizes.md};
      `;
  }
};

export const Button = styled.button<ButtonProps>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing.xs};
  font-family: ${({ theme }) => theme.fonts.primary};
  font-weight: 600;
  border-radius: ${({ theme }) => theme.borderRadius.md};
  cursor: pointer;
  transition: all 0.2s ease-in-out;
  text-decoration: none;
  outline: none;
  position: relative;
  overflow: hidden;
  
  ${({ variant = 'primary', theme }) => getButtonStyles(variant, theme)}
  ${({ size = 'md', theme }) => getSizeStyles(size, theme)}
  
  ${({ fullWidth }) =>
    fullWidth &&
    css`
      width: 100%;
    `}
  
  ${({ disabled, theme }) =>
    disabled &&
    css`
      opacity: 0.5;
      cursor: not-allowed;
      
      &:hover {
        background: ${theme.colors.primary};
        border-color: ${theme.colors.primary};
      }
    `}
  
  &:focus {
    outline: none;
    box-shadow: 0 0 0 3px rgba(255, 107, 53, 0.2);
  }
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(
      90deg,
      transparent,
      rgba(255, 255, 255, 0.2),
      transparent
    );
    transition: left 0.5s;
  }
  
  &:hover::before {
    left: 100%;
  }
`;
