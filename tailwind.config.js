/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
    "./*.{html,js}", 
    ],
    theme: {
    extend: {
        colors: {
        'brand-dark': '#1e3a8a',    
        'brand-accent': '#3b82f6',  
        'brand-bg': '#f8fafc',      
        },
        
        animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        }
    },
    },
    plugins: [],
}