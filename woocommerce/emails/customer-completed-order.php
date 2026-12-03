<?php
/**
 * Customer completed order email
 *
 * This template can be overridden by copying it to yourtheme/woocommerce/emails/customer-completed-order.php.
 *
 * HOWEVER, on occasion WooCommerce will need to update template files and you
 * (the theme developer) will need to copy the new files to your theme to
 * maintain compatibility. We try to do this as little as possible, but it does
 * happen. When this occurs the version of the template file will be bumped and
 * the readme will list any important changes.
 *
 * @see https://docs.woocommerce.com/document/template-structure/
 * @package WooCommerce\Templates\Emails
 * @version 3.7.0
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$text_align = is_rtl() ? 'right' : 'left';

/*
 * @hooked WC_Emails::email_header() Output the email header
 */
//do_action( 'woocommerce_email_header', $email_heading, $email ); ?>

<?php /* translators: %s: Customer first name */ ?>
    
    <?php
        $type = 'invoice';
	    $id = $order->get_id();
        $invoice_id = get_post_meta($id, '_' . $type . '_generated', true);
        if ($invoice_id) {
            $download_hash = get_post_meta($invoice_id, '_download_hash', true);
            $url =  admin_url(sprintf('admin-ajax.php?action=fiw_get_document&id=%1$s&hash=%2$s&save_file=1', $invoice_id, $download_hash));
        } else {
            $url = null;
        }
    ?>
    <div style="max-width: 80%; margin: 0 auto;">
        <p style="text-align: left;"><?php printf( esc_html__( 'Cześć %s,', 'woocommerce' ), esc_html( $order->get_billing_first_name() ) ); ?></p>
        <p style="text-align: left;"><?php esc_html_e( 'Z przyjemnością informujemy, że zakończyliśmy realizację Twojego zamówienia.', 'woocommerce' ); ?></p>
        <p style="text-align: left;"><?php if ($url) esc_html_e( 'Aby ułatwić Ci dostęp do faktury związanej z Twoim zamówieniem, prosimy o skorzystanie z poniższego linku, który umożliwi Ci pobranie pliku PDF z fakturą:', 'woocommerce' ); ?></p><br />
        <?php if ($url)  echo '<div style="text-align: center;"><a style="padding: 10px 15px; color: #fff; text-decoration: none; text-transform: uppercase; background-color: #f58232; border-radius: 8px" href="' . $url . '">pobierz pdf</a></div><br />';  ?>
	    <?php
		    $order = wc_get_order($id);
		    $order_codes = $order->get_meta('order_subscription_data');
		    if ($order_codes) {
			    foreach ($order_codes as $code_data) {
				    $existing_codes[] = $code_data['code'];
			    }
		    }
	    ?>
	    <?php if($order_codes): ?>
		    <?php echo '<p style="text-align: left;">Identyfikator/-y kodu/-ów w celu aktywowania prenumeraty </p>' ?>
	    <?php endif; ?>
	    <?php if($existing_codes): ?>
		    <?php foreach ($existing_codes as $index => $code): ?>
                <p style="text-align: left;"><?php echo $index + 1 . '. ' . 'Kod: <b>' . $code ?></b></p>
		    <?php endforeach; ?>
	    <?php endif; ?>
        <p style="text-align: left;"><?php esc_html_e( 'Jeśli masz jakiekolwiek pytania lub wątpliwości dotyczące zamówienia lub faktury skontaktuj się z nami drogą mailową lub telefonicznie, a udzielimy Ci wszelkich potrzebnych informacji.', 'woocommerce' ); ?></p>
        <p style="text-align: left; margin: 0;"><?php esc_html_e( 'Z wyrazami szacunku', 'woocommerce' ); ?></p>
        <p style="text-align: left; margin: 0;"><?php esc_html_e( EMAIL_FOOTER, 'woocommerce' ); ?></p>
    </div>
<?php

/*
 * @hooked WC_Emails::order_details() Shows the order details table.
 * @hooked WC_Structured_Data::generate_order_data() Generates structured data.
 * @hooked WC_Structured_Data::output_structured_data() Outputs structured data.
 * @since 2.5.0
 */
//do_action( 'woocommerce_email_order_details', $order, $sent_to_admin, $plain_text, $email );

/*
 * @hooked WC_Emails::order_meta() Shows order meta data.
 */
//do_action( 'woocommerce_email_order_meta', $order, $sent_to_admin, $plain_text, $email );

/*
 * @hooked WC_Emails::customer_details() Shows customer details
 * @hooked WC_Emails::email_address() Shows email address
 */

//do_action( 'woocommerce_email_customer_details', $order, $sent_to_admin, $plain_text, $email );
?>

<!--    <table id="addresses" cellspacing="0" cellpadding="0" style="width: 100%; vertical-align: top; margin-bottom: 40px; padding: 0;">-->
<!--        <tr>-->
<!--           <td class="td" style="text-align:<?php //echo esc_attr( $text_align ); ?>; font-family: 'Helvetica Neue', Helvetica, Roboto, Arial, sans-serif; border: 0; padding: 0;" valign="top" width="50%">-->
<!--               <h2><?php //esc_html_e( 'Billing address', 'woocommerce' ); ?></h2>-->
<!---->
<!--                <address class="address">-->
<!--					--><?php //echo wp_kses_post( $order->get_formatted_billing_address( __( 'N/A', 'woocommerce' ) ) ); ?>
<!--					--><?php //if ( $order->get_billing_phone() ) : ?>
<!--                        <p>--><?php //echo wp_kses_post( $order->get_billing_phone() ); ?><!--</p>-->
<!--					--><?php //endif; ?>
<!---->
<!--					--><?php //if ( $order->get_meta( '_billing_tin', true ) ) : ?>
<!--                        <br />--><?php //echo 'NIP: ' . $order->get_meta( '_billing_tin', true ); ?><!--<br />-->
<!--					--><?php //endif; ?>
<!---->
<!--	                --><?php //if ( $order->get_billing_email() ) : ?>
<!--                        <br />-->
<!--                        --><?php //echo 'Adres email: ' . $order->get_billing_email(); ?><!--<br />-->
<!--	                --><?php //endif; ?>
<!--                </address>-->
<!--            </td>-->
<!--        </tr>-->
<!--    </table>-->

<?php

/**
 * Show user-defined additional content - this is set in each email's settings.
 */
//if ( $additional_content ) {
//	echo wp_kses_post( wpautop( wptexturize( $additional_content ) ) );
//}

/*
 * @hooked WC_Emails::email_footer() Output the email footer
 */
//do_action( 'woocommerce_email_footer', $email );
