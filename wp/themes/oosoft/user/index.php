<?php
	
	function register_auth_routes()
{
    register_rest_route('ex', '/account/password/reset', [
        'methods' => 'POST',
        'callback' => 'send_reset_user_password',
    ]);

    register_rest_route('ex', '/reset-password', array(
        'methods' => 'POST',
        'callback' => 'reset_user_password',
    ));

    register_rest_route('ex', '/register/user', array(
        'methods' => 'POST',
        'callback' => 'callback_register_user',
    ));

    register_rest_route('ex', '/verify', array(
        'methods' => 'GET',
        'callback' => 'callback_verify_user_account',
    ));

    register_rest_route('ex', '/valid/verify', array(
        'methods' => 'POST',
        'callback' => 'callback_valid_verify_user_account',
    ));

    register_rest_route('ex', '/user', array(
        'methods' => 'PUT',
        'callback' => 'callback_update_user',
        'permission_callback' => function ($request) {
            return is_user_logged_in();
        },
    ));
		
    register_rest_route('ex', '/user/billing-address', array(
        'methods' => 'PUT',
        'callback' => 'callback_update_user_billing_address',
        'permission_callback' => function ($request) {
            return is_user_logged_in();
        },
    ));
	
	register_rest_route('ex', '/user/invoices', array(
		'methods' => 'GET',
		'callback' => 'callback_get_user_invoices',
		'permission_callback' => function ($request) {
			return is_user_logged_in();
		},
	));
	
	register_rest_route('ex', '/user/check/code', array(
		'methods' => 'POST',
		'callback' => 'callback_get_user_check_code',
		'permission_callback' => function ($request) {
			return is_user_logged_in();
		},
	));
	
	register_rest_route('ex', '/user/activate/subscription', array(
		'methods' => 'POST',
		'callback' => 'callback_get_user_activate_subscription',
		'permission_callback' => function ($request) {
			return is_user_logged_in();
		},
	));
		
    register_rest_route('ex', '/user/password-reset', array(
        'methods' => 'PUT',
        'callback' => 'callback_update_user_password_reset',
        'permission_callback' => function ($request) {
            return is_user_logged_in();
        },
    ));
		
    register_rest_route('ex', '/user/materials', array(
        'methods' => 'GET',
        'callback' => function ($request) {
            wp_send_json_success(get_field('user_materials', 'option'));
        },
    ));
}

add_action('rest_api_init', 'register_auth_routes');

function set_password_reset_expiration($expiration)
{
    return MINUTE_IN_SECONDS * 30;
}

add_filter('password_reset_expiration', 'set_password_reset_expiration');

/**
 * Modify the payload/ token's data before being encoded & signed.
 *
 * @param array $payload The default payload
 * @param WP_User $user The authenticated user.
 * .
 * @return array The payload/ token's data.
 */
add_filter(
    'jwt_auth_payload',
    function ($payload, $user) {
        $user_verify_status = get_user_meta($user->ID, 'verify_status', true);
        if (!$user_verify_status) {
            wp_send_json_error([
                'success' => false,
                'message' => 'Konto nie zostało potwierdzone.'
            ]);
            return;
        }
        $subscription = get_orders_data($user->ID);
        $payload['subscription'] = $subscription;
        $payload['billingAddress'] = get_billing_address($user->ID);

        return $payload;
    },
    10,
    2
);

function get_orders_data($user_id)
{
	$user_subscription = get_user_meta($user_id, 'user_subscription_data');
    return $user_subscription;
}

function get_billing_address($user_id)
{
    $customer = new WC_Customer($user_id);
    return [
        'firstName' => $customer->get_billing_first_name(),
        'lastName' => $customer->get_billing_last_name(),
        'company' => get_user_meta( $user_id, 'billing_company', true),
        'firstAddressLine' => get_user_meta( $user_id, 'billing_address_1', true),
        'zipCode' => get_user_meta( $user_id, 'billing_postcode', true),
        'city' => get_user_meta( $user_id, 'billing_city', true),
        'tin' => get_user_meta( $user_id, 'billing_tin', true)
        ];
}
	/**
     * Change the token's expire value.
     *
     * @param int $expire The default "exp" value in timestamp.
     * @param int $issued_at The "iat" value in timestamp.
     *
     * @return int The "nbf" value.
     */
add_filter(
    'jwt_auth_expire',
    function ($expire, $issued_at) {
        return $issued_at + (12 * 60 * 60);
    },
    10,
    2
);

function send_reset_user_password($request)
{
    $email = sanitize_email($request["email"]);
    $user = get_user_by('email', $email);

    if (!$user) {
        error_log("User with requested email: {$email} does not exist");
        wp_send_json_error();
        exit;
    }

    $key = get_password_reset_key($user);

    $reset_link = FRONT_DOMAIN . '/resetowanie-hasla?key=' . $key . '&login=' . rawurlencode($user->user_login);
    $subject = 'Resetowanie hasła';
    $message = 'Ktoś poprosił o wygenerowanie nowego hasła dla następującego konta - Nazwa użytkownika: ' . $user->user_login . "<br>";
    $message .= 'Jeśli to był błąd, zignoruj tego maila.' . "<br>";
    $message .= "Aby ustawić nowe hasło, <a href='" . $reset_link . "' target='_blank'>kliknij tutaj</a>.";
    $headers = array('Content-Type: text/html; charset=UTF-8');

    if (wp_mail($email, $subject, $message, $headers)) {
        wp_send_json_success();
    } else {
        wp_send_json_error();
    }
    exit;
}

function reset_user_password($request)
{
    $key = $request['key'];
    $login = $request['login'];
    $new_password = $request['password'];

    $user = check_password_reset_key($key, $login);
    if (is_wp_error($user)) {
        wp_send_json_error();
        return $user;
    }

    $user_id = $user->ID;
    wp_set_password($new_password, $user_id);
    wp_send_json_success();

    exit;
}

function callback_register_user($request)
{
    $data = json_decode($request->get_body(), true);
    $name = sanitize_text_field($data['name']);
    $lastname = sanitize_text_field($data['lastname']);
    $username = create_username($name. ' ' . $lastname);
    $email = sanitize_email($data['email']);
    $password = sanitize_text_field($data['password']);
    $is_subscriber = $data['newsletter'];
    $policy_agreed = $data['acceptRegulations'];

    if (email_exists($email)) {
        $response = array(
            'success' => false,
            'message' => 'Użytkownik został już zarejestrowany.'
        );
        wp_send_json($response);
    }

    $user_data = array(
        'user_login' => $username,
        'first_name' => $name,
        'last_name' => $lastname,
        'user_email' => $email,
        'user_status' => 2,
        'user_pass' => $password,
        'role' => 'customer',
    );

    $user_id = wp_insert_user($user_data);

    if (is_wp_error($user_id)) {
	    wp_delete_user($user_id);
        $response = array(
            'success' => false,
            'message' => 'Błąd podczas rejestracji, spróbuj ponownie później.'
        );
	    
	    wp_send_json($response);
    }

    $uuid_token = wp_generate_uuid4();
    update_user_meta($user_id, 'policy_agreed', $policy_agreed);
    update_user_meta($user_id, 'is_subscriber', $is_subscriber);
    update_user_meta($user_id, 'verification_token', $uuid_token);
    update_user_meta($user_id, 'verify_status', false);

	$url = CMS_SITE . '/ex/verify?token=' . $uuid_token;

	$subject = 'Zweryfikuj swój adres e-mail';
    $message = "Dziękujemy za zarejestrowanie się u nas! Aby zweryfikować swój adres e-mail, prosimy kliknąć na ten link: <a href='" . $url . "'>kliknij tutaj</a>.";
    wp_mail($email, $subject, $message);

    $response = array(
        'success' => true,
        'message' => 'Użytkownik został zarejestrowany pomyślnie.'
    );

    wp_send_json($response);
}

function callback_update_user($request)
{
    $user = wp_get_current_user();
    $data = json_decode($request->get_body(), true);
    $first_name = sanitize_text_field($data['firstName']);
    $lastname = sanitize_text_field($data['lastName']);
    $email = sanitize_email($data['email']);

    $user_id = email_exists($email);
    if ($user_id && $user_id != $user->ID) {
        $response = array(
            'success' => false,
            'message' => 'Email został już użyty.'
        );
        wp_send_json($response);
    }

    $user_data = array(
        'ID' => $user->ID,
        'first_name' => $first_name,
        'last_name' => $lastname,
        'user_email' => $email,
    );
    if($first_name != '') {
        $user_data['first_name'] = $first_name;
    }
    if($lastname != '') {
        $user_data['last_name'] = $lastname;
    }

    if($email != '') {
        $user_data['user_email'] = $email;
    }

    $result = wp_update_user($user_data);

    if (is_wp_error($result)) {
        $response = array(
            'success' => false,
            'message' => 'Błąd przy aktualizacji danych użytkownika'
        );
        wp_send_json($response);
    } else {
        $response = array(
            'success' => true,
            'message' => 'Dane użytkownika zaktualizowane',
        );
    }
    wp_send_json($response);
}

function callback_update_user_billing_address($request)
{
    $user = wp_get_current_user();
    $data = json_decode($request->get_body(), true);
    $company = sanitize_text_field($data['company']);
    $firstName = sanitize_text_field($data['firstName']);
    $lastName = sanitize_text_field($data['lastName']);
    $tin = sanitize_text_field($data['tin']);
    $firstAddressLine = sanitize_text_field($data['firstAddressLine']);
    $zipCode = sanitize_text_field($data['zipCode']);
    $city = sanitize_text_field($data['city']);

    if($firstName != '') {
        update_user_meta($user->ID, 'billing_first_name',$firstName);
    }
    if($lastName != '') {
        update_user_meta($user->ID, 'billing_last_name',$lastName);
    }
    if($company != '') {
        update_user_meta($user->ID, 'billing_company',$company);
    }
    if($firstAddressLine != '') {
        update_user_meta($user->ID, 'billing_address_1',$firstAddressLine);
    }
    if($zipCode != '') {
        update_user_meta($user->ID, 'billing_postcode',$zipCode);
    }
    if($city != '') {
        update_user_meta($user->ID, 'billing_city',$city);
    }
    if($tin != '') {
        update_user_meta($user->ID, 'billing_tin',$tin);
    }

    wp_send_json_success();
}

function callback_update_user_password_reset($request)
{
    $user = wp_get_current_user();
    $data = json_decode($request->get_body(), true);
    $password = sanitize_text_field($data['password']);
    $user_data = array(
        'ID' => $user->ID,
        'user_pass' => $password,
    );
    $result = wp_update_user($user_data);

    if (is_wp_error($result)) {
        $response = array(
            'success' => false,
            'message' => 'Błąd przy aktualizacji danych użytkownika'
        );
        wp_send_json($response);
    } else {
        $response = array(
            'success' => true,
            'message' => 'Dane użytkownika zaktualizowane',
        );
    }
    wp_send_json($response);
}

function callback_verify_user_account($request)
{
    $token = sanitize_text_field($request->get_param('token'));
    $user_query = new WP_User_Query(array(
        'meta_key' => 'verification_token',
        'meta_value' => $token,
    ));

    if (!$user_query->get_results()) {
        $link = FRONT_DOMAIN . '/weryfikacja-konta?token=false';
        wp_redirect($link);
        return;
    }

    $link = FRONT_DOMAIN . '/weryfikacja-konta?token=' . $token;

    wp_redirect($link);

    exit;
}

function callback_get_user_check_code($request)
{
	$user = wp_get_current_user();
	$data = json_decode($request->get_body(), true);
	$code = sanitize_text_field($data['code']);
	$found_code = false;
	
	$args = [
		'limit' => -1,
	];
	
	$orders = wc_get_orders($args);
	
	foreach ($orders as $orders_item) {
		$subscription_data = $orders_item->get_meta('order_subscription_data');

		if ($subscription_data) {
			foreach ($subscription_data as $sub_data) {
				if (isset($sub_data['code']) && $sub_data['code'] === $code) {
					$found_code = $sub_data;
					break;
				}
			}
			$user_subscription = get_user_meta($user->ID, 'user_subscription_data');
		}
	}
	
	if($found_code) {
		wp_send_json_success([
			'code' => $found_code,
			'user_subscription' => $user_subscription
		]);
	} else {
		wp_send_json_error([
			'code' => $subscription_data,
			'user_subscription' => $user_subscription,
			'message' => 'Podany kod nie istnieje.'
		]);
	}
	exit;
}

function callback_get_user_activate_subscription($request)
{
	$user = wp_get_current_user();
	$data = json_decode($request->get_body(), true);
	$code = $data['code'];
	$order_id = $data['orderId'];
	$subscription_time = $data['subscriptionTime'];
	$foundCode = false;
	
	//Get order/code meta data
	$order = wc_get_order($order_id);
	$order_meta_code = $order->get_meta('order_subscription_data', true);
	$order_status = $order->get_status();
	
	if($order_status === 'refunded') {
		error_log('Zamówienie jest zwrócone');
		wp_send_json_error('Zamówienie jest zwrócone', 400);
		exit;
	}
	
	foreach ($order_meta_code as $index=>$code_item) {
		if ($code_item['code'] === $code && !$code_item['activated']) {
			$index_to_update = $index;
			$foundCode = true;
			break;
		}
	}
	
	if(!$foundCode) {
		error_log('Błąd podczas aktywowania prenumeraty - nie znaleziono kodu');
		wp_send_json_error('Nie znaleziono kodu.', 400);
	}
	
	//Update order/code meta data
	if ($index_to_update !== -1) {
		date_default_timezone_set('Europe/Warsaw');
		$current_timestamp = time();
		$formatted_date = date('Y-m-d H:i:s', $current_timestamp);
		
		$order_meta_code[$index_to_update]['activated'] = 1;
		$order_meta_code[$index_to_update]['timestamp_activated'] = $formatted_date;
		
		$order->update_meta_data('order_subscription_data', $order_meta_code);
		$order->save();
		error_log('Pomyślnie aktywowano kod subskrypcji w zamówieniu');
	} else {
		wp_send_json_error('Nie znaleziono kodu o identyfikatorze ' . $code . '  lub został już aktywowany', 400);
	}
	
	//Update user subscription meta data
	$user_subscription_data = get_user_meta($user->ID, 'user_subscription_data', true);
	
	if (empty($user_subscription_data)) {
		$user_subscription_data = [
			'codes' => [],
			'subscription_activated' => '',
			'subscription_end_time' => '',
			'order_id' => []
		];
	}
	
	if (empty($user_subscription_data['subscription_end_time'])) {
		$future_date = strtotime('+' . $subscription_time . ' days');
	} else {
		$existing_date = strtotime($user_subscription_data['subscription_end_time']);
		$today = strtotime('today');
		
		if ($existing_date < $today) {
			// If the subscription end date has passed today's date
			$future_date = strtotime('+' . $subscription_time . ' days', $today);
		} else {
			// If the subscription end date is later than today's date
			$future_date = strtotime('+' . $subscription_time . ' days', $existing_date);
		}
	}
	
	$formatted_future_end_date = date('Y-m-d H:i:s', $future_date);
	
	date_default_timezone_set('Europe/Warsaw');
	$current_timestamp = time();
	$formatted_date = date('Y-m-d H:i:s', $current_timestamp);
	$user_subscription_data['codes'][] = $code;
	$user_subscription_data['subscription_activated'] = $formatted_date;
	$user_subscription_data['subscription_end_time'] = $formatted_future_end_date;
	$user_subscription_data['order_id'][] = $order_id;
	
	$activate_subscription = update_user_meta($user->ID, 'user_subscription_data', $user_subscription_data);
	
	if ($activate_subscription) {
		error_log('Pomyślnie aktywowano kod subskrypcji użytkownika');
		wp_send_json_success([
			'data' => $user_subscription_data
		]);
	} else {
		error_log('Błąd w aktywacji kodu subskrypcji użytkownika');
		wp_send_json_success([
			'data' => $user_subscription_data
		]);
	}
	exit;
}

function callback_get_user_invoices($request)
{
	$user = wp_get_current_user();
	$invoices = [];
	$all_orders = [];
	
	$args = array(
		'customer_id' => $user->data->ID,
		'status'      => ['completed', 'refunded'],
		'limit'       => -1,
		'order'       => 'DESC',
	);
	$orders = wc_get_orders($args);
	
	foreach ($orders as $order) {
		$order_id = $order->get_id();
		$line_items = $order->get_items();
		$product = '';
		
		foreach ( $line_items as $item ) {
			$product_name = $item->get_name();
			$product = $product_name;
		}
		
		$order_data = $order->get_data();
		
		$all_orders[] = array(
			'id' => $order_id,
			'title' => $product,
			'data' => $order_data
		);
	}
	
	foreach ($all_orders as $order_id) {
		$invoices[] = [
			'title' => $order_id['title'],
			'url' => get_invoice_url($order_id['id']),
		];
	}
	
	wp_send_json_success([
		'invoices' => $invoices,
	]);
	exit;
}

function get_invoice_url(int $order_id, string $type = 'invoice')
{
	$invoice_id = get_post_meta($order_id, '_' . $type . '_generated', true);
	$invoice_id_corrections = get_post_meta($order_id, '_' . $type . '_corrections', true);
	if ($invoice_id_corrections) {
		$download_hash = get_post_meta($invoice_id_corrections, '_download_hash', true);
		return admin_url(sprintf('admin-ajax.php?action=fiw_get_document&id=%1$s&hash=%2$s&save_file=1', $invoice_id_corrections, $download_hash));
	}
	if ($invoice_id) {
		$download_hash = get_post_meta($invoice_id, '_download_hash', true);
		return admin_url(sprintf('admin-ajax.php?action=fiw_get_document&id=%1$s&hash=%2$s&save_file=1', $invoice_id, $download_hash));
	} else {
		return null;
	}
}

//function schedule_user_deletion($user_id)
//{
//    wp_schedule_single_event(time() + 30 * MINUTE_IN_SECONDS, 'delete_user_event', array($user_id));
//}
//
//add_action('user_register', 'schedule_user_deletion');

//function delete_user_event_callback($user_id)
//{
//    $user = get_user_by('id', $user_id);
//	$verify_status = get_user_meta($user_id, 'verify_status', true);
//
//    if (in_array('customer', $user->roles) && !$verify_status) {
//	    wp_delete_user($user_id, true);
//    }
//	exit;
//}
//
//add_action('delete_user_event', 'delete_user_event_callback');

function callback_valid_verify_user_account($request)
{
    $data = json_decode($request->get_body(), true);
    $token = sanitize_text_field($data['token']);
    $user_query = new WP_User_Query(array(
        'meta_key' => 'verification_token',
        'meta_value' => $token,
    ));

    $user = get_user_by('id', $user_query->get_results()[0]->ID);
    $user_verify_status = get_user_meta($user->ID, 'verify_status', true);
    $user_subscriber_status = get_user_meta($user->ID, 'is_subscriber', true);

    if ($user_verify_status) {
        wp_send_json_success([
            'message' => 'Konto już zostało potwierdzone.'
        ]);
        return;
    }

    if (!$user_query->get_results()) {
        wp_send_json_error([
            'message' => 'Link przestał być ważny. Zarejestruj się ponownie!'
        ]);
        return;
    }

    update_user_meta($user->ID, 'verify_status', true);
    wp_update_user(array(
        'ID' => $user->ID,
        'user_status' => 1,
    ));

    if ($user_subscriber_status) {
        $name = $user->display_name;
        $email = get_userdata($user->ID)->user_email;
        $request = new WP_REST_Request();
        $request->set_param('username', $name);
        $request->set_param('email', $email);
        $request->set_param('event', 'register');
        $result = ex_newsletter_via_gr($request);
	    if ($result === false) {
		    wp_send_json_success([
			    'subscription_failed' => true
		    ]);
	    }
    }

    wp_send_json_success();
    exit;
}

function create_username(string $username)
{
    if(username_exists($username))
    {
        preg_match('/\d+$/', $username, $matches);
        if (isset($matches[0])) {
            $plain_username = preg_replace('/' . preg_quote($matches[0], '/') . '$/', '', $username);
            $username = $plain_username . (intval($matches[0]) + 1);
        } else {
            $username = $username . 1;
        }
        if(username_exists($username)) {
            $username = create_username($username);
        }
    }
    return $username;
}
