import Keycloak from 'keycloak-js';

const keycloak = new Keycloak({
  url: 'https://identity.dev.getklarity.io',
  realm: 'benifex-consumer',
  clientId: 'react-app2'
});

// Initialize options for silent SSO
export const initOptions = {
  onLoad: 'check-sso',
  silentCheckSsoRedirectUri: window.location.origin + '/silent-check-sso.html',
  checkLoginIframe: false,
  pkceMethod: 'S256'
};

export default keycloak;
