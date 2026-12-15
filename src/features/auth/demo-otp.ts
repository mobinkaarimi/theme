import { normalizeDigits } from '../../components/common/format.ts';

// Temporary public-code UI preview. There is no code generation, delivery, secure
// verification, rate limiting, account lookup, or authentication session here.
export interface DemoOtpWindow {
  readonly expiresAt: number;
  readonly resendAt: number;
}

export function createDemoOtpWindow(lifetimeSeconds: number, cooldownSeconds: number, now = Date.now()): DemoOtpWindow {
  return { expiresAt: now + lifetimeSeconds * 1000, resendAt: now + cooldownSeconds * 1000 };
}

export function demoSecondsRemaining(deadline: number, now = Date.now()): number {
  return Math.max(0, Math.ceil((deadline - now) / 1000));
}

export function checkDemoOtp(code: string, demoCode: string, window: DemoOtpWindow, now = Date.now()): 'accepted' | 'incorrect' | 'expired' {
  if (now >= window.expiresAt) return 'expired';
  return normalizeDigits(code) === demoCode ? 'accepted' : 'incorrect';
}

