import { defineConfig } from 'tsup';

export default defineConfig({
  entry: {
    index: 'src/index.ts',
    core: 'src/core.ts',
    badge: 'src/badge.ts',
  },
  format: ['esm', 'cjs'],
  dts: true,
  clean: true,
  external: ['react', 'react-dom'],
  sourcemap: true,
  treeshake: true,
  splitting: false,
  esbuildOptions(options) {
    options.jsx = 'automatic';
  },
});
