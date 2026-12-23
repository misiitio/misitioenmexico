var municipiosDataLoading = false;

function normalizeSearch(s) {
  return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

function loadMunicipiosData() {
  if (window.MUNICIPIOS || municipiosDataLoading) return;
  var first = document.querySelector('a[data-clave]');
  if (!first) return;
  municipiosDataLoading = true;
  var sc = document.createElement('script');
  sc.src = './municipios-data/' + first.getAttribute('data-clave').slice(0, 2) + '.js?v=20261223a';
  sc.onload = function () { search_estado(); };
  document.head.appendChild(sc);
}

function search_estado() {
  loadMunicipiosData();
  var input = normalizeSearch(document.getElementById('searchbar').value);
  var items = document.querySelectorAll('a.mx-bar-item.mx-button');
  for (var i = 0; i < items.length; i++) {
    var text = items[i].textContent;
    var clave = items[i].getAttribute('data-clave');
    if (window.MUNICIPIOS && clave && window.MUNICIPIOS[clave]) {
      text += ' ' + window.MUNICIPIOS[clave][3];
    }
    items[i].style.display = normalizeSearch(text).includes(input) ? '' : 'none';
  }
}
