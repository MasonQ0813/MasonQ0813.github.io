// The initial example is already visible when scripting is unavailable.
(() => {
  const next = document.getElementById('next-path');
  const payout = document.getElementById('payout');
  const paths = document.querySelectorAll('.chart [data-example]');
  if (!next || !payout || paths.length < 2) return;
  let index = 0;
  next.hidden = false;
  next.addEventListener('click', () => {
    paths[index].setAttribute('display', 'none');
    index = (index + 1) % paths.length;
    paths[index].removeAttribute('display');
    payout.textContent = paths[index].dataset.example;
  });
})();
