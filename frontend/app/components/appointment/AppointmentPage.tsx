import { AppointmentWizardForm } from "./AppointmentWizardForm";

export function AppointmentPage() {
  return (
    <div className="appointment-page-wrapper">
      <h1 className="sr-only">
        Book Ayurvedic Consultation &amp; Panchakarma Appointment at Susrutha Ayurveda, Kowdiar &amp; Kattakada
      </h1>
      <AppointmentWizardForm />
    </div>
  );
}

