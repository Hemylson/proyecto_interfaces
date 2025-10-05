// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        // Color principal - Morado festivo
        primary: {
          50: '#faf5ff',
          100: '#f3e8ff',
          200: '#e9d5ff',
          300: '#d8b4fe',
          400: '#c084fc',
          500: '#a855f7',  // Principal
          600: '#9333ea',
          700: '#7e22ce',
          800: '#6b21a8',
          900: '#581c87',
          950: '#3b0764',
        },
        // Color secundario - Rosa vibrante
        secondary: {
          50: '#fdf2f8',
          100: '#fce7f3',
          200: '#fbcfe8',
          300: '#f9a8d4',
          400: '#f472b6',
          500: '#ec4899',  // Secundario
          600: '#db2777',
          700: '#be185d',
          800: '#9f1239',
          900: '#831843',
          950: '#500724',
        },
        // Color de acento - Amarillo dorado (celebración)
        accent: {
          50: '#fefce8',
          100: '#fef9c3',
          200: '#fef08a',
          300: '#fde047',
          400: '#facc15',
          500: '#eab308',  // Acento
          600: '#ca8a04',
          700: '#a16207',
          800: '#854d0e',
          900: '#713f12',
          950: '#422006',
        },
        // Color de éxito - Verde (confirmaciones)
        success: {
          50: '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#22c55e',  // Éxito
          600: '#16a34a',
          700: '#15803d',
          800: '#166534',
          900: '#14532d',
          950: '#052e16',
        },
        // Color de información - Azul cielo
        info: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',  // Info
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0c4a6e',
          950: '#082f49',
        },
        // Color de advertencia - Naranja
        warning: {
          50: '#fff7ed',
          100: '#ffedd5',
          200: '#fed7aa',
          300: '#fdba74',
          400: '#fb923c',
          500: '#f97316',  // Advertencia
          600: '#ea580c',
          700: '#c2410c',
          800: '#9a3412',
          900: '#7c2d12',
          950: '#431407',
        },
        // Colores neutrales personalizados
        neutral: {
          50: '#fafafa',
          100: '#f5f5f5',
          200: '#e5e5e5',
          300: '#d4d4d4',
          400: '#a3a3a3',
          500: '#737373',
          600: '#525252',
          700: '#404040',
          800: '#262626',
          900: '#171717',
          950: '#0a0a0a',
        },
      },
      // Gradientes predefinidos para fondos festivos
      backgroundImage: {
        'party-gradient': 'linear-gradient(135deg, #a855f7 0%, #ec4899 100%)',
        'celebration-gradient': 'linear-gradient(135deg, #ec4899 0%, #eab308 100%)',
        'elegant-gradient': 'linear-gradient(135deg, #7e22ce 0%, #9333ea 50%, #a855f7 100%)',
        'festive-radial': 'radial-gradient(circle at top right, #a855f7, #ec4899, #eab308)',
      },
    },
  },
}

/* 
GUÍA DE USO:

1. BOTONES:
   - Primario: bg-primary-500 hover:bg-primary-600 text-white
   - Secundario: bg-secondary-500 hover:bg-secondary-600 text-white
   - Acento: bg-accent-500 hover:bg-accent-600 text-neutral-900

2. FONDOS:
   - Fondo principal: bg-neutral-50
   - Tarjetas: bg-white shadow-lg
   - Con gradiente: bg-party-gradient

3. TEXTOS:
   - Títulos: text-primary-700
   - Subtítulos: text-neutral-700
   - Párrafos: text-neutral-600
   - Precios destacados: text-accent-600 font-bold

4. ESTADOS:
   - Éxito/Confirmado: bg-success-100 text-success-700 border-success-500
   - Info: bg-info-100 text-info-700 border-info-500
   - Advertencia: bg-warning-100 text-warning-700 border-warning-500

5. BORDES Y ACENTOS:
   - Border principal: border-primary-200
   - Hover border: hover:border-primary-400
   - Separadores: border-neutral-200
*/