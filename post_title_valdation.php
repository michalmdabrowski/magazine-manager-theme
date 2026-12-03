<?php
function rtp_force_post_title_init()
{
    wp_enqueue_script('jquery');
}
function rtp_force_post_title( $post )
{
    $validation_message = _("Tytuł jest wymagany");

        echo "<script type='text/javascript'>\n";
        echo "
    jQuery( document ).ready(function() {
      jQuery('#publish').click(function(){
        var testervar = jQuery('[id^=\"titlediv\"]').find('#title');
        if (testervar.val().length < 1)
        {
          setTimeout(\"jQuery('#ajax-loading').css('visibility', 'hidden');\", 100);
          var validator_snippet = '<div style=\"padding: 10px; color: #fff; margin-top: -3px; background: #F55E4F;\">" . $validation_message . "</div>';                    
          jQuery('[id^=\"titlediv\"]').find('#titlewrap').append(validator_snippet);          
          setTimeout(\"jQuery('#publish').removeClass('button-primary-disabled');\", 100);
          return false;
        }
      });
    });\n";
        echo "</script>\n";
}
add_action( 'admin_init', 'rtp_force_post_title_init' );
add_action( 'edit_form_after_title', 'rtp_force_post_title' );