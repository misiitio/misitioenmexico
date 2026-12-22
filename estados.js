function search_estado() {
  var input = document.getElementById('searchbar').value.toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  var items = document.querySelectorAll('a.mx-bar-item.mx-button');
  for (var i = 0; i < items.length; i++) {
    var name = items[i].textContent.toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    items[i].style.display = name.includes(input) ? '' : 'none';
  }
}
