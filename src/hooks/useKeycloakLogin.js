import { useKeycloak } from '@react-keycloak/web';

const useKeycloakLogin = () => {
  const { keycloak, initialized } = useKeycloak();

  const loginWithIdp = (idpHint = 'realm1-idp') => {
    if (initialized && !keycloak.authenticated) {
      keycloak.login({
        idpHint: idpHint
      });
    }
  };

  const checkAndLogin = () => {
    if (initialized && !keycloak.authenticated) {
      // Automatically redirect to App 1 realm IdP
      loginWithIdp('realm1-idp');
    }
  };

  return {
    loginWithIdp,
    checkAndLogin,
    isAuthenticated: keycloak?.authenticated || false,
    isInitialized: initialized
  };
};

export default useKeycloakLogin;
