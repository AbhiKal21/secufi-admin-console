import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useState } from 'react'
import DashboardLayout from './components/layout/DashboardLayout'
import Dashboard from './pages/Dashboard'
import OpsWorkbench from './pages/ops/OpsWorkbench'
import QueueManagement from './pages/ops/QueueManagement'
import CaseDetails from './pages/ops/CaseDetails'
import CustomerList from './pages/customers/CustomerList'
import CustomerDetail from './pages/customers/CustomerDetail'
import PartnerList from './pages/partners/PartnerList'
import PartnerDetail from './pages/partners/PartnerDetail'
import ConsentOverview from './pages/privacy/ConsentOverview'
import PrivacyRequests from './pages/privacy/PrivacyRequests'
import DocumentPipeline from './pages/documents/DocumentPipeline'
import ProcessingQueue from './pages/documents/ProcessingQueue'
import GapDashboard from './pages/gaps/GapDashboard'
import NomineeGaps from './pages/gaps/NomineeGaps'
import NudgeStudio from './pages/nudges/NudgeStudio'
import CreateCampaign from './pages/nudges/CreateCampaign'
import PlaybookList from './pages/playbooks/PlaybookList'
import PlaybookEditor from './pages/playbooks/PlaybookEditor'
import FunnelAnalysis from './pages/insights/FunnelAnalysis'
import CohortBuilder from './pages/insights/CohortBuilder'
import EmergencyOverview from './pages/emergency/EmergencyOverview'
import BreakGlassRequests from './pages/emergency/BreakGlassRequests'
import UserManagement from './pages/admin/UserManagement'
import RoleManagement from './pages/admin/RoleManagement'
import './App.css'

// Create a client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      cacheTime: 10 * 60 * 1000, // 10 minutes
    },
  },
})

function App() {
  const [darkMode, setDarkMode] = useState(true) // Dark-first as per requirements

  return (
    <QueryClientProvider client={queryClient}>
      <div className={darkMode ? 'dark' : ''}>
        <Router>
          <Routes>
            {/* Redirect root to dashboard */}
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            
            {/* Dashboard Layout Routes */}
            <Route path="/dashboard" element={<DashboardLayout darkMode={darkMode} setDarkMode={setDarkMode} />}>
              <Route index element={<Dashboard />} />
              
              {/* Ops Workbench Routes */}
              <Route path="ops" element={<OpsWorkbench />} />
              <Route path="ops/queues" element={<QueueManagement />} />
              <Route path="ops/cases/:id" element={<CaseDetails />} />
              
              {/* Customer 360 Routes */}
              <Route path="customers" element={<CustomerList />} />
              <Route path="customers/:id" element={<CustomerDetail />} />
              
              {/* Partner 360 Routes */}
              <Route path="partners" element={<PartnerList />} />
              <Route path="partners/:id" element={<PartnerDetail />} />
              
              {/* Consent & Privacy Routes */}
              <Route path="privacy" element={<ConsentOverview />} />
              <Route path="privacy/consents" element={<ConsentOverview />} />
              <Route path="privacy/requests" element={<PrivacyRequests />} />
              
              {/* Document Pipeline Routes */}
              <Route path="documents" element={<DocumentPipeline />} />
              <Route path="documents/pipeline" element={<DocumentPipeline />} />
              <Route path="documents/queue" element={<ProcessingQueue />} />
              
              {/* Gap Engine Routes */}
              <Route path="gaps" element={<GapDashboard />} />
              <Route path="gaps/nominees" element={<NomineeGaps />} />
              
              {/* Nudge Studio Routes */}
              <Route path="nudges" element={<NudgeStudio />} />
              <Route path="nudges/create" element={<CreateCampaign />} />
              
              {/* Playbooks Routes */}
              <Route path="playbooks" element={<PlaybookList />} />
              <Route path="playbooks/:id/edit" element={<PlaybookEditor />} />
              
              {/* Insights Routes */}
              <Route path="insights" element={<FunnelAnalysis />} />
              <Route path="insights/funnels" element={<FunnelAnalysis />} />
              <Route path="insights/cohorts" element={<CohortBuilder />} />
              
              {/* Emergency & Will Routes */}
              <Route path="emergency" element={<EmergencyOverview />} />
              <Route path="emergency/break-glass" element={<BreakGlassRequests />} />
              
              {/* Admin Routes */}
              <Route path="admin" element={<UserManagement />} />
              <Route path="admin/users" element={<UserManagement />} />
              <Route path="admin/roles" element={<RoleManagement />} />
            </Route>
          </Routes>
        </Router>
      </div>
    </QueryClientProvider>
  )
}

export default App
