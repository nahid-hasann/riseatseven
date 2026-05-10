import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite' // এই লাইনটি চেক করুন

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(), // এই প্লাগইনটি এখানে থাকতে হবে
  ],
})