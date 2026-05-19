interface ImportMetaEnv {
  readonly BASE_URL: string;
  readonly VITE_API_URL?: string;
  readonly VITE_APP_NAME?: string;
  readonly [key: string]: string | boolean | undefined;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}