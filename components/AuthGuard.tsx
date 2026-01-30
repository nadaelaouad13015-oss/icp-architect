import React from 'react';
import { SignIn, SignUp, useUser } from '@clerk/clerk-react';

interface AuthGuardProps {
  children: React.ReactNode;
  mode?: 'signin' | 'signup';
}

export const AuthGuard: React.FC<AuthGuardProps> = ({ children, mode = 'signin' }) => {
  const { isSignedIn, isLoaded } = useUser();

  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Chargement...</p>
        </div>
      </div>
    );
  }

  if (!isSignedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50 p-4">
        <div className="max-w-md w-full">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-2">ICP Architect</h1>
            <p className="text-gray-600">
              {mode === 'signin'
                ? 'Connectez-vous pour accéder à vos ICP'
                : 'Créez un compte pour commencer'}
            </p>
          </div>

          {mode === 'signin' ? (
            <SignIn
              routing="path"
              path="/sign-in"
              signUpUrl="/sign-up"
              afterSignInUrl="/"
            />
          ) : (
            <SignUp
              routing="path"
              path="/sign-up"
              signInUrl="/sign-in"
              afterSignUpUrl="/"
            />
          )}
        </div>
      </div>
    );
  }

  return <>{children}</>;
};
