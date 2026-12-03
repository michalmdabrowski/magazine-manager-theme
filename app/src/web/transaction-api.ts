import axios from 'axios';
export const createTransaction = async (amount: any, sessionId: any, currency: any, description: any, emailClient: any, firstName: any, lastName: any, address: string | undefined, zipCode: string | undefined, city: string | undefined, onError: (error: string) => void) => {

  const data = {
    "sessionId": sessionId,
    "amount": amount,
    "currency": currency,
    "description": description,
    "emailClient": emailClient,
    "firstName": firstName,
    "lastName": lastName,
    "address": address,
    "zipCode": zipCode,
    "city": city,
  };

  const config = {
    headers: {
      'Content-type': 'application/json',
    },
  };

  const url = process.env.NEXT_PUBLIC_API_URL + '/ex/register/transaction'

  try {
    const response = await axios.post(url, data, config);
    return response
  } catch (error) {
    onError &&
    onError(
        'Nastąpił błąd przy rejestrowaniu transakcji! Spróbuj ponownie później.'
    );
    console.error(error);
  }
};
