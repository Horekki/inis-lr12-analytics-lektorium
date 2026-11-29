// Babel нужен только Jest: Vite собирает сам, а Jest без него не понимает JSX и import
module.exports = {
  presets: [
    ['@babel/preset-env', { targets: { node: 'current' } }],
    ['@babel/preset-react', { runtime: 'automatic' }],
  ],
}
