/** @type {import('tailwindcss').Config} */
// Colores y fuentes del Manual de Marca CTDO Group v1.0 (diciembre 2026)
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'Arial', 'sans-serif'],
        display: ['Montserrat', 'Arial', 'sans-serif'],
      },
      colors: {
        corporativo: {
          fondoClaro: '#FFFFFF',
          fondoGris: '#F5F6FA',  // Gris Niebla
          fondoAzul: '#EEF5FF',  // Azul Cielo muy suave para cajas
          textoOscuro: '#0A1F32', // Azul Noche
          textoMutado: '#475569', // Gris Pizarra
        },
        brand: {
          ctdo: '#0066CC',   // Azul CTDO
          ctdoOscuro: '#0052A3',
          noche: '#0A1F32',  // Azul Noche
          cielo: '#4EA3FF',  // Azul Cielo
          // Colores de línea: solo acento puntual (máx. 5 %)
          lineaC: '#4EA3FF',
          lineaT: '#F7931E',
          lineaD: '#EE203B',
          lineaO: '#0CAA4C',
        },
      },
      borderRadius: {
        caja: '12px',
      },
    },
  },
  plugins: [],
}
