/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { SynapseProvider } from './context/SynapseContext';
import { AppShell } from './components/layout/AppShell';
import { OverviewPage } from './pages/OverviewPage';
import { SelfDiscoveryPage } from './pages/SelfDiscoveryPage';
import { ReflectionsPage } from './pages/ReflectionsPage';
import { SelfMasteryPage } from './pages/SelfMasteryPage';
import { GuidancePage } from './pages/GuidancePage';
import { InsightsPage } from './pages/InsightsPage';
import { SettingsPage } from './pages/SettingsPage';

export default function App() {
  return (
    <BrowserRouter>
      <SynapseProvider>
        <AppShell>
          <Routes>
            <Route path="/" element={<OverviewPage />} />
            <Route path="/self-discovery" element={<SelfDiscoveryPage />} />
            <Route path="/reflections" element={<ReflectionsPage />} />
            <Route path="/self-mastery" element={<SelfMasteryPage />} />
            <Route path="/guidance" element={<GuidancePage />} />
            <Route path="/insights" element={<InsightsPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AppShell>
      </SynapseProvider>
    </BrowserRouter>
  );
}
