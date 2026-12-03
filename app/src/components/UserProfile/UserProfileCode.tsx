import { Box, CircularProgress, Grid, TextField, Typography, useTheme } from '@mui/material';
import { useContext, useState } from 'react';
import MainButton from '@/ui/MainButton';
import { activateUserSubscription, checkUserCode, sendPassword } from '@/web/user-api';
import AuthContext from '@/store/auth-context';
import SnackbarContext from '@/store/snackbar-context';
import UserProfileDialogCode from '@/components/UserProfile/UserProfileDialogCode';

const ACTIVATED_CODE = 'Kod został już aktywowany';

const UserProfileCode = () => {
	const { palette } = useTheme();
	const ctx = useContext(AuthContext);
	const [code, setCode] = useState({ value: '', error: '' });
	const [codeFromOrder, setCodeFromOrder] = useState<any>({});
	const [userSubscription, setUserSubscription] = useState(false);
	const { setMsg } = useContext(SnackbarContext);
	const [loading, setLoading] = useState(false);
	const [openDialog, setOpenDialog] = useState(false);

	const handlerCode = (event: any) => {
		const value = event.target.value.trim();
		setCode({ value: value, error: '' });
	};

	const checkValidateCode = () => {
		if (code.value.trim().length < 1) {
			setCode((prevState) => {
				return {
					...prevState,
					error: 'Wpisz poprawny numer kodu',
				};
			});
		} else {
			checkCode();
		}
	};

	const handlerCloseDialog = () => {
		setOpenDialog(false);
		setCodeFromOrder({});
		setUserSubscription(false);
		setCode({ value: '', error: '' });
	};

	const checkCode = () => {
		setLoading(true);
		if (code.value.length > 0) {
			checkUserCode(ctx.token, { code: code.value }, (error) => console.log(error))
				.then((res) => {
					if (res && res.status === 200 && res.data.success && res.data.data.code) {
						if (res.data.data.code.activated) {
							setMsg({
								msg: ACTIVATED_CODE + ' dnia ' + res.data.data.code.timestamp_activated.substring(0, 10),
								severity: 'info',
							});
						} else {
							setCodeFromOrder(res.data.data.code);
							setUserSubscription(res.data.data.user_subscription);
							setOpenDialog(true);
						}
					} else if (res && res.status === 200 && !res.data.success) {
						setMsg({ msg: res.data.data.message, severity: 'warning' });
					}
				})
				.catch((error) => {
					console.log(error);
				})
				.finally(() => {
					setLoading(false);
				});
		}
	};

	const activateSubscription = () => {
		setLoading(true);
		const data = {
			code: codeFromOrder?.code,
			orderId: codeFromOrder?.order_id,
			subscriptionTime: codeFromOrder?.subscription_time,
		};
		activateUserSubscription(ctx.token, data)
			.then((res) => {
				if (res?.status === 200 && res?.data.success) {
					handlerCloseDialog();
					ctx.setSubscriptionUpdate([res?.data.data.data]);
					setMsg({
						msg: 'Pomyślnie aktywowano prenumeratę do ' + res?.data.data.data.subscription_end_time.substring(0, 10),
						severity: 'success',
					});
				} else {
					setMsg({ msg: 'Coś poszło nie tak, spróbuj ponownie później', severity: 'error' });
				}
			})
			.catch((error) => {
				console.log(error);
			})
			.finally(() => {
				setLoading(false);
			});
	};

	return (
		<Grid
			container
			justifyContent={'flex-start'}
			mt={{ xs: 3, md: '12px' }}
			mb={3}
		>
			<Typography mb={'20px'}>Wprowadź identyfikator kodu</Typography>
			<Grid
				item
				xs={12}
				sx={{ display: 'flex', flexDirection: 'column', gap: '20px' }}
			>
				<TextField
					type='text'
					size='small'
					required={true}
					sx={{
						outline: code.error.length > 1 && code.value.length < 1 ? '1px solid' : 'none',
					}}
					fullWidth
					value={code.value}
					error={code.error.length > 1 && code.value.length < 1}
					helperText={code.error && code.value.length < 1 && code.error}
					onChange={handlerCode}
				/>
				<Box sx={{ alignSelf: 'flex-end' }}>
					{code.value.length !== 0 && !loading && (
						<MainButton
							title={'Wykorzystaj kupon'}
							color={palette.primary.main}
							borderColor={palette.primary.main}
							onClick={checkValidateCode}
						/>
					)}
					{loading && <CircularProgress sx={{ marginRight: '100px' }} />}
				</Box>
			</Grid>
			<UserProfileDialogCode
				open={openDialog}
				onHandlerCloseDialog={handlerCloseDialog}
				onActivateSubscription={activateSubscription}
				code={codeFromOrder}
				userSubscription={userSubscription}
				codeFromOrder={codeFromOrder}
				onLoading={loading}
			/>
		</Grid>
	);
};

export default UserProfileCode;
