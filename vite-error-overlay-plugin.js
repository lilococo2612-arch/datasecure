// Wix custom error overlay removed
export function ErrorOverlay({ error }) {
  return null;
}

export default function customErrorOverlayPlugin() {
  return { name: 'custom-error-overlay' };
}
