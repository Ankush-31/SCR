import React from 'react';
import { TransitProvider, useTransit } from './backend/state/TransitContext';
import { Layout } from './frontend/components/Layout';
import { HomePage } from './frontend/pages/HomePage';
import { ResultsPage } from './frontend/pages/ResultsPage';
import { RoutesPage } from './frontend/pages/RoutesPage';
import { RouteDetailPage } from './frontend/pages/RouteDetailPage';
import { StopsPage } from './frontend/pages/StopsPage';
import { FaresPage } from './frontend/pages/FaresPage';
import { TouristPage } from './frontend/pages/TouristPage';
import { AlertsPage } from './frontend/pages/AlertsPage';
import { HelpSafetyPage } from './frontend/pages/HelpSafetyPage';
import { AdminPage } from './frontend/pages/AdminPage';

function PageRouter() {
  const { pageState } = useTransit();

  switch (pageState.page) {
    case 'results':
      return <ResultsPage />;
    case 'routes':
      return <RoutesPage />;
    case 'route-detail':
      return <RouteDetailPage />;
    case 'stops':
      return <StopsPage />;
    case 'fares':
      return <FaresPage />;
    case 'tourist':
      return <TouristPage />;
    case 'alerts':
      return <AlertsPage />;
    case 'help':
      return <HelpSafetyPage />;
    case 'admin':
      return <AdminPage />;
    case 'home':
    default:
      return <HomePage />;
  }
}

export default function App() {
  return (
    <TransitProvider>
      <Layout>
        <PageRouter />
      </Layout>
    </TransitProvider>
  );
}
