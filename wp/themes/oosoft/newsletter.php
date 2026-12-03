<?php

function register_newsletter_rest_routes()
{
    register_rest_route('ex', '/newsletter', [
        'methods' => 'POST',
        'callback' => 'ex_newsletter_via_gr',
    ]);
}

add_action('rest_api_init', 'register_newsletter_rest_routes');


function ex_newsletter_via_gr($request)
{
    $event = $request->get_param('event');
    $default_campaign = DEFAULT_GR_CAMPAIGN;
    if($event === 'register') {
        $default_campaign = DEFAULT_REGISTER_GR_CAMPAIGN;
    }
    if ($event === 'newsletter') {
        $default_campaign = DEFAULT_NEWSLETTER_GR_CAMPAIGN;
    }

    $campaignId = $request->get_param('campaignId');
    $api = new \Getresponse\WordPress\Api(get_option('gr_integrations_api_key'));
    $customFieldValues = [];
    $company = $request->get_param('company');
    $phone = $request->get_param('phone');
    $position = $request->get_param('position');

    if(isset($company) && $company !== "") {
        $customFieldValues[] = ["customFieldId" => "NscDF", "value" => [$request->get_param('company')]];
    }
    if(isset($phone) && $phone !== "") {
        $customFieldValues[] = ["customFieldId" => "NscA7", "value" => ["+48" . $request->get_param('phone')]];
    }
    if(isset($position) && $position !== "") {
        $customFieldValues[] = ["customFieldId" => "pvRUOn", "value" => [$position]];
    }
    try {
        $api->add_contact([
            'name' => $request->get_param('name'),
            'email' => $request->get_param('email'),
            'campaign' => ['campaignId' => $campaignId ?? $default_campaign],
            'dayOfCycle' => 0,
            "customFieldValues" => $customFieldValues
        ]);
        error_log('New subscriber added to newsletter ' . $request->get_param('name') . ' / ' . $request->get_param('email'));
    } catch (Exception $e) {
        error_log('Error while adding subscriber to newsletter ' . $e->getMessage());
        return false;
    }
    wp_send_json_success();
    exit;
}