import type { AuthPreviewConfig } from '../types/auth.ts';

// Public UI demonstration settings, not authentication rules or a secret OTP.
export const authPreviewConfig: AuthPreviewConfig = {
  demoCode: '123456',
  resendCooldownSeconds: 30,
  codeLifetimeSeconds: 120,
  loadingDelayMs: 450,
  requireProfileCompletion: true,
};
