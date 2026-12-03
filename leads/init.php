<?php

function add_download_button()
{
    global $post;
    if ($post->post_type === 'events') {
        $event_id = $post->ID;

        $admin_url = admin_url('admin.php');
        $action_url = add_query_arg(
            array(
                'action' => 'excelexport',
                'security' => wp_create_nonce('excelexport'),
                'post_id' => $event_id
            ),
            $admin_url
        );

        if (current_user_can('manage_options')) {
            echo '<div id="custom-action" style="text-align: center; margin-bottom: 12px; margin-top: 8px;">
                <a class="button" href="' . esc_url($action_url) . '">Pobierz listę</a>
              </div>';
        }

    }
}

add_action('post_submitbox_misc_actions', 'add_download_button');

function init_function()
{

    if (isset($_GET['action']) && $_GET['action'] === 'excelexport' && isset($_GET['security']) && wp_verify_nonce($_GET['security'], 'excelexport')) {
        if (current_user_can('manage_options') && isset($_GET['post_id'])) {
            $event_id = $_GET['post_id'];
            export_excel($event_id);
            wp_redirect(wp_get_referer());
            exit;
        }
    }
}

add_action('admin_init', 'init_function');

function export_excel($event_id)
{
    $data = get_orders_fields($event_id);
    $wp_filename = "zamówienia.csv";
    ob_end_clean();
    $wp_file = fopen($wp_filename, "w");
    $wp_array = array(
        "lp" => "Lp.",
        "id" => "ID_zamówienia",
        "product_name" => "Nazwa_produktu",
        "late_name" => "Nazwisko",
        "first_name" => "Imię",
        "status" => "Status",
        "total" => "Cena",
        "company" => "Firma",
        "email" => "E-mail",
        "phone" => "Numer_telefonu",
        "customer_note" => "Notatki_od_klienta",
    );
    fputcsv($wp_file, array_values($wp_array), ';', ' ');
    foreach ($data as $index => $order) {
        $item = $order['result'];
        $wp_array = array(
            "lp" => isset($item) ? $index + 1 : '-',
            "id" => isset($item['id']) ? $item['id'] : '-',
            "product_name" => isset($order['product_name']) ? $order['product_name'] : '-',
            "last_name" => isset($item['billing']) ? $item['billing']['last_name'] : '-',
            "first_name" => isset($item['billing']) ? $item['billing']['first_name'] : '-',
            "status" => isset($item['status']) ? $item['status'] : '-',
            "total" => isset($item['total']) ? $item['total'] : '-',
            "company" => isset($item['billing']['company']) ? $item['billing']['company'] : '-',
            "email" => isset($item['billing']) ? $item['billing']['email'] : '-',
            "phone" => isset($item['billing']) ? $item['billing']['phone'] : '-',
            "customer_note" => isset($item['customer_note']) ? $item['customer_note'] : '-',
        );
        fputcsv($wp_file, array_values($wp_array), ';', "\"", '\\');

        if(isset($order['extra_tickets']) && $order['extra_tickets'] !== "" )
        {
            foreach($order['extra_tickets'] as $subindex => $subitem)
            {
                $wp_array = array(
                    "lp" => isset($item) ? ($index + 1) . '-' . ($subindex + 1) : '-',
                    "id" => isset($item['id']) ? $item['id'] : '-',
                    "product_name" => isset($order['product_name']) ? $order['product_name'] : '-',
                    "last_name" => isset($subitem['lastName']) ? $subitem['lastName'] : '-',
                    "first_name" => isset($subitem['firstName']) ? $subitem['firstName'] : '-',
                    "status" => isset($item['status']) ? $item['status'] : '-',
                    "total" => isset($item['total']) ? $item['total'] : '-',
                    "company" => isset($item['billing']['company']) ? $item['billing']['company'] : '-',
                    "email" => isset($subitem['email']) ? $subitem['email'] : '-',
                    "phone" => isset($subitem['phone']) ? $subitem['phone'] : '-',
                    "customer_note" => isset($subitem['position']) ? 'Stanowisko: ' . $subitem['position'] : '-',
                );
                 fputcsv($wp_file, array_values($wp_array), ';', "\"", '\\');
            }
        }
    }
    fclose($wp_file);
    header('Content-Encoding: UTF-8');
    header('Content-type: text/csv; charset=UTF-8');
    header("Content-Disposition: attachment; filename=" . $wp_filename);
    echo "\xEF\xBB\xBF";
    readfile($wp_filename);
    exit;
}

function get_orders_fields($event_id)
{
    $all_orders = [];

    $customer_orders = wc_get_orders(array(
        'meta_key' => 'eventId',
        'meta_value' => $event_id,
        'limit' => -1
    ));

    if ($customer_orders) {
        foreach ($customer_orders as $order) {
            $items = $order->get_items();
            foreach ($items as $item) {
                $product_name = $item->get_name();
            }
            $result = $order->get_data();
            $order_data = array(
                "product_name" => $product_name,
                "result" => $result,
                'extra_tickets' => $order->get_meta('extraTickets'),
            );
            $all_orders[] = $order_data;
        }
    }


    return $all_orders;
}

function extra_tickets_to_string($tickets)
{
    $result = '';
    foreach($tickets as $item) {
        $result .= $item['firstName'] . ' '
            . $item['lastName'] . ', tel/email: '
            . $item['phone'] . '/' . $item['email']
            . ', stanowisko: ' . $item['position'] . ' | ';
    }
    return $result;
}