$(document).ready(function() {

  $('.navbar-burger').click(function() {
    if ($('#mainNav').attr('class') == 'navbar-menu') {
      $('.navbar-burger').attr({ class: 'navbar-burger is-active' });
      $('#mainNav').attr({ class: 'navbar-menu is-active' });
    } else {
      $('.navbar-burger').attr({ class: 'navbar-burger' });
      $('#mainNav').attr({ class: 'navbar-menu' });
    }
    return false;
  });


  $('#riverbend-btn').click(function() {
    $('#shop-modal-title').html('Riverbend Roasters');
    $('#shop-modal-body').html($('#riverbend-info').html());
    $('#shop-modal').attr({ class: 'modal is-active' });
    return false;
  });
  $('#secondspin-btn').click(function() {
    $('#shop-modal-title').html('Second Spin Thrift');
    $('#shop-modal-body').html($('#secondspin-info').html());
    $('#shop-modal').attr({ class: 'modal is-active' });
    return false;
  });
  $('#hillside-btn').click(function() {
    $('#shop-modal-title').html('Hillside Greens');
    $('#shop-modal-body').html($('#hillside-info').html());
    $('#shop-modal').attr({ class: 'modal is-active' });
    return false;
  });
  $('#refill-btn').click(function() {
    $('#shop-modal-title').html('The Refill Station');
    $('#shop-modal-body').html($('#refill-info').html());
    $('#shop-modal').attr({ class: 'modal is-active' });
    return false;
  });
  $('#maple-btn').click(function() {
    $('#shop-modal-title').html('Maple &amp; Mend');
    $('#shop-modal-body').html($('#maple-info').html());
    $('#shop-modal').attr({ class: 'modal is-active' });
    return false;
  });
  $('#cedar-btn').click(function() {
    $('#shop-modal-title').html('Cedar Loaf Bakery');
    $('#shop-modal-body').html($('#cedar-info').html());
    $('#shop-modal').attr({ class: 'modal is-active' });
    return false;
  });

  
  $('.modal-background').click(function() {
    $('#shop-modal').attr({ class: 'modal' });
  });
  $('.modal-close-btn').click(function() {
    $('#shop-modal').attr({ class: 'modal' });
  });

  
  $('#filter-all').click(function() {
    $('.shop').css('display', 'block');
    return false;
  });
  $('#filter-cafe').click(function() {
    $('.shop').css('display', 'none');
    $('.cafe').css('display', 'block');
    return false;
  });
  $('#filter-thrift').click(function() {
    $('.shop').css('display', 'none');
    $('.thrift').css('display', 'block');
    return false;
  });
  $('#filter-market').click(function() {
    $('.shop').css('display', 'none');
    $('.market').css('display', 'block');
    return false;
  });
  $('#filter-refill').click(function() {
    $('.shop').css('display', 'none');
    $('.refill').css('display', 'block');
    return false;
  });
  $('#filter-repair').click(function() {
    $('.shop').css('display', 'none');
    $('.repair').css('display', 'block');
    return false;
  });
  $('#filter-bakery').click(function() {
    $('.shop').css('display', 'none');
    $('.bakery').css('display', 'block');
    return false;
  });

  $('#form-success .delete').click(function() {
    $('#form-success').css('display', 'none');
  });

});



function validateForm() {
  if (document.forms[0].userName.value == "") {
    alert("Name field cannot be empty.");
    return false;
  } 

  if (document.forms[0].userMessage.value == "") {
    alert("Please write a message.");
    return false;
  } 

  $('#success-name').html(document.forms[0].userName.value);
  $('#form-success').css('display', 'block');
  return false;
} 
