import { Box, Link, Typography, useTheme } from '@mui/material';
import { Arrow } from '@/ui/icons/Arrow';

type Props = {
	tile: any;
	index: number;
	active: boolean;
	currentTile: number;
	description: string;
	isFrame: boolean;
	handleClick: any;
};

const PictureWithNameTitleAndDescriptionFrameTile = ({
	tile,
	index,
	active,
	currentTile,
	description,
	isFrame,
	handleClick,
}: Props) => {
	const { breakpoints, palette, typography } = useTheme();

	return (
		<Box
			key={index}
			display={active ? (currentTile === index ? 'grid' : 'none') : 'flex'}
			gridTemplateColumns={'repeat(4, 1fr)'}
			width={'100%'}
			gap={'23px'}
			sx={{
				[breakpoints.down('md')]: {
					justifyContent: 'center',
					gridTemplateColumns: '1fr',
					gridTemplateRows: 'repeat(4, 1fr)',
				},
			}}
		>
			<Box
				display={'flex'}
				flexDirection={'column'}
				gap={'24px'}
				sx={{
					height: '100%',
					gridColumn: { xs: '1/2', md: currentTile === index ? '1/2' : '1/5' },
					gridRow: { xs: currentTile === index ? '1/4' : '', md: '1/2' },
					width: { xs: '100%', sm: '50%', md: 'auto' },
					// minWidth: { xs: '100%', sm: active ? '23.8%' : '100%' },
					// maxWidth: { xs: '100%', sm: active ? '23.8%' : '100%' },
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
								width: '100%',
								aspectRatio: '1/1',
								objectFit: 'cover',
								border: `${isFrame ? `1px solid ${palette.secondary.main}` : ''}`,
								height: { xs: 'auto', xl: '360px' },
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
					// maxWidth={'calc(100% - 26px)'}
					sx={{
						gridColumn: { xs: '1/2', md: '2/5' },
						gridRow: { xs: currentTile === index ? '4/5' : '', md: '1/2' },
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

export default PictureWithNameTitleAndDescriptionFrameTile;
