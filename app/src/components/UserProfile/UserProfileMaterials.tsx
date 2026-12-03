import { Box, CircularProgress, Grid, Typography, useTheme } from '@mui/material';
import UserMaterial from '@/model/UserMaterial';
import DownloadIcon from '@/ui/icons/DownloadIcon';
import ArrowRightUpIcon from '@/ui/icons/ArrowRightUpIcon';
import { useEffect, useState } from 'react';
import { getUserMaterials } from '@/web/content-api';
import PaginationSlide from '@/ui/PaginationSlide';

type UserMaterialButtonProps = {
	material: UserMaterial;
};
const UserMaterialButton = ({ material }: UserMaterialButtonProps) => {
	const { palette } = useTheme();
	const onClick = () => {
		window.open(material.url, '_blank');
	};

	return (
		<Grid
			item
			container
			xs={12}
			alignItems={'center'}
			component={'button'}
			onClick={onClick}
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
						stroke: 'white',
					},
				},
				':active': {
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
			<Typography
				sx={{
					fontWeight: 500,
					marginLeft: '16px',
				}}
			>
				{material.name}
			</Typography>
			<Grid
				item
				alignItems={'center'}
				ml={'auto'}
				mr={'28px'}
			>
				{material.type === 'file' ? <DownloadIcon /> : <ArrowRightUpIcon />}
			</Grid>
		</Grid>
	);
};

const UserProfileMaterials = () => {
	const MAX_ENTRIES_PER_PAGE = 10;
	const { palette } = useTheme();
	const [materials, setMaterials] = useState<UserMaterial[]>([]);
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
		getUserMaterials()
			.then((response) => {
				const data = response.data.map((d: any) => UserMaterial.fromApiResponse(d));
				setMaterials(data);
				setTotalPage(Math.ceil(data.length / MAX_ENTRIES_PER_PAGE));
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
			{materials.length === 0 && !loading && (
				<Typography
					sx={{
						fontWeight: 500,
						marginLeft: '16px',
					}}
				>
					Brak informacji
				</Typography>
			)}
			{materials
				.map((m: any, index: number) => {
					return (
						<UserMaterialButton
							key={'material-' + index}
							material={m}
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

export default UserProfileMaterials;
