const form = document.getElementById('form');
const input = document.getElementById('ddd');
const btn = document.getElementById('btn');
const statusEl = document.getElementById('status');
const result = document.getElementById('result');
const lista = document.getElementById('r-cidades');

function setStatus(msg, type) {
  statusEl.textContent = msg || '';
  statusEl.className = 'status' + (type ? ' ' + type : '');
}

// Aceita apenas dígitos
input.addEventListener('input', () => {
  input.value = input.value.replace(/\D/g, '').slice(0, 2);
});

async function buscarDdd() {
  const ddd = input.value.replace(/\D/g, '');

  result.hidden = true;
  lista.innerHTML = '';

  if (ddd.length !== 2) {
    setStatus('Digite um DDD válido com 2 dígitos.', 'error');
    return;
  }

  setStatus('Buscando...', 'loading');
  btn.disabled = true;

  try {
    const response = await fetch('https://brasilapi.com.br/api/ddd/v1/' + ddd);

    if (!response.ok) {
      setStatus('DDD não encontrado. Verifique o número e tente novamente.', 'error');
      return;
    }

    const data = await response.json();
    const cidades = Array.isArray(data.cities) ? data.cities : [];

    document.getElementById('r-estado').textContent = data.state || '—';
    document.getElementById('r-total').textContent = cidades.length + ' cidade(s)';

    cidades
      .slice()
      .sort((a, b) => a.localeCompare(b, 'pt-BR'))
      .forEach((cidade) => {
        const li = document.createElement('li');
        li.textContent = cidade;
        lista.appendChild(li);
      });

    setStatus('');
    result.hidden = false;
  } catch (e) {
    setStatus('Erro ao consultar o DDD. Verifique sua conexão e tente novamente.', 'error');
  } finally {
    btn.disabled = false;
  }
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  buscarDdd();
});
