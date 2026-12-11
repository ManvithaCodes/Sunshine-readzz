$(document).ready(function() {
  $('.quantity').on('input', function() {
    var row = $(this).closest('tr');
    var price = parseFloat(row.find('td:eq(2)').text().replace('$', ''));
    var quantity = parseInt($(this).val());
    var subtotal = price * quantity;
    row.find('td:eq(4)').text('$' + subtotal.toFixed(2));
    updateTotal();
  });
  function updateTotal() {
    var total = 0;
    $('.subtotal').each(function() {
      var subtotal = parseFloat($(this).text().replace('$', ''));
      total += subtotal;
    });
    $('#total').text('$' + total.toFixed(2));
  }
});
