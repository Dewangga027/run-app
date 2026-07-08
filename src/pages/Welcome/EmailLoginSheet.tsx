import React from 'react';
import {
  IonButton,
  IonInput,
} from '@ionic/react';
import './EmailLoginSheet.css';

interface EmailLoginSheetProps {
  email: string;
  password: string;
  isLoading: boolean;
  onEmailChange: (val: string) => void;
  onPasswordChange: (val: string) => void;
  onSubmit: () => void;
}

/**
 * EmailLoginSheet — form content rendered inside IonModal bottom sheet.
 * The modal wrapper lives in WelcomePage; this component handles only the form UI.
 */
const EmailLoginSheet: React.FC<EmailLoginSheetProps> = ({
  email,
  password,
  isLoading,
  onEmailChange,
  onPasswordChange,
  onSubmit,
}) => {
  return (
    <div className="email-sheet-content">
      <h2 className="email-sheet-title">Login with Email</h2>
      <p className="email-sheet-subtitle">Enter your email and password to continue.</p>

      <div className="email-sheet-form">
        {/* Email input */}
        <div className="email-input-wrapper">
          <IonInput
            className="email-input"
            type="email"
            placeholder="Email address"
            value={email}
            onIonInput={(e) => onEmailChange(e.detail.value!)}
            autocomplete="email"
            inputMode="email"
          />
        </div>

        {/* Password input */}
        <div className="email-input-wrapper">
          <IonInput
            className="email-input"
            type="password"
            placeholder="Password"
            value={password}
            onIonInput={(e) => onPasswordChange(e.detail.value!)}
          />
        </div>

        {/* Submit */}
        <IonButton
          className="email-submit-btn"
          expand="block"
          shape="round"
          onClick={onSubmit}
          disabled={!email || !password || isLoading}
        >
          {isLoading ? (
            <div className="email-submit-spinner" />
          ) : (
            'Continue'
          )}
        </IonButton>
      </div>
    </div>
  );
};

export default EmailLoginSheet;
