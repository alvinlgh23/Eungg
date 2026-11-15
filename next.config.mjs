import { PHASE_DEVELOPMENT_SERVER } from 'next/constants.js';

// Development must not overwrite assets used by a running production preview.
export default function config(phase) {
  return { distDir: phase === PHASE_DEVELOPMENT_SERVER ? '.next-dev' : '.next' };
}
