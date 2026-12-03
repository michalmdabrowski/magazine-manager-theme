<?php
	
	function add_subscription_code_migration($order)
	{
		$orders = wc_get_orders([]);
		
		foreach ($order->get_items() as $item_data) {
			$product_id = $item_data->get_product_id();
			$categories = get_the_terms( $product_id, 'product_cat' );
			$category = [];
			$existing_codes = [];
			
			foreach ($categories as $term) {
				$category = $term->slug;
			}
			
			foreach ($orders as $orders_item) {
				$meta_value = $orders_item->get_meta('order_subscription_data');
				if ($meta_value) {
					foreach ($meta_value as $code_data) {
						$existing_codes[] = $code_data['code'];
					}
				}
			}
			
			if($category === 'subskrybcja') {
				$product = $item_data->get_product();
				$product_quantity = $item_data->get_quantity();
				$attribute_value = $product->get_attribute('prenumerata');
				
				if($attribute_value) {
					for ($i = 0; $i < $product_quantity; $i++) {
						do {
							$unique_id = wp_generate_uuid4();
						} while (in_array($unique_id, $existing_codes));
						
						date_default_timezone_set('Europe/Warsaw');
						$current_timestamp = time();
						$formatted_date = date('Y-m-d H:i:s', $current_timestamp);
						
						$unique_codes[] = [
							'code' => $unique_id,
							'activated' => 0,
							'order_id' => $order->get_id(),
							'subscription_time' => $attribute_value,
							'timestamp_creation' => $formatted_date,
							'timestamp_activated' => ''
						];
						
						$existing_codes[] = $unique_id;
					}
					
					$order->add_meta_data('order_subscription_data', $unique_codes);
					$order->save();
					return $unique_codes;
				}
			} else {
				return null;
			}
		}
	}
	
	function callback_get_user_activate_subscription_migration($user_id, $code, $order_id, $subscription_time)
	{
		//Get order/code meta data
		$order = wc_get_order($order_id);
		$order_meta_code = $order->get_meta('order_subscription_data', true);
		$order_status = $order->get_status();
		
		if($order_status === 'refunded') {
			WP_CLI::line('Order refunded');
			exit;
		}
		
		foreach ($order_meta_code as $index=>$code_item) {
			if ($code_item['code'] === $code && !$code_item['activated']) {
				$index_to_update = $index;
				break;
			} else {
				WP_CLI::line('Error during subscription activation');
				exit;
			}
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
			WP_CLI::line('Updated subscription code in order');
		} else {
			WP_CLI::line('Nie znaleziono kodu o identyfikatorze');
		}
		
		//Update user subscription meta data
		$user_subscription_data = get_user_meta($user_id, 'user_subscription_data', true);
		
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
		
		$activate_subscription = update_user_meta($user_id, 'user_subscription_data', $user_subscription_data);
		
		if ($activate_subscription) {
			WP_CLI::line('User subscription successfully activated');
			$order->update_status('completed');
		} else {
			WP_CLI::line('User subscription code activation error');
		}
	}
