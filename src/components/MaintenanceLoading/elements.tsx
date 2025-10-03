'use client';

import { styled, Box, Typography } from '@mui/material';

export const MaintenanceContainer = styled(Box)(({ theme }) => ({
  height: '100vh',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  background: '#FFFFFF',
  backgroundImage: `
    radial-gradient(circle at 20% 30%, rgba(221, 28, 35, 0.02) 0%, transparent 50%),
    radial-gradient(circle at 80% 70%, rgba(0, 37, 66, 0.03) 0%, transparent 50%),
    radial-gradient(circle at 50% 50%, rgba(229, 229, 229, 0.3) 0%, transparent 70%)
  `,
  padding: theme.spacing(3),
  overflow: 'auto',
  position: 'relative',
}));

export const ContentWrapper = styled(Box)(({ theme }) => ({
  maxWidth: 680,
  width: '100%',
  textAlign: 'center',
  padding: theme.spacing(6, 4),
  margin: 'auto',
  position: 'relative',
  background: 'rgba(255, 255, 255, 0.7)',
  backdropFilter: 'blur(10px)',
  borderRadius: theme.spacing(3),
  border: '1px solid #E8ECEF',
  boxShadow: `
    0 1px 3px rgba(0, 0, 0, 0.02),
    0 10px 40px rgba(0, 37, 66, 0.04),
    inset 0 1px 0 rgba(255, 255, 255, 0.8)
  `,
  
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(4, 3),
    borderRadius: theme.spacing(2),
  },
}));

export const IconWrapper = styled(Box)(({ theme }) => ({
  marginBottom: theme.spacing(4),
  position: 'relative',
  
  '&::after': {
    content: '""',
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: '140px',
    height: '140px',
    background: 'radial-gradient(circle, rgba(221, 28, 35, 0.06) 0%, transparent 70%)',
    borderRadius: '50%',
    zIndex: -1,
  },
}));

export const MainTitle = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.primary,
  fontWeight: 700,
  marginBottom: theme.spacing(2.5),
  fontSize: '2.25rem',
  letterSpacing: '-0.04em',
  lineHeight: 1.1,
  
  [theme.breakpoints.down('sm')]: {
    fontSize: '1.75rem',
  },
}));

export const MainMessage = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.light,
  fontSize: '1.0625rem',
  lineHeight: 1.7,
  maxWidth: 580,
  margin: '0 auto',
  marginBottom: theme.spacing(4),
  fontWeight: 400,
  
  [theme.breakpoints.down('sm')]: {
    fontSize: '1rem',
  },
}));

export const TimeEstimate = styled(Typography)(({ theme }) => ({
  color: theme.palette.navy.main,
  fontWeight: 600,
  marginBottom: theme.spacing(2),
  fontSize: '0.9375rem',
  padding: theme.spacing(2, 3.5),
  background: 'linear-gradient(135deg, #FFFFFF 0%, #FAFAFA 100%)',
  borderRadius: theme.spacing(2),
  display: 'inline-block',
  border: '1.5px solid #E8ECEF',
  boxShadow: `
    0 2px 8px rgba(0, 37, 66, 0.06),
    0 1px 2px rgba(0, 0, 0, 0.02),
    inset 0 1px 0 rgba(255, 255, 255, 0.9)
  `,
  
  [theme.breakpoints.down('sm')]: {
    fontSize: '0.875rem',
    padding: theme.spacing(1.5, 2.5),
  },
}));

export const ContactInfo = styled(Typography)(({ theme }) => ({
  marginTop: theme.spacing(5),
  color: theme.palette.text.light,
  fontSize: '0.9375rem',
  fontWeight: 400,
  padding: theme.spacing(2.5, 3),
  background: theme.palette.grey[50],
  borderRadius: theme.spacing(1.5),
  border: '1px solid #E8ECEF',
  display: 'inline-block',
  
  '& a': {
    color: theme.palette.primary.main,
    textDecoration: 'none',
    fontWeight: 600,
    transition: 'color 0.2s ease',
    borderBottom: '1px solid transparent',
    
    '&:hover': {
      color: theme.palette.primary.light,
      borderBottom: `1px solid ${theme.palette.primary.light}`,
    },
  },
  
  [theme.breakpoints.down('sm')]: {
    fontSize: '0.875rem',
    padding: theme.spacing(2, 2.5),
  },
}));

export const ConstructionIcon = styled(Box)(({ theme }) => ({
  width: 100,
  height: 100,
  margin: '0 auto',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: '50%',
  padding: theme.spacing(2),
  
  [theme.breakpoints.down('sm')]: {
    width: 80,
    height: 80,
  },
}));

export const StatusBadge = styled(Box)(({ theme }) => ({
  display: 'inline-flex',
  alignItems: 'center',
  gap: theme.spacing(1),
  margin: "0 auto",
  padding: theme.spacing(1, 2.5),
  background: `linear-gradient(135deg, ${theme.palette.navy.main} 0%, ${theme.palette.navy.light} 100%)`,
  color: theme.palette.common.white,
  borderRadius: theme.spacing(5),
  fontSize: '0.6875rem',
  fontWeight: 700,
  marginBottom: theme.spacing(4),
  border: '1px solid rgba(255, 255, 255, 0.15)',
  boxShadow: `
    0 2px 8px rgba(0, 37, 66, 0.25),
    0 1px 2px rgba(0, 0, 0, 0.1),
    inset 0 1px 0 rgba(255, 255, 255, 0.15)
  `,
  textTransform: 'uppercase',
  letterSpacing: '0.08em',
  
  [theme.breakpoints.down('sm')]: {
    fontSize: '0.625rem',
    padding: theme.spacing(0.75, 2),
  },
}));