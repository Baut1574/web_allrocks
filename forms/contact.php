<?php

  // contact@example.com dirección de correo electrónico real.
  $receiving_email_address = 'contacto@allrocks.com.co';

  if( file_exists($php_email_form = '../assets/vendor/php-email-form/php-email-form.php' )) {
    include( $php_email_form );
  } else {
    die( 'Unable to load the "PHP Email Form" Library!');
  }

  $contact = new PHP_Email_Form;
  $contact->ajax = true;
  
  $contact->to = $receiving_email_address;
  $contact->from_name = $_POST['name'];
  $contact->from_email = $_POST['email'];
  $contact->subject = $_POST['subject'];

  // usar SMTP para enviar correos electrónicos. Debes introducir tus credenciales SMTP correctas.
  
  $contact->smtp = array(
    'host' => 'mail.allrocks.com.co',
    'username' => 'contacto@allrocks.com.co',
    'password' => 'AllRocskdwE3M',
    'port' => '465'
  );
  

  $contact->add_message( $_POST['name'], 'From');
  $contact->add_message( $_POST['email'], 'Email');
  $contact->add_message( $_POST['message'], 'Message', 10);

  echo $contact->send();
?>
