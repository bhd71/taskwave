const colors = require('tailwindcss/colors');

/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: ['class'],
    content: [
        './apps/web/app/**/*.{ts,tsx}',
        './apps/web/components/**/*.{ts,tsx}',
    ],
    theme: {
        extend: {
            colors: {
                ...colors,
            },

        },
    },
    plugins: [],
};