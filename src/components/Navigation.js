import React, {useEffect, useState} from 'react';
import {useKeycloak} from '@react-keycloak/web';
import {Link} from 'react-router-dom';
import useKeycloakLogin from '../hooks/useKeycloakLogin';

const Navigation = () => {
  const {keycloak, initialized} = useKeycloak();
  const {loginWithIdp} = useKeycloakLogin();
  const [userInfo, setUserInfo] = useState(null);

  useEffect(() => {
    if (initialized && keycloak.authenticated) {
      keycloak.loadUserProfile()
        .then((profile) => {
          setUserInfo(profile);
        })
        .catch((error) => {
          console.error('Failed to load user profile:', error);
        });
    }
  }, [keycloak, initialized]);

  if (!initialized) {
    return (
      <nav style={{padding: '20px', borderBottom: '1px solid #ccc'}}>
        <h2>React App 2</h2>
        <div>Loading...</div>
      </nav>
    );
  }

  return (
    <nav style={{
      padding: '20px',
      borderBottom: '1px solid #ccc',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }}>
      <div>
        <h2>React App 2</h2>
        <div>
          <Link to="/" style={{marginRight: '20px'}}>Home</Link>
          <Link to="/protected" style={{marginRight: '20px'}}>Protected Page</Link>
        </div>
      </div>

      <div>
        {!keycloak.authenticated ? (
          <button
            onClick={() => loginWithIdp('realm1-idp')}
            style={{
              padding: '8px 16px',
              backgroundColor: '#007bff',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Login with SSO
          </button>
        ) : (
          <div style={{display: 'flex', alignItems: 'center', gap: '10px'}}>
            <span>
              Welcome, {userInfo?.firstName || keycloak.tokenParsed?.preferred_username}
            </span>
            <span style={{fontSize: '12px', color: '#666'}}>
              (via SSO)
            </span>
            <button
              onClick={() => keycloak.logout({
                redirectUri: window.location.origin
              })}
              style={{
                padding: '8px 16px',
                backgroundColor: '#dc3545',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
