import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, type Plugin} from 'vite';

function disableHmrWsClientPlugin(): Plugin {
  return {
    name: 'nixtalk-disable-hmr-ws-client',
    enforce: 'post',
    transform(code, id) {
      if (
        process.env.DISABLE_HMR === 'true' &&
        id.replace(/\\/g, '/').endsWith('/vite/dist/client/client.mjs')
      ) {
        return {
          code: code.replace(
            'transport.connect(createHMRHandler(handleMessage));',
            '/* HMR WebSocket connection skipped when DISABLE_HMR=true */'
          ),
          map: null,
        };
      }
      return null;
    },
  };
}

export default defineConfig(() => {
  const disableHmr = process.env.DISABLE_HMR === 'true';
  return {
    plugins: [
      react(),
      tailwindcss(),
      ...(disableHmr ? [disableHmrWsClientPlugin()] : []),
    ],
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
    server: {
      port: 3000,
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: !disableHmr,
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: disableHmr ? null : {},
    },
  };
});
