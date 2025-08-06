import React from 'react';
import { useKeycloak } from '@react-keycloak/web';

const ProtectedPage = () => {
  const { keycloak } = useKeycloak();

  return (
    <div style={{ padding: '20px' }}>
      <h1>Protected Page - App 2</h1>
      <p>This page requires authentication to access.</p>
      <p>Hello, {keycloak.tokenParsed?.preferred_username}!</p>
      <p>Your email: {keycloak.tokenParsed?.email}</p>
    </div>
  );
};

export default ProtectedPage;
