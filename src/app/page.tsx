import MaintenanceLoading from '@/components/MaintenanceLoading';

export default function Home() {
  return (
    <MaintenanceLoading
      title="Website Under Construction"
      message="We're currently working to improve your experience. Our team is diligently enhancing system performance, updating security features, and implementing new functionality."
      estimatedTime="We'll be back shortly."
      contactEmail="kmaristx@gmail.com"
      additionalInfo={[
        "All your data is safe and secure during this construction window",
        "You will be automatically redirected once the system is back online",
        "No action is required on your part - just sit tight!",
        "Thank you for your patience and understanding"
      ]}
    />
  );
}