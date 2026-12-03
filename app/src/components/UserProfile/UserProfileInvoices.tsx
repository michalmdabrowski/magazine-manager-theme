import { Box, CircularProgress, Grid, Typography, useTheme } from '@mui/material';
import DocumentIcon from '@/ui/icons/DocumentIcon';
import { useContext, useEffect, useState } from 'react';
import AuthContext from '@/store/auth-context';
import { fetchUserInvoices } from '@/web/user-api';
import PaginationSlide from '@/ui/PaginationSlide';
import DownloadIcon from '@/ui/icons/DownloadIcon';

type UserInvoiceTileProps = {
	invoice: any;
};
const UserInvoiceTile = ({ invoice }: UserInvoiceTileProps) => {
	const { palette } = useTheme();

	return (
		<Grid
			item
			container
			xs={12}
			alignItems={'center'}
			component={'a'}
			href={invoice.url}
			wrap={'nowrap'}
			onClick={() => {}}
			sx={{
				border: 'none',
				cursor: 'pointer',
				padding: '28px 0 28px 0',
				backgroundColor: 'transparent',
				textDecoration: 'none',
				color: 'black',
				':hover p': {
					color: 'white',
					opacity: 1,
				},
				':hover': {
					backgroundColor: palette.orange.main,
					color: 'white',
					'& svg > path': {
						fill: 'white',
						stroke: 'white',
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
					pt: '10px',
				}}
			>
				<DocumentIcon />
			</Grid>
			<Grid
				item
				container
				flexDirection={'row'}
				gap={1}
				justifyContent={'space-between'}
				alignItems={'center'}
				ml={6}
			>
				<Grid
					item
					sx={{ display: 'flex', flexDirection: 'column', gap: '5px' }}
				>
					<Typography
						sx={{
							fontWeight: 500,
							textAlign: 'start',
							textTransform: 'uppercase',
							color: palette.customColors.dark,
							opacity: 0.8,
						}}
					>
						Faktura
					</Typography>
					<Typography
						sx={{
							fontWeight: 500,
							textAlign: 'start',
						}}
					>
						{invoice.title}
					</Typography>
				</Grid>
				<Box sx={{ flex: '1 0 20%', textAlign: 'right' }}>
					<DownloadIcon />
				</Box>
			</Grid>
		</Grid>
	);
};

const UserProfileInvoices = () => {
	const MAX_ENTRIES_PER_PAGE = 10;
	const { palette } = useTheme();
	const { token } = useContext(AuthContext);
	const [invoices, setInvoices] = useState<any[]>([]);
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
		fetchUserInvoices(token)
			.then((response) => {
				if (response) {
					const invoices = response.data.data.invoices;
					const filteredInvoices = invoices.filter((it: { url: string }) => it.url);
					setInvoices([...invoices]);
					setTotalPage(Math.ceil(filteredInvoices.length / MAX_ENTRIES_PER_PAGE));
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
			{invoices.length === 0 && !loading ? (
				<Typography
					sx={{
						fontWeight: 500,
						marginLeft: '16px',
					}}
				>
					Brak informacji
				</Typography>
			) : (
				<Typography
					sx={{
						fontWeight: 600,
						textTransform: 'uppercase',
					}}
					mb={{ xs: 2, md: 4 }}
				>
					{!loading && 'Faktury'}
				</Typography>
			)}
			{invoices
				.map((o: any, index: number) => {
					return (
						o.url && (
							<UserInvoiceTile
								key={'invoice-' + index}
								invoice={o}
							/>
						)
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

export default UserProfileInvoices;
