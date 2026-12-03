<?php
/**
 * Customer on-hold order email
 *
 * This template can be overridden by copying it to yourtheme/woocommerce/emails/customer-on-hold-order.php.
 *
 * HOWEVER, on occasion WooCommerce will need to update template files and you
 * (the theme developer) will need to copy the new files to your theme to
 * maintain compatibility. We try to do this as little as possible, but it does
 * happen. When this occurs the version of the template file will be bumped and
 * the readme will list any important changes.
 *
 * @see https://docs.woocommerce.com/document/template-structure/
 * @package WooCommerce\Templates\Emails
 * @version 7.3.0
 */

defined( 'ABSPATH' ) || exit;

/*
 * @hooked WC_Emails::email_header() Output the email header
 */
//do_action( 'woocommerce_email_header', $email_heading, $email ); ?>

<?php /* translators: %s: Customer first name */ ?>
    <?php if (APP_NAME === 'Smart Business'): ?>
        <div style="max-width: 80%; margin: 0 auto;">
            <p style="text-align: left; color: black;"><?php esc_html_e( 'Cześć', 'woocommerce' ) ?>!</p>
            <p style="text-align: left; color: black;"><?php esc_html_e( 'Dziękujemy za zapisanie się na nasze wydarzenie. Twoje zgłoszenie zostało odebrane i przechodzi aktualnie proces weryfikacji. Potrwa on maksymalnie jeden dzień roboczy.', 'woocommerce' ); ?></p>
            <p style="text-align: left; color: black;"><?php esc_html_e( 'Po zakończeniu procesu weryfikacji otrzymasz link pozwalający na szybkie opłacenie zamówienia.', 'woocommerce' ); ?></p>
            <p style="text-align: left; color: black;"><?php esc_html_e( 'Jeśli masz jakiekolwiek pytania lub potrzebujesz dodatkowych informacji, prosimy o skontaktowanie się z naszym zespołem obsługi klienta. Jesteśmy tutaj, aby Ci pomóc.', 'woocommerce' ); ?></p>
            <p style="text-align: left; margin: 0;"><?php esc_html_e( 'Do zobaczenia niedługo!', 'woocommerce' ); ?></p>
            <p style="text-align: left; margin: 0;"><?php esc_html_e( 'Pozdrawiamy,', 'woocommerce' ); ?></p>
            <p style="text-align: left; margin: 0; color: black;"><b><?php esc_html_e( EMAIL_FOOTER, 'woocommerce' ); ?></b></p>
            <a style="text-align: left; color: black; margin: 0; width: 100%; display: block;" href="mailto:<?= EMAIL_FOOTER_ADDRESS ?>"><?php esc_html_e( EMAIL_FOOTER_ADDRESS, 'woocommerce' ); ?></a>
            <p style="text-align: left; margin: 0; color: black;"><?php esc_html_e( EMAIL_FOOTER_PHONE, 'woocommerce' ); ?></p>
        </div>
    <?php else: ?>
        <div style="max-width: 80%; margin: 0 auto;">
            <p style="text-align: left; color: black;"><?php printf( esc_html__( 'Cześć, %s', 'woocommerce' ), esc_html( $order->get_billing_first_name() ) . '!' ); ?></p>
            <p style="text-align: left; color: black;"><?php esc_html_e( 'Dziękujemy za zapisanie się na nasze wydarzenie. Chcielibyśmy poinformować, że Twoje zgłoszenie zostało odebrane i przechodzi aktualnie proces weryfikacji.', 'woocommerce' ); ?></p>
            <p style="text-align: left; color: black;"><?php esc_html_e( 'Prosimy o cierpliwość i zrozumienie, ponieważ weryfikacja może chwilę potrwać. Jednakże zapewniamy Cię, że dołożymy wszelkich starań, aby jak najszybciej odpowiedzieć na Twoje zgłoszenie.', 'woocommerce' ); ?></p>
            <p style="text-align: left; color: black;"><?php esc_html_e( 'Jeśli masz jakiekolwiek pytania lub potrzebujesz dodatkowych informacji, prosimy o skontaktowanie się z naszym zespołem obsługi klienta. Jesteśmy tutaj, aby Ci pomóc.', 'woocommerce' ); ?></p>
            <p style="text-align: left; margin: 0;"><?php esc_html_e( 'Pozdrawiamy,', 'woocommerce' ); ?></p>
            <p style="text-align: left; margin: 0; color: black;"><b><?php esc_html_e( EMAIL_FOOTER, 'woocommerce' ); ?></b></p>
            <a style="text-align: left; color: black; margin: 0; width: 100%; display: block;" href="mailto:<?= EMAIL_FOOTER_ADDRESS ?>"><?php esc_html_e( EMAIL_FOOTER_ADDRESS, 'woocommerce' ); ?></a>
            <p style="text-align: left; margin: 0; color: black;"><?php esc_html_e( EMAIL_FOOTER_PHONE, 'woocommerce' ); ?></p>
        </div>
    <?php endif; ?>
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
//$tin = $order->get_meta('tin');
//do_action( 'woocommerce_email_customer_details', $order, $sent_to_admin, $plain_text, $tin, $email );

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
