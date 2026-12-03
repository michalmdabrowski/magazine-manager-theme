<?php
require_once __DIR__ . '/ImportUser.php';
require_once __DIR__ . '/accounts-manager.php';
require_once __DIR__ . '/create-order.php';

function import_users( $args, $assoc_args ) {
    $orders_flag = isset( $assoc_args['orders-only'] );
    $import_file_name = __DIR__ . '/' . 'import.csv';

    WP_CLI::line('Running import....');
    if ( $orders_flag ) {
        WP_CLI::success( 'Importing only users orders.' );
    }

    check_if_file_exists($import_file_name);
    if (($open = fopen($import_file_name, "r")) !== false) {
        $i = 0;
        while (($data = fgetcsv($open, 1000, "\t")) !== false) {
            // $i > 0 to skip header in csv file
            if($i > 0) {
                $user = new ImportUser($data);

                if($orders_flag) {
                    $result = get_user_with_email($user);
                } else {
                    $result = create_user_account($user);
                }
                WP_CLI::line(json_encode($result));

                if(!isset($result['user_id'])) {
                    continue;
                }

                // Create subscription
				if(!empty($user->subscription)) {
					WP_CLI::line('Creating order for user id');
					WP_CLI::line(json_encode($result['user_id']));
					$order = wc_create_order(array('customer_id' => $result['user_id']));
					$order->set_address(array(
						'first_name' => $user->firstName,
						'last_name'  => $user->lastName,
						'company'    => $user->company ? $user->company : '',
						'email'      => $user->email,
						'phone'      => $user->phone,
						'address_1'  => $user->addressLine,
						'address_2'  => '',
						'city'       => $user->city,
						'state'      => '',
						'postcode'   => $user->zipCode,
						'country'    => 'PL',
					));
					
					if(APP_NAME === 'Logistic Manager') {
						if($user->subscription === 'march') {
							create_migration_order($order, $result, 6618);
						} elseif ($user->subscription === 'july') {
							create_migration_order($order, $result, 6619);
						} elseif ($user->subscription === 'september') {
							create_migration_order($order, $result, 6620);
						} elseif ($user->subscription === 'november') {
							create_migration_order($order, $result, 6621);
						} else {
							WP_CLI::line('No subscription');
						}
					} else if(APP_NAME === 'Production Manager') {
						if($user->subscription === 'february') {
							create_migration_order($order, $result, 6757);
						} elseif ($user->subscription === 'april') {
							create_migration_order($order, $result, 6758);
						} elseif ($user->subscription === 'june') {
							create_migration_order($order, $result, 6759);
						} elseif ($user->subscription === 'august') {
							create_migration_order($order, $result, 6760);
						} elseif ($user->subscription === 'october') {
							create_migration_order($order, $result, 6764);
						} elseif ($user->subscription === 'december') {
							create_migration_order($order, $result, 6765);
						} else {
							WP_CLI::line('No subscription');
						}
					} else if(APP_NAME === 'Transport Manager') {
						if($user->subscription === 'february') {
							create_migration_order($order, $result, 8368);
						} elseif ($user->subscription === 'april') {
							create_migration_order($order, $result, 8369);
						} elseif ($user->subscription === 'june') {
							create_migration_order($order, $result, 8370);
						} elseif ($user->subscription === 'august') {
							create_migration_order($order, $result, 8372);
						} elseif ($user->subscription === 'october') {
							create_migration_order($order, $result, 8373);
						} elseif ($user->subscription === 'december') {
							create_migration_order($order, $result, 8375);
						} else {
							WP_CLI::line('No subscription');
						}
					} else {
						WP_CLI::line('No subscription');
					}
				} else {
					WP_CLI::line('No subscription');
				}
            }
            $i++;
        }

        fclose($open);
    }
}

WP_CLI::add_command( 'import-users', 'import_users' );

function check_if_file_exists(string $filename) {
    if (file_exists($filename)) {
        WP_CLI::line('Collecting file');
    } else {
        WP_CLI::error('Import file does not exists');
    }
}

function create_migration_order($order, $result, $idProduct)
{
	$product = wc_get_product($idProduct);
	$order->add_product($product, 1);
	$order->calculate_totals();
	$order->save();
	$order_id = $order->get_id();
	WP_CLI::line('Created order no.');
	WP_CLI::line(json_encode($order_id));
	$codes = add_subscription_code_migration($order);
	foreach ($codes as $code) {
		callback_get_user_activate_subscription_migration($result['user_id'], $code['code'], $code['order_id'], $code['subscription_time']);
	}
}

