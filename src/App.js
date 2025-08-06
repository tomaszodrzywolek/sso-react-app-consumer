import React from 'react';
import { ReactKeycloakProvider } from '@react-keycloak/web';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import keycloak, { initOptions } from './keycloak';
import HomePage from './pages/HomePage';
import ProtectedPage from './pages/ProtectedPage';
import Navigation from './components/Navigation';
import PrivateRoute from './components/PrivateRoute';

// Event logger for debugging
const eventLogger = (event, error) => {
  console.log('Keycloak Event:', event, error);
};

// Token logger for debugging
const tokenLogger = (tokens) => {
  console.log('Keycloak Tokens Updated:', tokens);
};

function App() {
  return (
    <ReactKeycloakProvider
      authClient={keycloak}
      initOptions={initOptions}
      onEvent={eventLogger}
      onTokens={tokenLogger}
      LoadingComponent={<div>Initializing authentication...</div>}
    >
      <BrowserRouter>
        <Navigation />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/protected"
            element={
              <PrivateRoute>
                <ProtectedPage />
              </PrivateRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </ReactKeycloakProvider>
  );
}

export default App;
