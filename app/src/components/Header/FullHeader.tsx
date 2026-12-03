import NextLink from 'next/link';
import { useRouter } from 'next/router';
import { Box, Button, FormControl, Grid, InputAdornment, styled, TextField, Typography, useTheme } from '@mui/material';
import { SubscribeButton } from './Header';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import SearchIcon from '@/ui/icons/SearchIcon';
import ExpandMenu from '@/components/Header/ExpandMenu';
import { useEffect, useRef, useState } from 'react';
import SouthEastIcon from '@mui/icons-material/SouthEast';
import AccountButton from '@/components/Header/AccountButton';
import { MenuItem } from '@/model/Menu';

type Props = {
	menu: any;
	isBanner: boolean;
	min?: boolean;
};

const LinkStyled = styled(NextLink)(({ theme }) => ({
	position: 'relative',
	display: 'flex',
	alignItems: 'center',
	justifyContent: 'center',
	gap: '7px',
	flex: '1 1 30%',
	fontWeight: 400,
	lineHeight: '20px',
	padding: '10px 0',
	textTransform: 'uppercase',
	textDecoration: 'none',
	borderRadius: '50px',
	transition: 'all .1s ease',
	[theme.breakpoints.down('lg')]: {
		fontSize: '14px',
	},
	[theme.breakpoints.up('lg')]: {
		fontSize: '16px',
	},

	'& svg': {
		transition: 'all .1s ease',
	},

	'&:hover': {
		fontWeight: 600,
		gap: '6px',
	},
}));

type MenuTileProps = {
	index: number;
	selectedIndex: number;
	subMenu: MenuItem[];
	title: string;
	url: string;
	bannerItem: any;
	setSelectedIndex: (i: number) => void;
	isBanner: boolean;
};
const MenuTile = ({
	index,
	selectedIndex,
	title,
	subMenu,
	url,
	bannerItem,
	setSelectedIndex,
	isBanner,
}: MenuTileProps) => {
	const { palette } = useTheme();

	return (
		<Box
			key={index}
			sx={{
				position: 'relative',
				flex: '1 1 26%',
				display: 'flex',
				alignItems: 'center',
			}}
			onMouseEnter={() => setSelectedIndex(index)}
			onMouseLeave={() => setSelectedIndex(-1)}
		>
			{url === '#' ? (
				<Typography
					sx={{
						fontSize: { xs: '14px', lg: '16px' },
						fontWeight: `${selectedIndex === index ? 600 : ''}`,
						textTransform: 'uppercase',
						display: 'flex',
						alignItems: 'center',
						gap: '7px',
						color: isBanner ? palette.primary.light : palette.primary.main,
						'&:hover': { color: isBanner ? palette.primary.light : palette.primary.main },
					}}
				>
					{title}
					{subMenu.length > 0 && <ExpandMoreIcon sx={{ fontSize: selectedIndex === index ? 20 : 18 }} />}
				</Typography>
			) : (
				<LinkStyled
					href={url}
					sx={{
						fontWeight: `${selectedIndex === index ? 600 : ''}`,
						color: isBanner ? palette.primary.light : palette.primary.main,
						'&:hover': { color: isBanner ? palette.primary.light : palette.primary.main },
					}}
				>
					{title}
					{subMenu.length > 0 && <ExpandMoreIcon sx={{ fontSize: selectedIndex === index ? 20 : 18 }} />}
				</LinkStyled>
			)}
			{subMenu.length > 0 && (
				<ExpandMenu
					menu={subMenu}
					expandItem={bannerItem}
					show={selectedIndex === index}
				/>
			)}
		</Box>
	);
};

const FullHeader = ({ menu, isBanner, min = false }: Props) => {
	const [show, setShow] = useState(-1);
	const [value, setValue] = useState<string>('');
	const [showSearch, setShowSearch] = useState(false);
	const { typography, palette } = useTheme();
	const router = useRouter();
	const elementRef = useRef<HTMLDivElement>(null);
	const iconRef = useRef<HTMLDivElement>(null);

	const handleKeyDown = (e: any) => {
		if (e.key === 'Enter') {
			router.push(`/wyszukiwanie?s=${value}`);
			setShowSearch(false);
		}
	};

	const handleSearch = (e: React.MouseEvent<HTMLButtonElement>) => {
		e.preventDefault();
		if (value) {
			router.push(`/wyszukiwanie?s=${value}`);
			setShowSearch(false);
		}
	};

	const showSearchHandler = () => {
		setShowSearch(!showSearch);
	};

	const handleClickOutside = (event: MouseEvent) => {
		if (
			elementRef.current &&
			!elementRef.current.contains(event.target as Node) &&
			!iconRef?.current?.contains(event.target as Node)
		) {
			setShowSearch(false);
		}
	};

	useEffect(() => {
		document.addEventListener('click', handleClickOutside, true);
	}, []);

	return (
		<Grid
			mt={'-2px'}
			component={'header'}
			container
			justifyContent={'center'}
			alignItems={'center'}
			sx={{
				position: 'relative',
				zIndex: 100,
				backgroundColor: isBanner ? 'transparent' : palette.primary.light,
			}}
		>
			<Grid
				container
				item
				justifyContent={'space-between'}
				alignItems={'center'}
				px={{ xs: 0, md: '26px', lg: 0 }}
				py={min ? '10px' : '22px'}
				xs={12}
				lg={10}
			>
				<Grid item>
					<Box
						component={NextLink}
						sx={{ display: 'flex', alignItems: 'center' }}
						href={'/'}
						aria-label={'Logo link'}
					>
						<Box
							component={'img'}
							src={isBanner ? menu.logoWhite.url : menu.logoDark.url}
							alt={isBanner ? menu.logoWhite.alt : menu.logoDark.alt}
							sx={{ width: '100%', maxWidth: { xs: '100px', lg: '134px' }, objectFit: 'cover' }}
						/>
					</Box>
				</Grid>
				<Grid
					item
					sx={{ display: 'flex', flex: '0 1 45%', gap: '2.8dvw', alignItems: 'center' }}
				>
					{menu
						? menu.menuItems.map((item: any, index: number) => {
								if (item.url !== '/') {
									const bannerItem = item.event.data
										? item.event
										: item.article.data
											? item.article
											: { magazine: true, ...item.magazine };
									return item.subMenu.length > 0 ? (
										<MenuTile
											key={'menu-' + index}
											index={index}
											selectedIndex={show}
											subMenu={item.subMenu}
											title={item.title}
											url={item.url}
											bannerItem={bannerItem}
											setSelectedIndex={setShow}
											isBanner={isBanner}
										/>
									) : (
										<Box
											key={index}
											sx={{ position: 'relative', flex: '1 1 26%' }}
										>
											<LinkStyled
												href={item.url}
												sx={{
													color: isBanner ? palette.primary.light : palette.primary.main,
													'&:hover': { color: isBanner ? palette.primary.light : palette.primary.main },
												}}
											>
												{item.title}
											</LinkStyled>
										</Box>
									);
								}
							})
						: ''}
				</Grid>
				<Grid
					item
					sx={{ display: 'flex', gap: { xs: '12px', lg: '24px' } }}
				>
					<Box
						sx={{
							position: 'relative',
						}}
					>
						<Box
							ref={iconRef}
							sx={{
								display: 'flex',
								flexDirection: 'column',
								justifyContent: 'center',
								mt: '12px',
								alignItems: 'center',
								'&:hover': { cursor: 'pointer' },
							}}
							onClick={showSearchHandler}
						>
							<SearchIcon color={isBanner ? palette.primary.light : palette.primary.main} />
							<Typography
								sx={{
									fontSize: '12px',
									color: isBanner ? palette.primary.light : palette.primary.main,
								}}
							>
								Szukaj
							</Typography>
						</Box>
						<FormControl
							ref={elementRef}
							sx={{
								position: 'absolute',
								width: '400px',
								top: '120%',
								left: { xs: '-200px', lg: '-100px' },
								display: showSearch ? 'block' : 'none',
								padding: '15px 0px',
							}}
						>
							<TextField
								// type="Search"
								variant='standard'
								autoComplete='off'
								placeholder='Szukaj...'
								value={value}
								onChange={(e) => setValue(e.target.value)}
								onKeyDown={handleKeyDown}
								sx={{
									color: 'white',
									backgroundColor: 'white',
									'& .MuiInputLabel-root': { color: 'white' },
									borderBottom: '1px solid white',
									input: { color: 'black' },
									fontSize: typography.h6.fontSize,
									borderRadius: '8px',
									border: '1px solid black',
								}}
								InputProps={{
									disableUnderline: true,
									startAdornment: (
										<InputAdornment
											position='start'
											sx={{
												color: 'white',
												marginLeft: { xs: '20px', md: '14px' },
											}}
										></InputAdornment>
									),
									endAdornment: (
										<InputAdornment
											position='end'
											sx={{ color: 'white' }}
										>
											<Button
												onClick={handleSearch}
												sx={{ color: 'black', padding: '0px 0px' }}
											>
												<SouthEastIcon />
											</Button>
										</InputAdornment>
									),
								}}
							/>
						</FormControl>
					</Box>
					{/*<Box component={NextLink} href={'/'} sx={{display: 'flex', alignItems: 'center'}}>*/}
					{/*    <BagIcon color={isBanner ? palette.primary.light : palette.primary.main} />*/}
					{/*</Box>*/}
					<AccountButton isBanner={isBanner} />
				</Grid>
				<Grid item>
					<SubscribeButton
						isBanner={isBanner}
						link={menu.link}
					/>
				</Grid>
			</Grid>
		</Grid>
	);
};

export default FullHeader;
