import React, { useState } from 'react';
import { useHistory } from 'react-router-dom';
import {
  IonContent,
  IonPage,
  IonButton,
  IonToast,
  getPlatforms,
  IonModal,
} from '@ionic/react';
import EmailLoginSheet from './EmailLoginSheet';
import './WelcomePage.css';

type AuthProvider = 'google' | 'apple' | 'email';

/**
 * Google "G" logo as inline SVG.
 */
const GoogleIcon: React.FC = () => (
  <svg className="welcome-btn__icon" viewBox="0 0 48 48">
    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
    <path fill="#FBBC05" d="M10.53 28.59a14.5 14.5 0 0 1 0-9.18l-7.98-6.19a24.01 24.01 0 0 0 0 21.56l7.98-6.19z" />
    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
  </svg>
);

/**
 * Apple logo as inline SVG.
 */
const AppleIcon: React.FC = () => (
  <svg className="welcome-btn__icon" viewBox="0 0 24 24" fill="#ffffff">
    <path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.51-3.23 0-1.44.64-2.2.45-3.06-.4C3.79 16.17 4.36 9.53 8.77 9.28c1.28.06 2.15.72 2.91.76.97-.2 1.9-.89 2.95-.8 1.24.1 2.18.59 2.79 1.49-2.56 1.53-1.95 4.89.58 5.82-.46 1.21-.67 1.76-1.28 2.83l.33.9zM15.1 8.8c-1.63.14-3.05-1.11-2.86-2.78C13.98 4.02 16.17 3 17.29 3c.18 1.78-1.38 3.93-2.19 5.8z" />
  </svg>
);

const WelcomePage: React.FC = () => {
  const history = useHistory();
  const [loadingProvider, setLoadingProvider] = useState<AuthProvider | null>(null);
  const [showError, setShowError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Email sheet state
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const platforms = getPlatforms();
  const isIos = platforms.includes('ios');

  // The sheet's initial breakpoint
  const SHEET_BREAKPOINT = 0.45;

  /**
   * Mock auth handler — simulates OAuth flow.
   * Replace with real Capacitor auth plugin integration later.
   */
  const handleLogin = async (provider: AuthProvider) => {
    if (loadingProvider) return;

    setLoadingProvider(provider);
    setShowError(false);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      history.replace('/tab1');
    } catch {
      setErrorMessage('Login gagal, silakan coba lagi.');
      setShowError(true);
    } finally {
      setLoadingProvider(null);
    }
  };

  return (
    <IonPage className="welcome-page" id="welcome-page">
      <IonContent fullscreen scrollY={false}>
        {/* Background hero image */}
        <div className="welcome-bg">
          <img
            className="welcome-bg__image"
            src="/assets/splash.webp"
            alt="Runner in motion"
            loading="eager"
          />
          <div className="welcome-bg__overlay" />
        </div>

        {/* Foreground content */}
        <div className="welcome-content">
          {/* Headline */}
          <div className="welcome-text">
            <h1 className="welcome-text__headline">
              Keep moving<br />forward.
            </h1>
            <p className="welcome-text__subheadline">
              Start your running journey today.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="welcome-cta">
            {isIos ? (
              /* Apple — iOS only */
              <IonButton
                id="btn-login-apple"
                className="welcome-btn welcome-btn--apple"
                expand="block"
                shape="round"
                fill="solid"
                disabled={loadingProvider !== null}
                onClick={() => handleLogin('apple')}
                aria-label="Continue with Apple"
              >
                <div className="welcome-btn__inner">
                  {loadingProvider === 'apple' ? (
                    <div className="welcome-btn__spinner" />
                  ) : (
                    <>
                      <AppleIcon />
                      <span className="welcome-btn__label">Continue With Apple</span>
                    </>
                  )}
                </div>
              </IonButton>
            ) : (
              /* Google — non-iOS */
              <IonButton
                id="btn-login-google"
                className="welcome-btn welcome-btn--google"
                expand="block"
                shape="round"
                fill="solid"
                disabled={loadingProvider !== null}
                onClick={() => handleLogin('google')}
                aria-label="Continue with Google"
              >
                <div className="welcome-btn__inner">
                  {loadingProvider === 'google' ? (
                    <div className="welcome-btn__spinner" />
                  ) : (
                    <>
                      <GoogleIcon />
                      <span className="welcome-btn__label">Continue With Google</span>
                    </>
                  )}
                </div>
              </IonButton>
            )}

            {/* Email */}
            <IonButton
              id="btn-login-email"
              className="welcome-btn welcome-btn--email"
              expand="block"
              shape="round"
              fill="solid"
              disabled={loadingProvider !== null}
              onClick={() => setShowEmailModal(true)}
              aria-label="Continue with Email"
            >
              <div className="welcome-btn__inner">
                {loadingProvider === 'email' ? (
                  <div className="welcome-btn__spinner" />
                ) : (
                  <span className="welcome-btn__label">Continue With Email</span>
                )}
              </div>
            </IonButton>
          </div>
        </div>

        {/* Error toast */}
        <IonToast
          isOpen={showError}
          onDidDismiss={() => setShowError(false)}
          message={errorMessage}
          duration={3000}
          position="bottom"
          cssClass="welcome-toast"
        />
      </IonContent>

      {/* Email Login Bottom Sheet — extracted component */}
      <IonModal
        isOpen={showEmailModal}
        onDidDismiss={() => setShowEmailModal(false)}
        initialBreakpoint={SHEET_BREAKPOINT}
        breakpoints={[0, SHEET_BREAKPOINT]}
        className="email-bottom-sheet"
        handle={true}
      >
        <EmailLoginSheet
          email={email}
          password={password}
          isLoading={loadingProvider === 'email'}
          onEmailChange={setEmail}
          onPasswordChange={setPassword}
          onSubmit={() => {
            setShowEmailModal(false);
            handleLogin('email');
          }}
        />
      </IonModal>
    </IonPage>
  );
};

export default WelcomePage;
