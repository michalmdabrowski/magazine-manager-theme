import NextLink from 'next/link';
import {
	AppBar,
	Box,
	Button,
	ClickAwayListener,
	Collapse,
	Drawer,
	FormControl,
	Grid,
	IconButton,
	InputAdornment,
	TextField,
	Toolbar,
	Typography,
	useTheme,
} from '@mui/material';
import MenuIcon from '@/ui/icons/MenuIcon';
import CloseIcon from '@/ui/icons/CloseIcon';
import { useEffect, useRef, useState } from 'react';
import SearchIcon from '@/ui/icons/SearchIcon';
import { MenuItem } from '@/model/Menu';
import { useRouter } from 'next/router';
import { SubscribeButton } from '@/components/Header/Header';
import SouthEastIcon from '@mui/icons-material/SouthEast';
import AccountButton from '@/components/Header/AccountButton';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

type Props = {
	menu: any;
	isBanner: boolean;
};

type MenuItemLinkProps = {
	menuItem: MenuItem;
	isActive: boolean;
	closeDrawer: () => void;
};

type MenuItemLinkWrapperProps = {
	menuItem: MenuItem;
	closeDrawer: () => void;
};

const MenuItemLink = ({ menuItem, isActive, closeDrawer }: MenuItemLinkProps) => {
	const { palette } = useTheme();
	const [isExpanded, setIsExpanded] = useState(false);

	return (
		<ClickAwayListener onClickAway={() => setIsExpanded(false)}>
			<div>
				<Typography
					variant={'body1'}
					sx={{
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'center',
						textTransform: 'none',
						color: palette.primary.main,
						textAlign: 'center',
						whiteSpace: 'nowrap',
						fontWeight: isActive ? 800 : 600,
						cursor: 'pointer',
						marginBottom: '30px',
						gap: '4px',
					}}
					onClick={() => setIsExpanded(!isExpanded)}
				>
					{menuItem.title}
					{menuItem.subMenu && menuItem.subMenu.length > 0 && (
						<ExpandMoreIcon sx={{ transform: `${isExpanded ? 'rotate(180deg)' : ''}` }} />
					)}
				</Typography>
				{menuItem.subMenu && menuItem.subMenu.length > 0 && (
					<Collapse
						in={isExpanded}
						sx={{
							marginBottom: isExpanded ? '30px' : 0,
							'& div': { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '15px' },
						}}
					>
						{menuItem.url !== '#' && (
							<NextLink
								href={menuItem.url}
								style={{
									textDecoration: 'none',
									fontWeight: 400,
									color: palette.primary.main,
								}}
								onClick={closeDrawer}
							>
								{menuItem.title}
							</NextLink>
						)}
						{menuItem.subMenu.map((item, index) => {
							return (
								<NextLink
									href={item.url}
									style={{ textDecoration: 'none', fontWeight: 400, color: palette.primary.main }}
									key={index}
									onClick={closeDrawer}
								>
									{item.title}
								</NextLink>
							);
						})}
					</Collapse>
				)}
			</div>
		</ClickAwayListener>
	);
};

const MenuItemLinkWrapper = ({ menuItem, closeDrawer }: MenuItemLinkWrapperProps) => {
	const router = useRouter();
	return (
		<>
			{menuItem.subMenu && menuItem.subMenu.length > 0 ? (
				<MenuItemLink
					menuItem={menuItem}
					isActive={false}
					closeDrawer={closeDrawer}
				/>
			) : (
				<NextLink
					href={menuItem.url}
					style={{ textDecoration: 'none' }}
					onClick={closeDrawer}
				>
					<MenuItemLink
						menuItem={menuItem}
						isActive={router.pathname === menuItem.url}
						closeDrawer={closeDrawer}
					/>
				</NextLink>
			)}
		</>
	);
};

const MinHeader = ({ menu, isBanner }: Props) => {
	const { typography, palette } = useTheme();
	const [openDrawer, setOpenDrawer] = useState(false);
	const router = useRouter();
	const [value, setValue] = useState<string>('');
	const [showSearch, setShowSearch] = useState(false);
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
			component={'header'}
			container
			sx={{
				position: 'relative',
				zIndex: 100,
				backgroundColor: isBanner ? 'transparent' : palette.primary.light,
			}}
		>
			<AppBar
				position='relative'
				sx={{
					height: { xs: '68px', sm: '75px', zIndex: 100 },
					boxShadow: 'none',
					borderBottom: `1px solid ${palette.secondary.light}`,
					backgroundColor: isBanner ? 'transparent' : palette.primary.light,
					maxWidth: '100%',
				}}
				component={'header'}
			>
				<Toolbar
					variant='dense'
					sx={{
						display: 'flex',
						justifyContent: 'space-between',
						padding: '14px 5%',
						minHeight: '0px',
						maxWidth: '100%',
					}}
				>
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
					<Box sx={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
						<Box
							sx={{
								position: 'relative',
							}}
						>
							<Box
								ref={iconRef}
								onClick={showSearchHandler}
								sx={{
									display: 'flex',
									flexDirection: 'column',
									justifyContent: 'center',
									mt: '12px',
									alignItems: 'center',
									cursor: 'pointer',
								}}
							>
								<SearchIcon color={isBanner ? 'white' : palette.primary.main} />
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
									width: '300px',
									top: '120%',
									right: { xs: '50%', sm: '-100%' },
									transform: { xs: 'translateX(50%)', sm: 'none' },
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
												sx={{ color: 'white', paddingRight: '15px' }}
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
						{/*<NextLink href={'/'} style={{display: 'flex'}}>*/}
						{/*    <BagIcon color={isBanner ? 'white' : palette.primary.main} />*/}
						{/*</NextLink>*/}
						<AccountButton isBanner={isBanner} />
						<IconButton
							sx={{ marginLeft: '10px' }}
							onClick={() => setOpenDrawer(true)}
						>
							<MenuIcon color={isBanner ? 'white' : 'black'} />
						</IconButton>
					</Box>
				</Toolbar>
			</AppBar>
			<Drawer
				anchor={'right'}
				open={openDrawer}
				onClose={() => setOpenDrawer(false)}
				sx={{
					zIndex: 100000,
				}}
			>
				<Box
					sx={{
						display: 'flex',
						flexDirection: 'column',
						alignItems: 'center',
						width: { xs: '100dvw', sm: '60dvw' },
					}}
				>
					<IconButton
						onClick={() => setOpenDrawer(false)}
						sx={{ margin: '64px 0' }}
					>
						<CloseIcon />
					</IconButton>
					{menu.menuItems.map((item: any, index: number) => {
						return (
							<MenuItemLinkWrapper
								key={index}
								menuItem={item}
								closeDrawer={() => setOpenDrawer(false)}
							/>
						);
					})}
					<Grid item>
						<SubscribeButton
							isBanner={isBanner}
							link={menu.link}
							onClick={() => setOpenDrawer(false)}
						/>
					</Grid>
				</Box>
			</Drawer>
		</Grid>
	);
};

export default MinHeader;
