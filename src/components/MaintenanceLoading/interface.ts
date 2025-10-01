export interface MaintenanceLoadingProps {
  /**
   * Title of the maintenance message
   * @default "Website Under Maintenance"
   */
  title?: string;
  
  /**
   * Main message to display
   * @default "We're currently updating our systems to serve you better..."
   */
  message?: string;
  
  /**
   * Estimated completion time
   * @default "Expected to be back online shortly"
   */
  estimatedTime?: string;
  
  /**
   * Contact email for support
   */
  contactEmail?: string;
  
  /**
   * Additional details or instructions
   */
  additionalInfo?: string[];
}