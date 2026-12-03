import React, { useContext, useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/router';
import { Box, CircularProgress, Grid, IconButton, InputLabel, TextField, Typography, useTheme } from '@mui/material';
import Head from 'next/head';
import { createOrder, getCoupon, getOrder, updatedOrder } from '@/web/store-api';
import theme from '@/styles/theme';
import SnackbarContext from '@/store/snackbar-context';
import MainButton from '@/ui/MainButton';
import Dots from '@/ui/Dots';
import StoreContext from '@/store/store-context';
import { createTransaction } from '@/web/transaction-api';
import ClearIcon from '@mui/icons-material/Clear';
import PaymentsForm from '@/components/Store/PaymentsForm';
import AuthContext from '@/store/auth-context';
import { sendBillingAddress } from '@/web/user-api';
import { v4 as uuidv4 } from 'uuid';
import { getMsgWoocommerce } from '@/utils/msg-tools';
import RemoveIcon from '@mui/icons-material/Remove';
import AddIcon from '@mui/icons-material/Add';
import CustomHead from '@/layout/CustomHead';

const CREATE_NEW_ORDER_ERROR = 'Coś poszło nie tak! Spróbuj ponownie później złożyć zamówienie.';
const USER_NOT_LOGGED_ERROR = 'Aby złożyć zamówienie na ten produkt, musisz być zalogowany.';
const GET_TICKET_ORDER_CONFIRM_ERROR = 'Zamówienie zostało już zrealizowane.';
const SERVER_ERROR = 'Coś poszło nie tak! Skontaktuj się z obsługą sklepu.';
const COUPON_ERROR = 'Kupon jest już nieaktywny lub nie istnieje.';
const COUPON_SUCCESS = 'Pomyślnie dodano kupon.';
const COUPON_SUCCESS_REMOVE = 'Pomyślnie usunięto kupon.';
const COUPON_FIELD_ERROR = 'Wypełnij pole kuponu.';

type PaymentsData = {
	billingFirstName: { value: string };
	billingLastName: { value: string };
	city: { value: string };
	company: { value: string };
	firstAddressLine: { value: string };
	tin: { value: string };
	zipCode: { value: string };
	message: { value: string };
};

type CouponType = {
	id?: number | null;
	code?: string | null;
};

export default function Order() {
	const appUrl = process.env.NEXT_PUBLIC_APP_DOMAIN ? process.env.NEXT_PUBLIC_APP_DOMAIN : '';
	const canonical = appUrl + '/zamowienie';
	const metaTags = {
		title: 'Zamówienie',
		description: 'Zamówienie',
		image: '',
		slug: '/zamowienie',
	};

	const router = useRouter();
	const { palette } = useTheme();
	const { setMsg } = useContext(SnackbarContext);
	const { email, token, id, isLoggedIn, billingAddress, setBillingAddress } = useContext(AuthContext);
	const { product, setProduct, clearProduct } = useContext(StoreContext);
	const [checkValidateForm, setCheckValidateForm] = useState(false);
	const [costData, setCostData] = useState<any>({
		oldPrice: '',
		price: '',
		totalPrice: '',
		totalTax: '',
		discount: '',
	});
	const [paymentsData, setPaymentsData] = useState({
		billingFirstName: { value: billingAddress.firstName ?? '' },
		billingLastName: { value: billingAddress.lastName ?? '' },
		city: { value: billingAddress.city ?? '' },
		company: { value: billingAddress.company ?? '' },
		firstAddressLine: { value: billingAddress.firstAddressLine ?? '' },
		tin: { value: billingAddress.tin ?? '' },
		zipCode: { value: billingAddress.zipCode ?? '' },
		message: { value: '' },
	});
	const [discount, setDiscount] = useState('');
	const [validForm, setValidForm] = useState(false);
	const [processingOrder, setProcessingOrder] = useState(false);
	const [emailFromOrder, setEmailFromOrder] = useState(null);
	const [sessionIdFromOrder, setSessionIdFromOrder] = useState<string | null>(null);
	const [couponsIdFromOrder, setCouponsIdFromOrder] = useState<string | string[] | undefined | null>(null);
	const [loading, setLoading] = useState(false);
	const [coupon, setCoupon] = useState('');
	const [orderCoupon, setOrderCoupon] = useState<CouponType[]>([]);
	const [loadingCoupon, setLoadingCoupon] = useState(false);
	const [removingCoupon, setRemovingCoupon] = useState(false);
	const [runningCoupons, setRunningCoupons] = useState(false);
	const [ticketOrder, setTicketOrder] = useState(false);
	const [quantity, setQuantity] = useState(1);
	const isMounted = useRef(false);

	const handlePayment = async (amountData: number | null | undefined, sessionId: any) => {
		const amount = amountData;
		const currency = 'PLN';
		const description = process.env.NEXT_PUBLIC_APP_NAME ? process.env.NEXT_PUBLIC_APP_NAME : '';
		const emailClient = email ? email : emailFromOrder;
		const firstName = paymentsData.billingFirstName.value;
		const lastName = paymentsData.billingLastName.value;
		const address = paymentsData.firstAddressLine.value;
		const zipCode = paymentsData.zipCode.value;
		const city = paymentsData.city.value;

		const res = await createTransaction(
			amount,
			sessionId,
			currency,
			description,
			emailClient,
			firstName,
			lastName,
			address,
			zipCode,
			city,
			(error) => error,
		);
		return res;
	};

	const updatePaymentsData = async () => {
		await sendBillingAddress(
			token,
			{
				firstName: paymentsData.billingFirstName.value,
				lastName: paymentsData.billingLastName.value,
				company: paymentsData.company.value,
				tin: paymentsData.tin.value,
				firstAddressLine: paymentsData.firstAddressLine.value,
				zipCode: paymentsData.zipCode.value,
				city: paymentsData.city.value,
			},
			(error) => console.log(error),
		).then(() => {
			if (
				paymentsData.company.value &&
				paymentsData.tin.value &&
				paymentsData.firstAddressLine.value &&
				paymentsData.zipCode.value &&
				paymentsData.city.value &&
				paymentsData.billingFirstName.value &&
				paymentsData.billingLastName.value
			) {
				setBillingAddress({
					firstName: paymentsData.billingFirstName.value,
					lastName: paymentsData.billingLastName.value,
					company: paymentsData.company.value,
					tin: paymentsData.tin.value,
					firstAddressLine: paymentsData.firstAddressLine.value,
					zipCode: paymentsData.zipCode.value,
					city: paymentsData.city.value,
				});
			}
		});
	};

	const dataToOrder = (sessionId: any, status: string, coupons: any) => {
		const orderData = {
			status: status,
			payment_method: 'przelewy24',
			payment_method_title: 'Przelewy 24',
			set_paid: false,
			billing: {
				first_name: paymentsData.billingFirstName.value,
				last_name: paymentsData.billingLastName.value,
				address_1: paymentsData.firstAddressLine.value,
				address_2: '',
				city: paymentsData.city.value,
				company: paymentsData.company.value,
				postcode: paymentsData.zipCode.value,
				country: 'PL',
				email: email ? email : emailFromOrder,
				phone: '',
				billing_tin: paymentsData.tin.value,
			},
			shipping: {
				first_name: paymentsData.billingFirstName.value,
				last_name: paymentsData.billingLastName.value,
				address_1: paymentsData.firstAddressLine.value,
				address_2: '',
				city: paymentsData.city.value,
				postcode: paymentsData.zipCode.value,
				country: 'PL',
			},
			line_items: [
				{
					product_id: product?.productId,
					quantity,
				},
			],
			customer_id: id ? id : 0,
			coupon_lines: coupons.length > 0 && [...coupons],
			meta_data: [
				{
					key: 'tin',
					value: paymentsData.tin.value,
				},
				{
					key: 'sessionId',
					value: sessionId,
				},
				{
					key: '_billing_vat_number',
					value: paymentsData.tin.value,
				},
			],
			customer_note: !ticketOrder && paymentsData.message.value,
		};
		return orderData;
	};

	useEffect(() => {
		if (router.isReady) {
			const orderId = router.query?.orderId;
			if (orderId) {
				setLoading(true);
				getOrder(orderId)
					.then((res) => {
						if ((res && res.status === 'pending') || res.status === 'cancelled') {
							setTicketOrder(true);
							const productData = {
								id: res.line_items[0].product_id,
								name: res.line_items[0].name,
								price: res.line_items[0].price,
							};
							const tax = +res.tax_lines[0].rate_percent;
							const quantityFromOrder = res.line_items[0].quantity;
							const emailOrder = res.meta_data.filter((item: { key: string }) => item.key === 'email');
							const sessionIdOrder = res.meta_data.filter((item: { key: string }) => item.key === 'sessionId');
							const tinOrder = res.meta_data.filter((item: { key: string }) => item.key === '_billing_tin');
							const coupons = res.coupon_lines.map((item: any) => {
								return {
									code: item.code,
								};
							});

							if (!isLoggedIn()) {
								setPaymentsData({
									billingFirstName: { value: res.billing.first_name },
									billingLastName: { value: res.billing.last_name },
									city: { value: res.billing.city },
									company: { value: res.billing.company },
									firstAddressLine: { value: res.billing.address_1 },
									tin: { value: tinOrder[0].value },
									zipCode: { value: res.billing.postcode },
									message: { value: '' },
								});
							}
							if (isLoggedIn()) {
								setBillingAddress({
									firstName: billingAddress.firstName,
									lastName: billingAddress.lastName,
									company: res.billing.company,
									tin: billingAddress.tin,
									firstAddressLine: billingAddress.firstAddressLine,
									zipCode: billingAddress.zipCode,
									city: billingAddress.city,
								});
							}

							if (emailOrder) {
								setEmailFromOrder(emailOrder[0].value);
							}
							if (sessionIdOrder) {
								setSessionIdFromOrder(sessionIdOrder[0].value);
							}
							if (coupons) {
								setDiscount(res.discount_total);
								setOrderCoupon(coupons);
							}
							if (quantityFromOrder) {
								setQuantity(quantityFromOrder);
							}
							setCouponsIdFromOrder(res.id);
							setCostData({
								oldPrice: res.line_items[0].subtotal,
								price: res.line_items[0].total,
								totalPrice: res.total,
								totalTax: res.total_tax,
								discount: res.discount_total,
							});
							setProduct(productData, tax);
							setLoading(false);
						} else {
							setMsg({ msg: GET_TICKET_ORDER_CONFIRM_ERROR, severity: 'error' });
							setLoading(false);
							removeProduct();
						}
					})
					.catch((error) => {
						setMsg({ msg: GET_TICKET_ORDER_CONFIRM_ERROR, severity: 'error' });
						setLoading(false);
						removeProduct();
						console.log(error);
					});
			}
		}
	}, [router.isReady]);

	useEffect(() => {
		if (validForm && !loadingCoupon && !runningCoupons) {
			const sessionId = uuidv4();
			const amountData = getTotalPrice();
			const orderData = dataToOrder(sessionId, 'pending', orderCoupon);
			if (token && isLoggedIn() && amountData && !couponsIdFromOrder) {
				setProcessingOrder(true);
				// Updating payments data
				updatePaymentsData()
					.then(() => {
						// Create order
						createOrder(orderData)
							.then((res) => {
								if (res.id) {
									// Making payments
									handlerPayments(amountData, sessionId);
								} else {
									setProcessingOrder(false);
									setMsg({ msg: SERVER_ERROR, severity: 'error' });
								}
							})
							.catch((error) => {
								setProcessingOrder(false);
								setMsg({ msg: CREATE_NEW_ORDER_ERROR, severity: 'error' });
							});
					})
					.catch((error) => {
						console.log(error);
						setMsg({ msg: SERVER_ERROR, severity: 'error' });
					});
			} else if (token && isLoggedIn() && couponsIdFromOrder && amountData) {
				setProcessingOrder(true);
				// Updating payments data
				updatePaymentsData()
					.then((response) => {
						// Updating order
						updatedOrder('processing', couponsIdFromOrder, null, orderData)
							.then((res) => {
								if (res) {
									// Making payments
									handlerPayments(amountData, sessionIdFromOrder);
								} else {
									setProcessingOrder(false);
									setMsg({ msg: GET_TICKET_ORDER_CONFIRM_ERROR });
								}
							})
							.catch((error) => {
								console.log(error);
								setProcessingOrder(false);
								setMsg({ msg: SERVER_ERROR, severity: 'error' });
							});
					})
					.catch((error) => {
						setMsg({ msg: SERVER_ERROR, severity: 'error' });
					});
			} else if (!token && !isLoggedIn() && couponsIdFromOrder && amountData) {
				setProcessingOrder(true);
				// Updating order
				updatedOrder('processing', couponsIdFromOrder, null, orderData)
					.then((res) => {
						if (res) {
							// Making payments
							handlerPayments(amountData, sessionIdFromOrder);
						}
					})
					.catch((error) => {
						setProcessingOrder(false);
						setMsg({ msg: SERVER_ERROR, severity: 'error' });
						console.log(error);
					});
			} else {
				setProcessingOrder(false);
				setMsg({ msg: USER_NOT_LOGGED_ERROR });
			}
		}
		setValidForm(false);
	}, [validForm, paymentsData]);

	const handlerPayments = (amountData: any, sessionIdFromOrder: any) => {
		handlePayment(amountData, sessionIdFromOrder)
			.then((res: any) => {
				if (res.status === 200) {
					window.location.href = `${process.env.NEXT_PUBLIC_PAYMENT_URL}/trnRequest/${res.data}`;
					setProcessingOrder(false);
					setEmailFromOrder(null);
					setSessionIdFromOrder(null);
					removeProduct();
				} else {
					setProcessingOrder(false);
					setEmailFromOrder(null);
					setSessionIdFromOrder(null);
					setMsg({ msg: SERVER_ERROR, severity: 'error' });
				}
			})
			.catch((error) => {
				setMsg({ msg: SERVER_ERROR, severity: 'error' });
				console.log(error);
			});
	};

	const makeOrder = () => {
		runCheckForm();
	};

	const crateDraftOrder = () => {
		const sessionId = uuidv4();
		const orderData = dataToOrder(sessionId, 'cancelled', orderCoupon);
		setSessionIdFromOrder(sessionId);
		createOrder(orderData)
			.then((res) => {
				if (res.id) {
					setCouponsIdFromOrder(res.id);
					if (coupon) {
						updateOrderCoupon(res.id, [{ code: coupon }]);
					}
					if (!coupon) {
						setCostData({
							oldPrice: res.line_items[0].subtotal,
							price: res.line_items[0].total,
							totalPrice: res.total,
							totalTax: res.total_tax,
							discount: res.discount_total,
						});
					}
					setProcessingOrder(false);
					setDiscount(res.discount_total);
					setCoupon('');
				} else {
					setProcessingOrder(false);
					setLoadingCoupon(false);
					setCoupon('');
					setMsg({ msg: SERVER_ERROR, severity: 'error' });
				}
			})
			.catch((error) => {
				setProcessingOrder(false);
				setLoadingCoupon(false);
				setCoupon('');
				setMsg({ msg: CREATE_NEW_ORDER_ERROR, severity: 'error' });
				console.log(error);
			});
	};

	const updateOrderCoupon = (orderId?: any, coupons?: any) => {
		updatedOrder('cancelled', orderId ? orderId : couponsIdFromOrder, coupons ? coupons : orderCoupon)
			.then((res) => {
				if (res.id) {
					setDiscount(res.discount_total);
					setProcessingOrder(false);
					setLoadingCoupon(false);
					setCostData({
						oldPrice: res.line_items[0].subtotal,
						price: res.line_items[0].total,
						totalPrice: res.total,
						totalTax: res.total_tax,
						discount: res.discount_total,
					});
					setMsg({ msg: COUPON_SUCCESS, severity: 'success' });
					coupon && setOrderCoupon((prevState) => [...prevState, { code: coupon }]);
					setCoupon('');
					!removingCoupon
						? setMsg({ msg: COUPON_SUCCESS, severity: 'success' })
						: setMsg({ msg: COUPON_SUCCESS_REMOVE, severity: 'success' });
					setRemovingCoupon(false);
				} else {
					// @ts-ignore
					setMsg({ msg: getMsgWoocommerce(res.data.message), severity: 'error' });
					setCoupon('');
					setRemovingCoupon(false);
					setLoadingCoupon(false);
				}
			})
			.catch((error) => {
				console.log(error);
				// @ts-ignore
				setMsg({ msg: getMsgWoocommerce(error.data.message), severity: 'error' });
				setCoupon('');
				setRemovingCoupon(false);
				setLoadingCoupon(false);
			});
	};

	const handleCheckFormResult = (result: boolean, paymentsData: PaymentsData) => {
		if (result) {
			setPaymentsData(paymentsData);
		}
		setValidForm(result);
		setProcessingOrder(result);
		setCheckValidateForm(false);
	};

	const runCheckForm = () => {
		setCheckValidateForm(true);
	};

	const removeProduct = () => {
		clearProduct();
		setOrderCoupon([]);
		setCoupon('');
		setDiscount('');
		setCostData({
			oldPrice: '',
			price: '',
			totalPrice: '',
			totalTax: '',
			discount: '',
		});
	};

	const onChangeCoupon = (event: any) => {
		const value = event.target.value.trim();
		setCoupon(value);
	};

	const removeCoupon = (index: number) => {
		const updatedCoupons = [...orderCoupon];
		updatedCoupons.splice(index, 1);
		setOrderCoupon(updatedCoupons);
		setRemovingCoupon(true);
	};

	useEffect(() => {
		if (couponsIdFromOrder && removingCoupon) {
			setLoadingCoupon(true);
			updateOrderCoupon();
		}
	}, [removingCoupon, orderCoupon]);

	const checkCoupon = () => {
		setRunningCoupons(true);
		if (!loadingCoupon) {
			if (coupon.length > 0) {
				setLoadingCoupon(true);
				if (!couponsIdFromOrder) {
					crateDraftOrder();
					setRunningCoupons(false);
				} else {
					let coupons = [...orderCoupon];
					if (coupon) {
						coupons.push({ code: coupon });
					}
					updateOrderCoupon(null, coupons);
					setRunningCoupons(false);
				}
			} else {
				setMsg({ msg: COUPON_FIELD_ERROR, severity: 'warning' });
				setRunningCoupons(false);
			}
		}
	};

	useEffect(() => {
		if (router.isReady) {
			if (!router.query?.orderId && !ticketOrder && isMounted.current) {
				setProcessingOrder(true);
				crateDraftOrder();
			} else {
				isMounted.current = true;
			}
		}
	}, [quantity]);

	const getPrice = () => {
		if (costData.price !== '') {
			return costData.price + ' zł';
		} else if (costData.price === '' && product?.price) {
			return (product?.price * quantity).toFixed(2) + ' zł';
		} else {
			return '';
		}
	};

	const getOldPrice = () => {
		if (costData.oldPrice !== '') {
			return costData.oldPrice + ' zł';
		} else if (costData.oldPrice === '' && product?.price) {
			return product?.price + ' zł';
		} else {
			return '';
		}
	};

	const getTotalPriceView = () => {
		if (costData.totalPrice !== '') {
			return costData.totalPrice;
		} else if (costData.totalPrice === '' && product?.price) {
			// @ts-ignore
			let cost = (product?.price + product?.price * (+product?.tax / 100)) * quantity;
			return cost.toFixed(2);
		} else {
			return '';
		}
	};

	const getTotalPrice = () => {
		if (costData.totalPrice !== '') {
			return costData.totalPrice;
		} else if (costData.totalPrice === '' && product?.price) {
			// @ts-ignore
			let cost = (product?.price + product?.price * (+product?.tax / 100)) * quantity;
			return cost.toFixed(2);
		} else {
			return '';
		}
	};

	const getTax = () => {
		if (costData.totalTax !== '') {
			return costData.totalTax + ' zł';
		} else if (costData.totalTax === '' && product?.price && product?.tax) {
			return (product?.price * (+product?.tax / 100) * quantity).toFixed(2) + ' zł';
		} else {
			return '';
		}
	};

	return (
		<>
			<CustomHead
				pageTitle={'Zamówienie'}
				canonical={canonical}
				description={'Zamówienie'}
				metaTags={metaTags}
			/>
			<main>
				<Grid
					container
					justifyContent={'center'}
				>
					<Grid
						container
						item
						xs={12}
						lg={10}
						flexWrap={'nowrap'}
						flexDirection={'column'}
						gap={'40px'}
						sx={{ p: '80px 0', height: 'auto', [theme.breakpoints.down('lg')]: { p: '80px 26px' } }}
					>
						<Grid
							container
							item
							xs={12}
						>
							<Typography variant={'h1'}>Zamówienie</Typography>
						</Grid>
						<Grid
							container
							item
							xs={12}
							mt={6}
							gap={'40px'}
							flexWrap={'nowrap'}
							justifyContent={'space-between'}
							flexDirection={{ xs: 'column', md: 'row' }}
						>
							{!loading ? (
								<Grid
									container
									item
									xs={12}
									md={8}
									flexDirection={'column'}
								>
									<Grid
										container
										item
										justifyContent={'space-evenly'}
										alignItems={'center'}
										mb={1}
									>
										<Typography
											variant={'h5'}
											sx={{ flex: '1 0 60%', textAlign: 'center' }}
										>
											Produkt
										</Typography>
										<Typography
											variant={'h5'}
											px={2}
											pr={{ sm: 8, xl: 10 }}
											sx={{ display: { xs: 'none', sm: 'block' } }}
										>
											Ilość
										</Typography>
										<Typography
											variant={'h5'}
											pr={6}
										>
											Cena
										</Typography>
									</Grid>
									<Box sx={{ height: '.5px', width: '100%', backgroundColor: palette.primary.main }}></Box>
									<Grid
										container
										item
										alignItems={'center'}
										flexWrap={'nowrap'}
									>
										<ClearIcon
											onClick={removeProduct}
											sx={{
												p: 0.5,
												mx: { xs: 0.5, sm: 2 },
												color: palette.secondary.main,
												'&:hover': { cursor: 'pointer' },
											}}
										/>
										<Box sx={{ py: '25px', display: 'flex', alignItems: 'center', flex: '1 1 90%' }}>
											<Typography sx={{ flex: '1 0 59%' }}>{product?.productName ?? 'Nie wybrano produktu'}</Typography>
											<Typography
												px={2}
												pr={{ sm: 10, md: 8, xl: 10 }}
												sx={{ display: { xs: 'none', sm: 'block' } }}
											>
												{product?.price && product?.productId && product?.tax && quantity}
											</Typography>
											<Typography
												pl={{ xs: 1, sm: 0 }}
												pr={4}
											>
												{getPrice()}
											</Typography>
										</Box>
									</Grid>
									<Box sx={{ height: '.5px', width: '100%', backgroundColor: palette.primary.main }}></Box>
									{product?.price && product?.productId && product?.tax && (
										<Grid
											container
											item
											alignItems={'center'}
											gap={4}
											my={4}
										>
											{!ticketOrder && (
												<Box
													sx={{ flex: '1 0 20%', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '10px' }}
													pr={2}
												>
													<Typography
														variant={'h5'}
														pr={6}
														pl={4.5}
														sx={{ flex: '1 0 100%' }}
													>
														Ilość
													</Typography>
													<IconButton
														onClick={() =>
															setQuantity((prevState) =>
																!processingOrder ? (prevState === 1 ? 1 : prevState - 1) : prevState,
															)
														}
													>
														<RemoveIcon />
													</IconButton>
													<Typography>{quantity}</Typography>
													<IconButton
														onClick={() => setQuantity((prevState) => (!processingOrder ? prevState + 1 : prevState))}
													>
														<AddIcon />
													</IconButton>
												</Box>
											)}
										</Grid>
									)}
									{product?.price && product?.productId && product?.tax && (
										<Grid
											container
											item
											alignItems={'center'}
											gap={4}
											mb={2}
										>
											<TextField
												id={'coupon'}
												label='Kupon'
												size='small'
												value={coupon}
												onChange={onChangeCoupon}
											/>
											{loadingCoupon ? (
												<Box
													color='secondary'
													ml={11.5}
													sx={{ display: 'flex', justifyContent: 'center' }}
												>
													<CircularProgress />
												</Box>
											) : (
												<MainButton
													title='Wykorzystaj kupon'
													color={palette.primary.main}
													borderColor={palette.primary.main}
													backgroundColor={palette.primary.light}
													bgColorHover={palette.primary.light}
													onClick={checkCoupon}
												/>
											)}
										</Grid>
									)}
									{product?.price && product?.productId && product?.tax && orderCoupon[0]?.code && (
										<Grid
											container
											item
											flexWrap={'wrap'}
											alignItems={'flex-start'}
											gap={4}
										>
											{orderCoupon.map((item: any, index: number) => {
												return (
													<Box
														key={item.id}
														py={1}
														px={2}
														sx={{
															display: 'flex',
															alignItems: 'center',
															gap: '10px',
															borderRadius: '40px',
															backgroundColor: theme.palette.secondary.main,
														}}
													>
														<Typography>{item.code}</Typography>
														<ClearIcon
															sx={{ '&:hover': { cursor: 'pointer' }, marginTop: '2.5px' }}
															fontSize={'small'}
															onClick={() => removeCoupon(index)}
														/>
													</Box>
												);
											})}
										</Grid>
									)}
									{product?.price && product?.productId && product?.tax ? (
										<PaymentsForm
											data={paymentsData}
											onCheckFormResult={handleCheckFormResult}
											runCheck={checkValidateForm}
											ticketOrder={ticketOrder}
										/>
									) : (
										''
									)}
								</Grid>
							) : (
								<Grid
									container
									item
									xs={12}
									md={7}
									flexDirection={'row'}
									justifyContent={'center'}
								>
									<Dots />
								</Grid>
							)}
							<Grid
								container
								item
								xs={12}
								md={4}
							>
								<Grid
									container
									item
									flexDirection={'column'}
									alignSelf={'flex-start'}
									p={{ xs: '32px 16px', sm: 6, md: 3, lg: 6 }}
									sx={{ borderRadius: '8px', backgroundColor: palette.customColors.main }}
								>
									<Typography
										sx={{ textTransform: 'uppercase', fontSize: '20px', fontWeight: 600 }}
										pb={3}
										textAlign={'center'}
									>
										PODSUMOWANIE ZAMÓWIENIA
									</Typography>
									<Grid
										container
										item
										flexDirection={'column'}
									>
										{orderCoupon && discount && discount !== '0.00' && (
											<Grid
												container
												item
												gap={'20px'}
												justifyContent={'space-between'}
												alignItems={'center'}
												flexWrap={'nowrap'}
												pb={2}
											>
												<Typography
													sx={{ textTransform: 'uppercase', fontSize: '16px', fontWeight: 600 }}
													pl={2.5}
												>
													KWOTA PRZED RABATEM
												</Typography>
												<Typography
													sx={{ textDecoration: 'line-through', textWrap: 'nowrap' }}
													pr={2.5}
												>
													{product?.productId && getOldPrice()}
												</Typography>
											</Grid>
										)}
										{orderCoupon && discount && discount !== '0.00' && (
											<Grid
												container
												item
												gap={'20px'}
												justifyContent={'space-between'}
												alignItems={'center'}
												pb={2}
											>
												<Typography
													sx={{ textTransform: 'uppercase', fontSize: '16px', fontWeight: 600 }}
													pl={2.5}
												>
													RABAT
												</Typography>
												<Typography
													sx={{ color: palette.secondary.main }}
													pr={2.5}
												>
													{'- ' + discount + ' zł'}
												</Typography>
											</Grid>
										)}
										<Grid
											container
											item
											gap={'20px'}
											justifyContent={'space-between'}
											alignItems={'center'}
											pb={2}
										>
											<Typography
												sx={{ textTransform: 'uppercase', fontSize: '16px', fontWeight: 600 }}
												pl={2.5}
											>
												KWOTA
											</Typography>
											<Typography pr={2.5}>{product?.price && product?.tax && getPrice()}</Typography>
										</Grid>
										<Grid
											container
											item
											gap={'20px'}
											justifyContent={'space-between'}
											alignItems={'center'}
											pb={2}
										>
											{(product?.tax || costData.totalTax) && (
												<Typography
													sx={{ textTransform: 'uppercase', fontSize: '16px', fontWeight: 600 }}
													pl={2.5}
												>
													VAT - {product?.tax + '%'}
												</Typography>
											)}
											<Typography pr={2.5}>{product?.price && product?.tax && getTax()}</Typography>
										</Grid>
										<Box sx={{ height: '.5px', width: '100%', backgroundColor: palette.primary.main }}></Box>
										<Grid
											container
											item
											gap={'20px'}
											justifyContent={'space-between'}
											alignItems={'center'}
											py={2}
											mb={4}
										>
											<Typography
												sx={{ textTransform: 'uppercase', fontSize: '16px', fontWeight: 600 }}
												pl={2.5}
											>
												ŁĄCZNIE
											</Typography>
											<Typography pr={2.5}>{product?.price && product?.tax && getTotalPriceView() + ' zł'}</Typography>
										</Grid>
										{product?.price && product?.productId && product?.tax ? (
											<>
												{processingOrder ? (
													<Box
														color='secondary'
														sx={{ display: 'flex', justifyContent: 'center' }}
													>
														<CircularProgress />
													</Box>
												) : (
													<MainButton
														title='Zamów'
														color={palette.primary.light}
														borderColor={palette.primary.main}
														backgroundColor={palette.primary.main}
														bgColorHover={palette.orange.main}
														onClick={!loadingCoupon ? makeOrder : undefined}
													/>
												)}
											</>
										) : (
											''
										)}
									</Grid>
								</Grid>
							</Grid>
						</Grid>
					</Grid>
				</Grid>
			</main>
		</>
	);
}
