import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
export default defineConfig({
plugins: [react()],
build: {
lib: {
entry: 'src/main.jsx',
name: 'DigimindWidget',
fileName: 'digimind-widget',
formats: ['iife'] // single self-contained file
},
rollupOptions: {external: [], // bundle everything
}
}
})
