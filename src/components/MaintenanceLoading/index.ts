/**
 * MaintenanceLoading Component
 * 
 * A comprehensive maintenance mode page component that provides users
 * with clear, informative feedback during system maintenance periods.
 * 
 * Features:
 * - Fully responsive design with mobile optimization
 * - Animated loading indicators (floating gear icon, rotating gradients)
 * - Customizable messaging and time estimates
 * - Support for additional information lists
 * - Optional contact information display
 * - Fully typed with TypeScript
 * - Uses MUI theme system with styled components
 * 
 * @example
 * ```tsx
 * import MaintenanceLoading from '@/components/MaintenanceLoading';
 * 
 * function App() {
 *   return (
 *     <MaintenanceLoading
 *       title="Scheduled Maintenance"
 *       estimatedTime="Expected completion: 3:00 PM EST"
 *       contactEmail="support@example.com"
 *     />
 *   );
 * }
 * ```
 */

export { default } from './MaintenanceLoading';
export type { MaintenanceLoadingProps } from './interface';
export * from './elements';