import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import { Box, useTheme } from '@mui/material';

type Props = {
	open: boolean;
	onHandlerCloseDialog: () => void;
	onActivateSubscription: () => void;
	code?: any;
	userSubscription?: any;
	codeFromOrder?: any;
	onLoading: boolean;
};

export default function UserProfileDialogCode({
	open,
	code,
	onHandlerCloseDialog,
	onActivateSubscription,
	userSubscription,
	codeFromOrder,
	onLoading,
}: Props) {
	const { palette } = useTheme();

	const getSubscriptionEndDate = (date: string) => {
		const endDate = new Date(date);
		endDate.setFullYear(endDate.getFullYear() + 1);
		return endDate;
	};

	const messageHandler = () => {
		let mes = codeFromOrder.subscription_time ? codeFromOrder.subscription_time : '';
		if (
			userSubscription.length > 0 &&
			!codeFromOrder.activated &&
			getSubscriptionEndDate(userSubscription.timestampActivated) > new Date()
		) {
			return 'Czy na pewno chcesz przedłużyć prenumeratę o ' + mes + ' dni?';
		} else {
			return 'Aktywujesz prenumeratę o ' + mes + ' dni';
		}
	};

	return (
		<Dialog
			open={open}
			aria-labelledby='alert-dialog-title'
			aria-describedby='alert-dialog-description'
		>
			<DialogTitle id='alert-dialog-title'>Komunikat</DialogTitle>
			<DialogContent>
				<DialogContentText id='alert-dialog-description'>
					<Box component={'span'}>{messageHandler()}</Box>
				</DialogContentText>
			</DialogContent>
			<DialogActions>
				<Button onClick={onHandlerCloseDialog}>Nie</Button>
				<Button
					disabled={onLoading}
					onClick={onActivateSubscription}
					autoFocus
					sx={{ color: palette.secondary.main }}
				>
					Tak
				</Button>
			</DialogActions>
		</Dialog>
	);
}
