'use client';

import { styled, Box, Typography } from '@mui/material';

export const MaintenanceContainer = styled(Box)(({ theme }) => ({
  height: '100vh',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  background: `linear-gradient(135deg, ${theme.palette.common.white}, ${theme.palette.grey['100']})`,
  padding: theme.spacing(3),
  overflow: 'auto',
}));

export const ContentWrapper = styled(Box)(({ theme }) => ({
  maxWidth: 640,
  width: '100%',
  textAlign: 'center',
  padding: theme.spacing(4, 3),
  margin: 'auto',
  
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(3, 2),
  },
}));

export const IconWrapper = styled(Box)(({ theme }) => ({
  marginBottom: theme.spacing(3),
  
}));

export const MainTitle = styled(Typography)(({ theme }) => ({
  color: '#1A1A1A',
  fontWeight: 700,
  marginBottom: theme.spacing(2),
  fontSize: '2rem',
  letterSpacing: '-0.03em',
  lineHeight: 1.2,
  
  [theme.breakpoints.down('sm')]: {
    fontSize: '1.5rem',
  },
}));

export const MainMessage = styled(Typography)(({ theme }) => ({
  color: theme.palette.navy.main,
  fontSize: '1rem',
  lineHeight: 1.6,
  maxWidth: 560,
  margin: '0 auto',
  marginBottom: theme.spacing(4),
  fontWeight: 400,
}));

export const TimeEstimate = styled(Typography)(({ theme }) => ({
  color: '#475569',
  fontWeight: 500,
  marginBottom: theme.spacing(1.5),
  fontSize: '0.875rem',
  padding: theme.spacing(1.5, 2.5),
  backgroundColor: '#FFFFFF',
  borderRadius: theme.spacing(1.5),
  display: 'inline-block',
  border: '1px solid #E2E8F0',
  boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)',
}));

export const InfoList = styled(Box)(({ theme }) => ({
  textAlign: 'left',
  marginTop: theme.spacing(4),
  padding: theme.spacing(3, 3.5),
  backgroundColor: theme.palette.common.white,
  borderRadius: theme.spacing(2),
  border: '1px solid #E2E8F0',
  maxWidth: 560,
  margin: `${theme.spacing(4)} auto 0`,
  boxShadow: '0 1px 3px rgba(0, 0, 0, 0.04)',
}));

export const InfoItem = styled(Typography)(({ theme }) => ({
  color: '#475569',
  fontSize: '0.875rem',
  marginBottom: theme.spacing(2),
  display: 'flex',
  alignItems: 'flex-start',
  lineHeight: 1.6,
  fontWeight: 400,
  
  '&::before': {
    content: '"•"',
    color: theme.palette.primary.main,
    fontWeight: 600,
    marginRight: theme.spacing(1.5),
    fontSize: '1.1rem',
    flexShrink: 0,
    marginTop: '1px',
  },
  
  '&:last-child': {
    marginBottom: 0,
  },
}));

export const ContactInfo = styled(Typography)(({ theme }) => ({
  marginTop: theme.spacing(4),
  color: '#64748B',
  fontSize: '0.875rem',
  fontWeight: 400,
  
  '& a': {
    color: theme.palette.primary.main,
    textDecoration: 'none',
    fontWeight: 500,
    transition: 'color 0.2s ease',
    
    '&:hover': {
      color: theme.palette.primary.main,
      textDecoration: 'underline',
    },
  },
}));

export const ConstructionIcon = styled(Box)(({ theme }) => ({
  width: 72,
  height: 72,
  margin: '0 auto',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}));

export const StatusBadge = styled(Box)(({ theme }) => ({
  display: 'inline-flex',
  alignItems: 'center',
  gap: theme.spacing(1),
  margin: "0 auto",
  padding: theme.spacing(0.75, 2),
  backgroundColor: theme.palette.navy.main,
  color: theme.palette.common.white,
  borderRadius: theme.spacing(5),
  fontSize: '0.75rem',
  fontWeight: 600,
  marginBottom: theme.spacing(3),
  border: '1px solid #FDE68A',
  textTransform: 'uppercase',
  letterSpacing: '0.05em',
}));