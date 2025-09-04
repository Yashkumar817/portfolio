# Style Implementation Reference

## Home Page (Hero Section)

- Full-screen gradient background: `bg-gradient-to-br from-blue-400 to-indigo-600`
- Centered content: `flex flex-col items-center justify-center min-h-screen`
- Large bold name: `text-5xl font-extrabold text-white`
- Subtitle: `text-lg text-gray-200 mt-2`
- CTA button: `rounded-lg shadow-lg bg-indigo-600 text-white px-6 py-3 mt-6 hover:bg-indigo-700 transition`
- Animated shapes: use absolute SVGs, opacity, and Tailwind/CSS animations
- Fade-in text: `animate-fadeIn` or custom CSS

## About Page

- Two-column layout: `grid grid-cols-1 md:grid-cols-2 gap-8`
- Profile photo: `rounded-full border-4 border-indigo-100 shadow-lg w-40 h-40 mx-auto`
- Bio text: `text-lg text-gray-700`
- Card boxes: `bg-white rounded-xl shadow p-4 mb-4 hover:shadow-lg transition`
- Timeline: icons, rounded boxes, hover effects
- Background: `bg-white` and `bg-gray-50` for sections
- Typography: `font-serif` for headings, `font-sans` for body

## Skills Page

- Badges: `inline-block bg-blue-100 text-blue-700 rounded-full px-4 py-2 m-2 font-semibold hover:scale-105 transition`
- Color variants: `bg-teal-100`, `bg-indigo-100`, `bg-gray-100`
- Grid: `grid grid-cols-2 md:grid-cols-4 gap-4`
- Progress bars: `bg-gray-200 rounded-full h-4 w-full` + `bg-indigo-500 h-4 rounded-full`
- Background: `bg-gradient-to-t from-gray-50 to-white`

## Projects Page

- Grid: `grid grid-cols-1 md:grid-cols-3 gap-8`
- Card: `bg-white rounded-xl shadow-lg overflow-hidden hover:scale-105 hover:shadow-2xl transition`
- Image: `w-full h-40 object-cover`
- Title: `font-bold text-lg mt-4`
- Description: `text-gray-600 mt-2`
- Button: `bg-indigo-600 text-white rounded px-4 py-2 mt-4 hover:bg-indigo-700 transition`
- Background: `bg-gray-50`

## Contact Page

- Form: `max-w-lg mx-auto bg-white rounded-xl shadow-lg p-8 mt-12`
- Inputs: `rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 px-4 py-2 w-full mb-4 transition`
- Submit: `bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-bold rounded-lg px-6 py-3 shadow hover:shadow-lg transition`
- Social icons: `flex gap-4 justify-center mt-6`, `bg-gray-100 rounded-full p-3 hover:bg-indigo-100 transition`
- Background: `bg-gradient-to-br from-gray-50 to-white`

## Footer

- Dark footer: `bg-navy-900 text-white py-6 text-center`
- Social icons: `inline-block mx-2 text-white hover:text-indigo-400 transition`
- Copyright: `text-sm`
- Height: `py-4` or `py-6`

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
