import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AppProviders } from '@/providers/AppProviders';
import { AppShell } from '@/components/layout/AppShell';
import { ShowroomPage } from '@/features/showroom/ShowroomPage';
import { TrackingPage } from '@/features/tracking/TrackingPage';
import { PriceIndexPage } from '@/features/price-index/PriceIndexPage';
import { AboutPage } from '@/features/about/AboutPage';
import { SellerStudioPage } from '@/features/seller/SellerStudioPage';
import { AccountPage } from '@/features/account/AccountPage';
import { CaptainPortalPage } from '@/features/captain/CaptainPortalPage';
import { AdminPortalPage } from '@/features/admin/AdminPortalPage';

function HomeOrHashPortal() {
  const location = useLocation();
  const hash = location.hash.toLowerCase();

  if (hash === '#delivery' || hash.startsWith('#delivery?')) {
    return <CaptainPortalPage />;
  }
  if (hash === '#admin' || hash.startsWith('#admin?')) {
    return <AdminPortalPage />;
  }
  return <ShowroomPage />;
}

export function App() {
  return (
    <BrowserRouter>
      <AppProviders>
        <AppShell>
          <Routes>
            <Route path="/" element={<HomeOrHashPortal />} />
            <Route path="/sell" element={<SellerStudioPage />} />
            <Route path="/tracking" element={<TrackingPage />} />
            <Route path="/price-index" element={<PriceIndexPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/account" element={<AccountPage />} />
            <Route path="/delivery" element={<CaptainPortalPage />} />
            <Route path="/captain" element={<CaptainPortalPage />} />
            <Route path="/admin" element={<AdminPortalPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AppShell>
      </AppProviders>
    </BrowserRouter>
  );
}

export default App;
