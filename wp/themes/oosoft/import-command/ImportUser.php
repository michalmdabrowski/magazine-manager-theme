<?php

class ImportUser
{
    public string $subscriptionType;
    public string $firstName;
    public string $lastName;
    public string $company;
    public string $addressLine;
    public string $city;
    public string $zipCode;
    public string $country;
    public string $email;
    public string $phone;
    public string $subscription;

    public function __construct(array $data)
    {
        $this->subscriptionType = $data[4];
        $this->firstName = $data[5];
        $this->lastName = $data[6];
        $this->company = $data[7];
        $this->addressLine = $data[8];
        $this->city = $data[9];
        $this->zipCode = $data[10];
        $this->country = $data[11];
        $this->email = $data[12];
        $this->phone = $data[13];
        $this->subscription = $data[14];
    }

    public function get_full_name(): string
    {
        return $this->firstName . ' ' . $this->lastName;
    }

    public function print_details(): string
    {
        return $this->get_full_name() . ', ' . $this->email . ', ' . $this->company;
    }


}