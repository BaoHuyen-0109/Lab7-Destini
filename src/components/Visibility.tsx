import React, { ReactNode } from 'react';

interface VisibilityProps {
  visible: boolean;
  children: ReactNode;
}

/**
 * Mirrors Flutter's Visibility widget by showing or hiding its children
 * and collapsing layout space when hidden.
 */
export function Visibility({ visible, children }: VisibilityProps) {
  if (!visible) {
    return null;
  }

  return <>{children}</>;
}
