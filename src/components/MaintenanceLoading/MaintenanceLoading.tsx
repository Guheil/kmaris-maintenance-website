'use client';

import React from 'react';
import Image from 'next/image';
import { ThemeProvider } from '@mui/material/styles';
import { theme } from '@/theme/theme';
import { MaintenanceLoadingProps } from './interface';
import {
  MaintenanceContainer,
  ContentWrapper,
  IconWrapper,
  MainTitle,
  MainMessage,
  TimeEstimate,
  InfoList,
  InfoItem,
  ContactInfo,
  ConstructionIcon,
  StatusBadge,
} from './elements';

/**
 * MaintenanceLoading Component
 * 
 * Professional maintenance mode component for KMARIS Immigration Services
 * with clean, minimalist design and informative messaging.
 */
const MaintenanceLoading: React.FC<MaintenanceLoadingProps> = ({
  title = "Website Under Maintenance",
  message = "We're currently updating our systems to serve you better. Our team is implementing important improvements to enhance your experience with our immigration services.",
  estimatedTime = "Expected to be back online shortly",
  contactEmail,
  additionalInfo = [
    "All submitted applications and documents remain secure",
    "Our team will respond to pending inquiries once systems are restored",
    "For urgent matters, please contact us via the email below",
    "We appreciate your patience and understanding"
  ],
}) => {
  return (
    <ThemeProvider theme={theme}>
      <MaintenanceContainer>
        <ContentWrapper>
          <StatusBadge>
            Scheduled Maintenance
          </StatusBadge>
          
          <IconWrapper>
            <ConstructionIcon>
              <Image
                src="/logoOriginal.png"
                alt="Maintenance Icon"
                width={200}
                height={200}
                style={{ objectFit: 'contain' }}
              />
            </ConstructionIcon>
          </IconWrapper>
          
          <MainTitle variant="h1">
            {title}
          </MainTitle>
          
          <MainMessage variant="body1">
            {message}
          </MainMessage>
          
          <TimeEstimate variant="body2">
            {estimatedTime}
          </TimeEstimate>
          
          {/* {additionalInfo && additionalInfo.length > 0 && (
            <InfoList>
              {additionalInfo.map((info, index) => (
                <InfoItem key={index} variant="body2">
                  {info}
                </InfoItem>
              ))}
            </InfoList>
          )} */}
          
          {contactEmail && (
            <ContactInfo variant="body2">
              For urgent assistance, please contact us at{' '}
              <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
            </ContactInfo>
          )}
        </ContentWrapper>
      </MaintenanceContainer>
    </ThemeProvider>
  );
};

export default MaintenanceLoading;