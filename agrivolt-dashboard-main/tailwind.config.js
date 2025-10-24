/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
      poppins: ['Poppins', 'sans-serif'],
    },fontSize: {
        '2xl': '32px', // Overrides default 2xl
      },}
   ,
        screens: {
          'sm': '576px',
          // => @media (min-width: 576px) { ... }
    
          'md': '990px',
          // => @media (min-width: 960px) { ... }
    
          'lg': '1200px',
          // => @media (min-width: 1440px) { ... }
        },
      
  },
  plugins: [],
};
