export interface AuthPreviewConfig {
  readonly demoCode: string;
  readonly resendCooldownSeconds: number;
  readonly codeLifetimeSeconds: number;
  readonly loadingDelayMs: number;
  readonly requireProfileCompletion: boolean;
}
