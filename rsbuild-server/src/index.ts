import './index.css';

document.body.addEventListener('click', () => {
  import('./lazy').then(v => console.log('lazy load value', v.getValue()) )
})

const rootEl = document.querySelector('#root');
if (rootEl) {
  rootEl.innerHTML = `
  <div class="content">
    <h1>Vanilla Rsbuild</h1>
    <p>Start building amazing things with Rsbuild.</p>
  </div>
`;
}
