<?php
function register_custom_woocommerce_routes()
{
	register_rest_route('ex', '/verify/payment', [
		'methods' => 'POST',
		'callback' => 'get_verify_payment',
	]);
	register_rest_route('ex', '/register/transaction', [
		'methods' => 'POST',
		'callback' => 'register_transaction',
	]);
	register_rest_route('v2', '/user/orders', array(
		'methods' => 'GET',
		'callback' => 'callback_get_user_orders',
		'permission_callback' => function ($request) {
			return is_user_logged_in();
		},
	));
}

add_action('rest_api_init', 'register_custom_woocommerce_routes');

function add_tin_to_billing_address( $fields ) {
    $fields['tin'] = array(
        'label' => __('NIP', 'woocommerce'),
        'show'  => true,
        'wrapper_class' => 'form-field-wide',
        'style' => '',
    );
    return $fields;
}
add_filter( 'woocommerce_admin_billing_fields', 'add_tin_to_billing_address' );

function add_custom_billing_fields( $fields ) {

    $fields['tin'] = array(
        'label' => __( 'NIP', 'woocommerce' ),
        'placeholder'   => _x('NIP', 'placeholder', 'woocommerce'),
        'required'  => true,
        'class'     => array('form-row-wide'),
        'clear'     => true
    );

    return $fields;
}
add_filter('woocommerce_billing_fields' ,'add_custom_billing_fields', 20, 1);

function adding_tin_to_order( $order_id, $order ) {
	error_log('Dodanie Nip-u oraz wysłanie maila do klienta po złożeniu nowego zamówienia.');
	$tin = $order->get_meta('tin');

	error_log('Czy Klient posiada NIP: ');
	error_log(print_r($tin, true));

	if($tin) {
		$order->update_meta_data('_billing_tin', $tin);
		$order->save();

		error_log('Aktualizacja NIP po złożeniu nowego zamówienia: ');
		error_log(print_r($tin, true));
	}
}

add_action( 'woocommerce_new_order', 'adding_tin_to_order', 10, 2 );

function ticket_order_status_change( $order_id, $old_status, $new_status ) {
	$order = wc_get_order( $order_id );
	$contains_bilet = false;
	foreach ($order->get_items() as $item) {
		$product = $item->get_product();
		if (has_term('bilet', 'product_cat', $product->get_id())) {
			$contains_bilet = true;
			break;
		}
	}

	if ($contains_bilet && $old_status == 'on-hold' && $new_status == 'pending') {
		error_log('Process zmiany statusu zamówienia biletu');
		$billing_email = $order->get_billing_email();
		$subject = 'Zamówienie biletu - ' . $product->name;
		$message =
			"
				<div style='max-width: 80%; margin: 0 auto;'>
					Cześć " . $order->get_billing_first_name() . ",<br />
					<p>Weryfikacja zamówienia Twojego biletu przebiegła pomyślnie! Chcielibyśmy Cię serdecznie powitać w gronie uczestników naszego wydarzenia.</p>
					<p>Aby dokończyć proces zakupu biletu, prosimy o przejście na naszą stronę ". APP_NAME . ", gdzie będziesz mógł dokonać płatności i potwierdzić
					swoje miejsce na wydarzeniu. Na stronie znajdziesz wszystkie niezbędne instrukcje oraz informacje dotyczące dostępnych opcji płatności.</p><br />
					<div style='text-align: center;'>
						<a style='padding: 10px 15px; color: #fff; text-decoration: none; text-transform: uppercase; background-color: #f58232; border-radius: 8px' href=" . FRONT_DOMAIN . "/zamowienie?orderId=" . $order_id . ">zapłać teraz</a>
					</div><br />
					<p>Jeśli masz jakiekolwiek pytania lub wątpliwości, nie wahaj się skontaktować z naszym zespołem obsługi klienta. </p>
					<p style='text-align: left; margin: 0;'>Z wyrazami szacunku</p>
	                <p style='text-align: left; margin: 0;'>" . EMAIL_FOOTER . "</p>
        		</div>
        	";
		wp_mail($billing_email, $subject, $message);
	}
}

add_action('woocommerce_order_status_changed', 'ticket_order_status_change', 10, 3);

function filter_add_customer_meta_fields( $args ) {
    $args['billing']['fields']['billing_tin'] = array(
        'label'       => __( 'NIP', 'woocommerce' ),
        'description' => '',
    );
    return $args;
}
add_filter( 'woocommerce_customer_meta_fields', 'filter_add_customer_meta_fields', 10, 1 );

function get_custom_customer_details($data, $customer, $user_id )
{
    $data['billing']['tin'] = get_user_meta( $user_id, 'billing_tin', true);
    return $data;
}
add_filter('woocommerce_ajax_get_customer_details', 'get_custom_customer_details', 10, 3);

function get_verify_payment($request) {
	$data = json_decode($request->get_body());
	$merchant_id = $data->merchantId;
	$pos_id = $data->posId;
	$session_id = $data->sessionId;
	$amount = $data->amount;
	$currency = $data->currency;
	$order_id = $data->orderId;

	error_log('Notyfikacja o statusie płatności z Przelewy24');
	error_log(print_r($data, true));

	$params = array(
		"sessionId" => $session_id,
		"orderId" => $order_id,
		"amount" => $amount,
		"currency" => $currency,
		"crc" => PRZELEWY24_CRC,
	);

	$data = json_encode($params, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
	$sign = hash('sha384', $data);

	error_log('Kod crc:' . $sign);

	$payload = array(
		'merchantId' => $merchant_id,
		'posId' => $pos_id,
		'sessionId' => $session_id,
		'amount' => $amount,
		'currency' => $currency,
		'orderId' => $order_id,
		'sign' => $sign,
	);

	$response = wp_remote_request( PRZELEWY24_API_ENDPOINT . '/transaction/verify', array(
		'method' => 'PUT',
		'headers' => array(
			'Content-Type' => 'application/json',
			'Authorization' => 'Basic ' . base64_encode( PRZELEWY24_POS_ID . ':' . PRZELEWY24_API_KEY ),
		),
		'body' => json_encode($payload)
	));

	if (is_wp_error($response)) {
		error_log('Błąd potwierdzenia płatności');
		error_log('Otrzymane dane przed potwierdzeniem: ' . json_encode($payload));
		error_log('Response po wysłaniu danych do potwierdzenia płatności: ' . json_encode($response));
		error_log($response->get_error_message());
	} else {
		$status = wp_remote_retrieve_response_code($response);
		$body = wp_remote_retrieve_body($response);
		error_log("Status code: {$status}");
		error_log("Response body: {$body}");
		error_log("Potwierdzenie płatności przebiegło pomyślnie");

		$orders = wc_get_orders( array(
			'meta_key' => 'sessionId',
			'meta_value' => $session_id,
		));

		if($orders) {
			foreach ($orders as $order) {
//				TWORZENIE KODU SUBSKRYBCJI BEZ MOŻLIWOŚCI RĘCZNEGO TWORZENIA ZAMÓWIEŃ
//				add_subscription_code($order);
				$payment = $order->payment_complete();
				$status = $order->update_status('completed');
				$order->save();
				error_log('Zmiana statusu zamówienia na completed ' . $order->ID . ': ' . $status);
				error_log('Zmiana płatności zamówienia: ' . $payment);
			}
		} else {
			error_log("Nie znaleziono zamówienia do aktualizacji danych dla płatności sessionId: " . $session_id);
		}
	}
}

function add_subscription_code($orderId)
{
	$order = wc_get_order($orderId);
	
	if ( $order->get_status() === 'completed' ) {
		
		$order_items = $order->get_items();
		$orders      = wc_get_orders( [] );
		
		foreach ( $order_items as $item_data ) {
			$product_id     = $item_data->get_product_id();
			$categories     = get_the_terms( $product_id, 'product_cat' );
			$category       = [];
			$existing_codes = [];
			
			foreach ( $categories as $term ) {
				$category = $term->slug;
			}
			
			foreach ( $orders as $orders_item ) {
				$meta_value = $orders_item->get_meta( 'order_subscription_data' );
				if ( $meta_value ) {
					foreach ( $meta_value as $code_data ) {
						$existing_codes[] = $code_data['code'];
					}
				}
			}
			
			if ( $category === 'subskrybcja' ) {
				$product          = $item_data->get_product();
				$product_quantity = $item_data->get_quantity();
				$attribute_value  = $product->get_attribute( 'prenumerata' );
				
				if ( $attribute_value ) {
					for ( $i = 0; $i < $product_quantity; $i ++ ) {
						do {
							$unique_id = wp_generate_uuid4();
						} while ( in_array( $unique_id, $existing_codes ) );
						
						date_default_timezone_set( 'Europe/Warsaw' );
						$current_timestamp = time();
						$formatted_date    = date( 'Y-m-d H:i:s', $current_timestamp );
						
						$unique_codes[] = [
							'code'                => $unique_id,
							'activated'           => 0,
							'order_id'            => $order->get_id(),
							'subscription_time'   => $attribute_value,
							'timestamp_creation'  => $formatted_date,
							'timestamp_activated' => ''
						];
						
						$existing_codes[] = $unique_id;
					}
					$order->add_meta_data( 'order_subscription_data', $unique_codes );
					$order->save();
				}
				
			} else {
				return null;
			}
		}
	}
}

add_action('woocommerce_order_status_completed', 'add_subscription_code', 2, 1);

function register_transaction($request)
{
	$params = $request->get_json_params();

	$amount = sanitize_text_field($params['amount']);
	$sessionId = sanitize_text_field($params['sessionId']);
	$currency = sanitize_text_field($params['currency']);
	$description = sanitize_text_field($params['description']);
	$emailClient = sanitize_email($params['emailClient']);
	$firstName = sanitize_text_field($params['firstName']);
	$lastName = sanitize_text_field($params['lastName']);
	$address = sanitize_text_field($params['address']);
	$zipCode = sanitize_text_field($params['zipCode']);
	$city = sanitize_text_field($params['city']);

	$data = [
		"merchantId" => PRZELEWY24_MERCHANT_ID,
		"posId" => PRZELEWY24_POS_ID,
		"sessionId" => $sessionId,
		"amount" => intval(str_replace(".", "", $amount)),
		"currency" => $currency,
		"description" => $description,
		"email" => $emailClient,
		"client" => $firstName . ' ' . $lastName,
		"address" => $address,
		"zip" => $zipCode,
		"city" => $city,
		"country" => "PL",
		"language" => "pl",
		"urlReturn" => URL_RETURN,
		"urlStatus" => URL_STATUS,
		"channel" => 8195,
		"waitForResult" => true,
		"regulationAccept" => false,
		"transferLabel" => 'Zakup ' . $description,
		"sign" => '',
		"cart" => array(
			array(
				'sellerId' => 'O&amp;O Jakub Ogórkiewicz',
				'sellerCategory' => 'E-commerce',
				'name' => $description,
				'description' => $description,
				'quantity' => 1,
				'price' => intval(str_replace(".", "", $amount)),
			)
		)
	];

	$dataSign = array(
		"sessionId" => $sessionId,
		"merchantId" => intval(PRZELEWY24_MERCHANT_ID),
		"amount" => intval(str_replace(".", "", $amount)),
		"currency" => $currency,
		"crc" => PRZELEWY24_CRC,
	);

	$signPreview = json_encode($dataSign, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
	$sign = hash('sha384', $signPreview);
	$data['sign'] = $sign;

	error_log('Wartość sign' . $sign);

	$url = PRZELEWY24_API_ENDPOINT . '/transaction/register';
	$headers = array(
		'Authorization' => 'Basic ' . base64_encode(PRZELEWY24_POS_ID . ':' . PRZELEWY24_API_KEY),
		'Content-Type' => 'application/json',
	);

	$response = wp_remote_post(
		$url,
		array(
			'method' => 'POST',
			'headers' => $headers,
			'body' => json_encode($data),
		)
	);

	if (!is_wp_error($response)) {
		$response_body = json_decode(wp_remote_retrieve_body($response), true);
		$token = $response_body['data']['token'];
		error_log('Transakcja została zarejestrowana pomyślnie');
		error_log(json_encode($response_body));
	} else {
		$error_message = $response->get_error_message();
		error_log('Wystąpił błąd podczas rejestracji transakcji: ' . $error_message);
		wp_send_json_error($error_message, 400);
		exit;
	}

	return $token;
}

function callback_get_user_orders($request)
{
    $user = wp_get_current_user();
    $args = array(
        'customer_id' => $user->ID,
        'limit' => -1,
        'orderby' => 'date_paid',
        'order' => 'DESC'
    );
    $all_orders = [];
    $orders = wc_get_orders($args);
    foreach ($orders as $order) {
        $result= array();
        $result = $order->get_data();
        $result['items'] = array();
        foreach ($order->get_items() as $item_id => $item) {
            $product_id = $item->get_product_id();
            $product_cats = wp_get_post_terms($product_id, 'product_cat', array('fields' => 'ids'));
            $result['items'][] = $item->get_data();
        }
        $all_orders[] = $result;
    }
    wp_send_json_success($all_orders);
}

function custom_refund_action($order_id, $refund_id) {
	$order = wc_get_order($order_id);
	$order_items = $order->get_items();
	$order_codes = $order->get_meta('order_subscription_data');
	$categories = null;
	$users = get_users();
	
	foreach ($order_items as $item_id => $item) {
		$product_id = $item->get_product_id();
		$product = wc_get_product($product_id);
		$attribute_value = $product->get_attribute('prenumerata');
		$categories = get_the_terms( $product_id, 'product_cat' );
	}
	
	$category = null;
	$existing_codes = [];
	$today = strtotime('today');

	foreach ($categories as $term) {
		$category = $term->slug;
	}

	if($category === 'subskrybcja' && $attribute_value) {
		if ($order_codes) {
			foreach ($order_codes as $order_code) {
				$existing_codes[] = [
					'code' => $order_code['code'],
					'time' => $order_code['subscription_time']
				];
			}
		}
		
		foreach ($users as $user) {
			$user_subscription_data = get_user_meta($user->ID, 'user_subscription_data', true);
			if (!empty($user_subscription_data) && is_array($user_subscription_data['codes'])) {
				foreach ($user_subscription_data['codes'] as $code) {
					foreach ($existing_codes as $existing_code) {
						if ($code === $existing_code['code']) {
							if($user_subscription_data['subscription_end_time'] < $today) {
								// Subscription not valid - remove time end subscription
								$user_subscription_data['subscription_end_time'] = '';
							} else if ($user_subscription_data['subscription_end_time'] > $today) {
								// Subscription valid - remove time from time end subscription
								$existing_date = strtotime($user_subscription_data['subscription_end_time']);
								$remove_date = strtotime('-' . $existing_code['time'] . ' days', $existing_date);
								if($remove_date < $today) {
									$user_subscription_data['subscription_end_time'] = '';
								} else {
									$formatted_remove_date = date('Y-m-d H:i:s', $remove_date);
									$user_subscription_data['subscription_end_time'] = $formatted_remove_date;
								}
							} else {
								$user_subscription_data['subscription_end_time'] = '';
							}
							delete_post_meta($order_id, 'order_subscription_data');
							update_user_meta($user->ID, 'user_subscription_data', $user_subscription_data);
							break;
						} else {
							// Remove codes from order without user meta data
							delete_post_meta($order_id, 'order_subscription_data');
						}
					}
				}
			} else {
				// Remove codes from order without user meta data
				delete_post_meta($order_id, 'order_subscription_data');
			}
		}
	} else {
		return null;
	}
}

add_action('woocommerce_order_status_refunded', 'custom_refund_action', 10, 2);

function custom_add_note_invoice($order_id, $type = 'invoice') {
	$order = wc_get_order($order_id);
	
	$invoice_id = get_post_meta($order_id, '_' . $type . '_generated', true);
	$event_id = get_post_meta($order_id, 'eventId', true);
	$current_value = get_post_meta($order_id, '_notes', true);
	
	if(!empty($event_id)) {
		$event_post = get_post($event_id);
		$title = $event_post->post_title;
		
		if(!empty($title)) {
			if (!empty($current_value)) {
				$updated_value = 'Faktura za wydarzenie ' . $title . "\n" . $current_value . "\n" . 'Metoda kasowa';
			} else {
				$updated_value = 'Faktura za wydarzenie ' . $title . "\n" . 'Metoda kasowa';
			}
			update_post_meta($invoice_id, '_notes', $updated_value);
		}
	} else {
		foreach ($order->get_items() as $item_data) {
			$product_name = $item_data->get_name();
			
			if ($product_name == 'Wersja mobilna') {
				if (!empty($current_value)) {
					$updated_value = 'Faktura za prenumeratę mobilną ' . APP_NAME . "\n" . $current_value . "\n" . 'Metoda kasowa';
				} else {
					$updated_value = 'Faktura za prenumeratę mobilną ' . APP_NAME . "\n" . 'Metoda kasowa';
				}
				update_post_meta($invoice_id, '_notes', $updated_value);
				break;
			} else if ($product_name == 'Wersja papierowa') {
				if (!empty($current_value)) {
					$updated_value = 'Faktura za prenumeratę papierową ' . APP_NAME . "\n" . $current_value . "\n" . 'Metoda kasowa';
				} else {
					$updated_value = 'Faktura za prenumeratę papierową ' . APP_NAME . "\n" . 'Metoda kasowa';
				}
				update_post_meta($invoice_id, '_notes', $updated_value);
				break;
			} else if ($product_name == 'Wersja papierowa + mobilna') {
				if (!empty($current_value)) {
					$updated_value = 'Faktura za prenumeratę papierową oraz mobilną ' . APP_NAME . "\n" . $current_value . "\n" . 'Metoda kasowa';
				} else {
					$updated_value = 'Faktura za prenumeratę papierową oraz mobilną ' . APP_NAME . "\n" . 'Metoda kasowa';
				}
				update_post_meta($invoice_id, '_notes', $updated_value);
				break;
			}
		}
	}
}

add_action('woocommerce_order_status_completed', 'custom_add_note_invoice');

function change_invoices_company_data( $order ) {
	$changes = $order->get_changes();
	$order_id = $order->get_id();
	$event_id = get_post_meta($order_id, 'eventId', true);
	
	if(!empty($changes) && isset($changes['status'])) {
		$new_status = $changes['status'];
		
		if ('completed' === $new_status) {
			if(!empty($event_id)) {
				update_option('inspire_invoices_company_name', 'MPR sp z o.o.');
				update_option('inspire_invoices_company_address', 'ul. Heleny Szafran 6
60-693 Władysławowo');
				update_option('inspire_invoices_company_nip', '781-202-69-10');
			} else {
				update_option('inspire_invoices_company_name', 'MPF sp z o.o.');
				update_option('inspire_invoices_company_address', 'ul. Heleny Szafran 6
60-693 Poznań');
				update_option('inspire_invoices_company_nip', '781-202-69-09');
			}
		}
	}
	return $order;
}

//add_filter( 'woocommerce_before_order_object_save', 'change_invoices_company_data', 10, 1 );

function add_pay_method_in_invoice_note($post_ID, $post, $update) {
	if ($post->post_type == 'inspire_invoice' && $post->post_status == 'publish') {
		$current_value = get_post_meta($post_ID, '_notes', true);
		if (!empty($current_value)) {
			$updated_value = $current_value . "\n" . 'Metoda kasowa';
		} else {
			$updated_value = 'Metoda kasowa';
		}
		$update_result = update_post_meta($post_ID, '_notes', $updated_value);
	}
}
add_action('save_post', 'add_pay_method_in_invoice_note', 10, 3);
