import { Box, CircularProgress, Grid, Typography, useTheme } from '@mui/material';
import DocumentIcon from '@/ui/icons/DocumentIcon';
import { useContext, useEffect, useState } from 'react';
import AuthContext from '@/store/auth-context';
import { fetchUserOrders } from '@/web/user-api';
import PaginationSlide from '@/ui/PaginationSlide';

type UserOrderTileProps = {
	order: any;
};
const UserOrderTile = ({ order }: UserOrderTileProps) => {
	const { palette } = useTheme();

	const getDate = () => {
		if (order.date_completed) {
			return new Date(order.date_completed.date).toLocaleDateString();
		} else {
			return new Date(order.date_created.date).toLocaleDateString();
		}
	};

	const getStatus = () => {
		if (order.status === 'completed') {
			return 'Zrealizowano';
		} else {
			return 'W trakcie';
		}
	};

	return (
		<Grid
			item
			container
			xs={12}
			alignItems={'center'}
			component={'button'}
			wrap={'nowrap'}
			onClick={() => {}}
			sx={{
				border: 'none',
				cursor: 'pointer',
				padding: '28px 0 28px 0',
				backgroundColor: 'transparent',
				':hover': {
					backgroundColor: palette.orange.main,
					color: 'white',
					'& svg > path': {
						fill: 'white',
					},
				},
				':active': {
					backgroundColor: palette.orange.main,
					color: 'white',
					'& svg > path': {
						fill: 'white',
					},
				},
				'& svg > path': {
					fill: palette.primary.main,
				},
				'&:not(:last-of-type)': {
					borderBottom: '1px solid ' + palette.primary.main,
				},
			}}
		>
			<Grid
				item
				alignItems={'center'}
				sx={{
					pl: '12px',
				}}
			>
				<DocumentIcon />
			</Grid>
			<Grid
				item
				container
				flexDirection={'column'}
				alignItems={'start'}
				ml={6}
			>
				<Typography
					sx={{
						fontWeight: 400,
						color: palette.customColors.grey,
					}}
				>
					{getDate()}
				</Typography>
				<Typography
					sx={{
						fontWeight: 500,
						textAlign: 'start',
					}}
				>
					{order.items[0].name}
				</Typography>
			</Grid>
			<Grid
				item
				alignItems={'center'}
				ml={'auto'}
				mr={'28px'}
			>
				<Typography
					sx={{
						fontWeight: 400,
						fontSize: '16px',
						color: palette.customColors.grey,
						whiteSpace: 'nowrap',
					}}
				>
					{getStatus()}
				</Typography>
			</Grid>
		</Grid>
	);
};

const UserProfileOrders = () => {
	const MAX_ENTRIES_PER_PAGE = 10;
	const { palette } = useTheme();
	const { token } = useContext(AuthContext);
	const [orders, setOrders] = useState<any[]>([]);
	const [loading, setLoading] = useState(false);
	const [page, setPage] = useState(0);
	const [totalPage, setTotalPage] = useState(1);

	const startIndex = page * MAX_ENTRIES_PER_PAGE;
	const endIndex = page * MAX_ENTRIES_PER_PAGE + MAX_ENTRIES_PER_PAGE;
	const back = () => {
		if (page !== 0) {
			setPage(page - 1);
		}
	};

	const next = () => {
		if (page + 1 < totalPage) {
			setPage(page + 1);
		}
	};

	const changePage = (index: number) => {
		setPage(index);
	};

	useEffect(() => {
		setLoading(true);
		fetchUserOrders(token)
			.then((response) => {
				if (response) {
					const userOrders = response.data.data;
					setOrders(userOrders);
					setTotalPage(Math.ceil(userOrders.length / MAX_ENTRIES_PER_PAGE));
				}
			})
			.catch((error) => console.log(error))
			.finally(() => setLoading(false));
	}, []);

	return (
		<>
			{loading && (
				<Grid
					item
					container
					justifyContent={'center'}
				>
					<CircularProgress color={'warning'} />
				</Grid>
			)}
			{orders.length === 0 && !loading && (
				<Typography
					sx={{
						fontWeight: 500,
						marginLeft: '16px',
					}}
				>
					Brak informacji
				</Typography>
			)}
			{orders
				.map((o: any, index: number) => {
					return (
						<UserOrderTile
							key={'order-' + index}
							order={o}
						/>
					);
				})
				.slice(startIndex, endIndex)}
			{totalPage > 1 ? (
				<Grid
					item
					container
					justifyContent={'end'}
					mt={3}
				>
					<PaginationSlide
						steps={Array(totalPage)}
						currentStepIndex={page}
						back={back}
						next={next}
						changePage={changePage}
						color={palette.primary.main}
					/>
				</Grid>
			) : (
				<Box mb={6} />
			)}
		</>
	);
};

export default UserProfileOrders;
