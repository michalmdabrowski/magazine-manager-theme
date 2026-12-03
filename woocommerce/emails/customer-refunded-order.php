<?php
/**
 * Customer refunded order email
 *
 * This template can be overridden by copying it to yourtheme/woocommerce/emails/customer-refunded-order.php.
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

defined( 'ABSPATH' ) || exit;

/*
 * @hooked WC_Emails::email_header() Output the email header
 */
//do_action( 'woocommerce_email_header', $email_heading, $email ); ?>

<?php /* translators: %s: Customer first name */ ?>
<!--<p>--><?php //printf( esc_html__( 'Hi %s,', 'woocommerce' ), esc_html( $order->get_billing_first_name() ) ); ?><!--</p>-->

<!--<p>-->
<?php
//if ( $partial_refund ) {
//	/* translators: %s: Site title */
//	printf( esc_html__( 'Chcielibyśmy poinformować Cię, że Twoje zamówienie ze sklepu Logistics Manager zostało zwrócone. Poniżej znajduje się link do pobrania skorygowanej faktury:', 'woocommerce' ), wp_specialchars_decode( get_option( 'blogname' ), ENT_QUOTES ) ); // phpcs:ignore WordPress.XSS.EscapeOutput.OutputNotEscaped
//} else {
//	/* translators: %s: Site title */
//	printf( esc_html__( 'Chcielibyśmy poinformować Cię, że Twoje zamówienie ze sklepu Logistics Manager zostało zwrócone. Poniżej znajduje się link do pobrania skorygowanej faktury:', 'woocommerce' ), wp_specialchars_decode( get_option( 'blogname' ), ENT_QUOTES ) ); // phpcs:ignore WordPress.XSS.EscapeOutput.OutputNotEscaped
//}
//?>
<!--</p>-->
<?php

/*
 * @hooked WC_Emails::order_details() Shows the order details table.
 * @hooked WC_Structured_Data::generate_order_data() Generates structured data.
 * @hooked WC_Structured_Data::output_structured_data() Outputs structured data.
 * @since 2.5.0
 */
    ?>
    <div style="display: none;">
    <?php
        do_action( 'woocommerce_email_order_details', $order, $sent_to_admin, $plain_text, $email );
    ?>
    </div>
    <?php

        $type = 'invoice';
        $id = $order->get_id();
	    $invoice_id_corrections = get_post_meta($id, '_' . $type . '_corrections', true);
        if ($invoice_id_corrections) {
            $download_hash = get_post_meta($invoice_id_corrections, '_download_hash', true);
            $url = admin_url(sprintf('admin-ajax.php?action=fiw_get_document&id=%1$s&hash=%2$s&save_file=1', $invoice_id_corrections, $download_hash));
        } else {
            $url = null;
        }
    ?>

    <div style="max-width: 80%; margin: 0 auto;">
        <p style="text-align: left;"><?php printf( esc_html__( 'Hi %s,', 'woocommerce' ), esc_html( $order->get_billing_first_name() ) ); ?></p>
        <p style="text-align: left;"><?php esc_html_e( 'Chcielibyśmy poinformować Cię, że Twoje zamówienie ze sklepu ' . APP_NAME . ' zostało zwrócone. Poniżej znajduje się link do pobrania skorygowanej faktury:', 'woocommerce' ); ?></p><br />
	    <?php if ($url)  echo '<div style="text-align: center;"><a style="padding: 10px 15px; color: #fff; text-decoration: none; text-transform: uppercase; background-color: #f58232; border-radius: 8px" href="' . $url . '">pobierz pdf</a></div><br />';  ?>
        <p style="text-align: left;"><?php esc_html_e( 'Jeśli masz jakiekolwiek pytania lub potrzebujesz dodatkowych informacji dotyczących zwrotu zamówienia, prosimy o kontakt z naszym zespołem obsługi klienta.', 'woocommerce' ); ?></p>
        <p style="text-align: left; margin: 0;"><?php esc_html_e( 'Z wyrazami szacunku', 'woocommerce' ); ?></p>
        <p style="text-align: left; margin: 0;"><?php esc_html_e( EMAIL_FOOTER, 'woocommerce' ); ?></p>
    </div>
<?php
/*
 * @hooked WC_Emails::order_meta() Shows order meta data.
 */
//do_action( 'woocommerce_email_order_meta', $order, $sent_to_admin, $plain_text, $email );

/*
 * @hooked WC_Emails::customer_details() Shows customer details
 * @hooked WC_Emails::email_address() Shows email address
 */
//do_action( 'woocommerce_email_customer_details', $order, $sent_to_admin, $plain_text, $email );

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
