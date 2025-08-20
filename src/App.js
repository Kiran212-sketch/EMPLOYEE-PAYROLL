import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import DevSquadLanding from "./pages/DevSquadLanding";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ProtectedRoute from "./components/ProtectedRoute";
import Overview from "./pages/marketing/Overview";
import WebsiteMaintenance from "./pages/marketing/WebsiteMaintenance";
import ApplicationMaintenance from "./pages/marketing/ApplicationMaintenance";
import Consulting from "./pages/marketing/Consulting";
import Faqs from "./pages/marketing/Faqs";
import HelpDesk from "./pages/marketing/HelpDesk";
import JobApplicationForm from "./pages/forms/JobApplicationForm";
import EmployeePersonalDataForm from "./pages/forms/EmployeePersonalDataForm";
import IdentityAddressProofForm from "./pages/forms/IdentityAddressProofForm";
import BankAccountDetailsForm from "./pages/forms/BankAccountDetailsForm";
import EPFNominationForm from "./pages/forms/EPFNominationForm";
import ESICDeclarationForm from "./pages/forms/ESICDeclarationForm";
import IncomeTaxDeclarationForm from "./pages/forms/IncomeTaxDeclarationForm";
import NonDisclosureAgreementForm from "./pages/forms/NonDisclosureAgreementForm";
import PolicyAcknowledgementForm from "./pages/forms/PolicyAcknowledgementForm";
import ITAssetAllocationForm from "./pages/forms/ITAssetAllocationForm";
import BackgroundVerificationForm from "./pages/forms/BackgroundVerificationForm";
import LeaveApplicationForm from "./pages/forms/LeaveApplicationForm";
import WorkFromHomeForm from "./pages/forms/WorkFromHomeForm";
import ITAssetChangeForm from "./pages/forms/ITAssetChangeForm";
import TrainingNominationForm from "./pages/forms/TrainingNominationForm";
import ExpenseReimbursementForm from "./pages/forms/ExpenseReimbursementForm";
import TimesheetSubmissionForm from "./pages/forms/TimesheetSubmissionForm";
import ProjectAccessRequestForm from "./pages/forms/ProjectAccessRequestForm";
import GrievanceComplaintForm from "./pages/forms/GrievanceComplaintForm";
import InvestmentProofSubmissionForm from "./pages/forms/InvestmentProofSubmissionForm";
import PerformanceAppraisalForm from "./pages/forms/PerformanceAppraisalForm";
import ResignationAcceptanceForm from "./pages/forms/ResignationAcceptanceForm";
import ExitClearanceForm from "./pages/forms/ExitClearanceForm";
import NoDuesCertificateForm from "./pages/forms/NoDuesCertificateForm";
import FullFinalSettlementForm from "./pages/forms/FullFinalSettlementForm";
import ExitInterviewForm from "./pages/forms/ExitInterviewForm";
import PFTransferWithdrawalForm from "./pages/forms/PFTransferWithdrawalForm";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/" element={<ProtectedRoute><DevSquadLanding /></ProtectedRoute>} />
        <Route path="/devsquad" element={<ProtectedRoute><DevSquadLanding /></ProtectedRoute>} />
        {/* Marketing / overview routes */}
        <Route path="/overview" element={<ProtectedRoute><Overview /></ProtectedRoute>} />
        <Route path="/website-maintenance" element={<ProtectedRoute><WebsiteMaintenance /></ProtectedRoute>} />
        <Route path="/application-maintenance" element={<ProtectedRoute><ApplicationMaintenance /></ProtectedRoute>} />
        <Route path="/consulting-services" element={<ProtectedRoute><Consulting /></ProtectedRoute>} />
        <Route path="/faqs" element={<ProtectedRoute><Faqs /></ProtectedRoute>} />
        <Route path="/help-desk" element={<ProtectedRoute><HelpDesk /></ProtectedRoute>} />
        
        {/* Pre-Joining / Onboarding Forms */}
        <Route path="/forms/job-application" element={<ProtectedRoute><JobApplicationForm /></ProtectedRoute>} />
        <Route path="/forms/employee-personal-data" element={<ProtectedRoute><EmployeePersonalDataForm /></ProtectedRoute>} />
        <Route path="/forms/identity-address-proof" element={<ProtectedRoute><IdentityAddressProofForm /></ProtectedRoute>} />
        <Route path="/forms/bank-account-details" element={<ProtectedRoute><BankAccountDetailsForm /></ProtectedRoute>} />
        <Route path="/forms/epf-nomination" element={<ProtectedRoute><EPFNominationForm /></ProtectedRoute>} />
        <Route path="/forms/esic-declaration" element={<ProtectedRoute><ESICDeclarationForm /></ProtectedRoute>} />
        <Route path="/forms/income-tax-declaration" element={<ProtectedRoute><IncomeTaxDeclarationForm /></ProtectedRoute>} />
        <Route path="/forms/non-disclosure-agreement" element={<ProtectedRoute><NonDisclosureAgreementForm /></ProtectedRoute>} />
        <Route path="/forms/policy-acknowledgement" element={<ProtectedRoute><PolicyAcknowledgementForm /></ProtectedRoute>} />
        <Route path="/forms/it-asset-allocation" element={<ProtectedRoute><ITAssetAllocationForm /></ProtectedRoute>} />
        <Route path="/forms/background-verification" element={<ProtectedRoute><BackgroundVerificationForm /></ProtectedRoute>} />
        
        {/* During Employment Forms */}
        <Route path="/forms/leave-application" element={<ProtectedRoute><LeaveApplicationForm /></ProtectedRoute>} />
        <Route path="/forms/work-from-home" element={<ProtectedRoute><WorkFromHomeForm /></ProtectedRoute>} />
        <Route path="/forms/it-asset-change" element={<ProtectedRoute><ITAssetChangeForm /></ProtectedRoute>} />
        <Route path="/forms/training-nomination" element={<ProtectedRoute><TrainingNominationForm /></ProtectedRoute>} />
        <Route path="/forms/expense-reimbursement" element={<ProtectedRoute><ExpenseReimbursementForm /></ProtectedRoute>} />
        <Route path="/forms/timesheet-submission" element={<ProtectedRoute><TimesheetSubmissionForm /></ProtectedRoute>} />
        <Route path="/forms/project-access-request" element={<ProtectedRoute><ProjectAccessRequestForm /></ProtectedRoute>} />
        <Route path="/forms/grievance-complaint" element={<ProtectedRoute><GrievanceComplaintForm /></ProtectedRoute>} />
        <Route path="/forms/investment-proof-submission" element={<ProtectedRoute><InvestmentProofSubmissionForm /></ProtectedRoute>} />
        <Route path="/forms/performance-appraisal" element={<ProtectedRoute><PerformanceAppraisalForm /></ProtectedRoute>} />
        
        {/* Exit / Separation Forms */}
        <Route path="/forms/resignation-acceptance" element={<ProtectedRoute><ResignationAcceptanceForm /></ProtectedRoute>} />
        <Route path="/forms/exit-clearance" element={<ProtectedRoute><ExitClearanceForm /></ProtectedRoute>} />
        <Route path="/forms/no-dues-certificate" element={<ProtectedRoute><NoDuesCertificateForm /></ProtectedRoute>} />
        <Route path="/forms/full-final-settlement" element={<ProtectedRoute><FullFinalSettlementForm /></ProtectedRoute>} />
        <Route path="/forms/exit-interview" element={<ProtectedRoute><ExitInterviewForm /></ProtectedRoute>} />
        <Route path="/forms/pf-transfer-withdrawal" element={<ProtectedRoute><PFTransferWithdrawalForm /></ProtectedRoute>} />
      </Routes>
    </Router>
  );
}

export default App;
