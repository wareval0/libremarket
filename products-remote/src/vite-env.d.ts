/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_BRAND_COLOR?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
