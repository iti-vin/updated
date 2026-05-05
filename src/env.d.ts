export {};

declare global {
  interface Window {
    __ENV__?: {
      API_BASE_URL?: string;
    };
  }

  declare const VITE_APP_VERSION: string;
}
