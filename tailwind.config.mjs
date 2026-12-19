/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        // Colores tomados del logo oficial CTDO GROUP
        corporativo: {
          fondoClaro: '#ffffff',
          fondoGris: '#f8fafc',
          fondoAzul: '#eff4ff',
          textoOscuro: '#0f172a', // Azul noche del logo (CTDO)
          textoMutado: '#475569',
        },
        brand: {
          ctdo: '#1e40af',        // Azul del logo (GROUP y línea)
          ctdoClaro: '#3b63d6',
          noche: '#0f172a',
          colombiatodo: '#f97316',
          stgreenly: '#10b981',
          seguros: '#0284c7',
          energia: '#eab308',
          desarrollo: '#6366f1',
        },
      },
    },
  },
  plugins: [],
}
