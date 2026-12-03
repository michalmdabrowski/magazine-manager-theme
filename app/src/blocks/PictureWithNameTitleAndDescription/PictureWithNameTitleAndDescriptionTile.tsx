import { Box, Link, Typography, useTheme } from '@mui/material';
import { Arrow } from '@/ui/icons/Arrow';

type Props = {
	tile: any;
	index: number;
	active: boolean;
	currentTile: number;
	description: string;
	handleClick: any;
};

const PictureWithNameTitleAndDescriptionTile = ({
	tile,
	index,
	active,
	currentTile,
	description,
	handleClick,
}: Props) => {
	const { breakpoints, palette, typography } = useTheme();

	return (
		<Box
			key={index}
			display={active ? (currentTile === index ? 'flex' : 'none') : 'flex'}
			gap={'24px'}
			flexDirection={active ? 'row' : 'column'}
			sx={{
				width: '100%',
				height: '100%',
				[breakpoints.down('sm')]: {
					flexDirection: 'column',
					alignItems: 'center',
					flexWrap: 'nowrap',
					gap: '16px',
				},
			}}
		>
			<Box
				display={'flex'}
				flexDirection={'column'}
				gap={'24px'}
				sx={{
					height: '100%',
					width: { xs: '100%', sm: active ? '30%' : '100%' },
					minWidth: { xs: '100%', sm: active ? '30%' : '100%' },
				}}
			>
				<Box
					display={'flex'}
					flexDirection={'column'}
					gap={'16px'}
				>
					{tile.image && (
						<Box
							component={'img'}
							src={tile.image.url}
							alt={tile.image.alt}
							sx={{
								alignSelf: 'center',
								p: '12.5%',
								width: '100%',
								aspectRatio: '1/1',
								objectFit: 'cover',
								border: `1px solid ${palette.secondary.main}`,
							}}
						/>
					)}
					<Box
						display={'flex'}
						flexDirection={'column'}
						alignItems={'center'}
						gap={'8px'}
					>
						<Typography
							fontWeight={'500'}
							fontSize={'18px'}
							color={palette.primary.main}
							lineHeight={'24px'}
							sx={{
								width: '100%',
							}}
						>
							{tile.name ? tile.name : ''}
						</Typography>
						<Typography
							fontWeight={'600'}
							fontSize={'16px'}
							color={tile.title_font_color && tile.title_font_color}
							lineHeight={'24px'}
							sx={{ width: '100%' }}
						>
							{tile.title ? tile.title : ''}
						</Typography>
					</Box>
				</Box>
				<Link
					sx={{
						marginTop: 'auto',
						display: 'flex',
						gap: '8px',
						alignItems: 'center',
						justifyContent: 'flex-end',
						cursor: 'pointer',
						userSelect: 'none',
						'& svg': {
							transform: `rotate(${!active ? '0deg' : '180deg'})`,
						},
					}}
					onClick={() => {
						handleClick();
					}}
				>
					<Typography
						fontWeight={'400'}
						fontSize={'16px'}
						color={palette.primary.main}
						lineHeight={'19.5px'}
					>
						{!active ? 'Więcej informacji' : 'Zwiń opis'}
					</Typography>
					<Arrow color={palette.primary.main} />
				</Link>
			</Box>
			{description ? (
				<Box
					display={active ? 'block' : 'none'}
					maxWidth={'calc(100% - 26px)'}
					sx={{
						fontSize: '16px',
						lineHeight: '24px',
						color: palette.primary.main,
						'& ul': {
							padding: 0,
						},
						'& li': {
							margin: '20px 0 20px 10px',
						},
						'& *': {
							fontFamily: typography.body2.fontFamily,
						},
						[breakpoints.down('lg')]: {
							'& *': { whiteSpace: 'normal' },
						},
						[breakpoints.down('md')]: {
							fontSize: '14px',
						},
						[breakpoints.down('sm')]: {
							fontSize: '16px',
							width: '100%',
						},
					}}
					dangerouslySetInnerHTML={{
						__html: description,
					}}
				/>
			) : (
				''
			)}
		</Box>
	);
};

export default PictureWithNameTitleAndDescriptionTile;
