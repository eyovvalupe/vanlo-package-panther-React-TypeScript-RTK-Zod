import { defineConfig, loadEnv } from 'vite';
import { reactRouter } from '@react-router/dev/vite';
import tsconfigPaths from 'vite-tsconfig-paths';
import devtoolsJson from 'vite-plugin-devtools-json';

// https://vite.dev/config/
export default defineConfig(({ command, mode }) => {
  // Load env file based on mode in the current working directory
  const env = loadEnv(mode, process.cwd(), '');
  
  return {
    plugins: [reactRouter(), tsconfigPaths(), devtoolsJson()],
    // Optionally expose specific env variables if needed
    define: {
      // Example: __APP_ENV__: JSON.stringify(env.APP_ENV),
    },
  };
});

