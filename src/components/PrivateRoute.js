import { useKeycloak } from '@react-keycloak/web';
import useKeycloakLogin from '../hooks/useKeycloakLogin';
import { useEffect } from 'react';

const PrivateRoute = ({ children }) => {
  const { keycloak, initialized } = useKeycloak();
  const { checkAndLogin } = useKeycloakLogin();

  useEffect(() => {
    if (initialized && !keycloak.authenticated) {
      // Automatically redirect to App 1 IdP without showing login page
      checkAndLogin();
    }
  }, [initialized, keycloak.authenticated, checkAndLogin]);

  if (!initialized) {
    return (
      <div style={{ padding: '20px', textAlign: 'center' }}>
        <h3>Loading authentication...</h3>
        <p>Please wait while we verify your session.</p>
      </div>
    );
  }

  if (!keycloak.authenticated) {
    return (
      <div style={{ padding: '20px', textAlign: 'center' }}>
        <h3>Redirecting to SSO...</h3>
        <p>You will be automatically redirected for authentication.</p>
      </div>
    );
  }

  return children;
};

export default PrivateRoute;
