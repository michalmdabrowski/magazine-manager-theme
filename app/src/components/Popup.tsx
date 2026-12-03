import { useContext, useEffect, useRef, useState } from 'react';
import PopUp from '@/model/PopUp';
import { useRouter } from 'next/router';
import { stripUrl } from '@/utils/string-tools';
import { Box, Grid, IconButton } from '@mui/material';
import PopupContext from '@/store/popup-context';
import CloseIcon from '@mui/icons-material/Close';

const Popup = () => {
	const INITIAL_X_POSITION = { x: '-100px', y: '-100px' };
	const { popups, setPopups } = useContext(PopupContext);
	const router = useRouter();
	const [currentPopup, setCurrentPopup] = useState<PopUp | undefined>(undefined);
	const { asPath } = useRouter();
	const [xPosition, setXPosition] = useState<{ x: string; y: string }>(INITIAL_X_POSITION);
	const ref = useRef(null);

	const filterPopups = (pathname: string) => {
		const currentPagePopups = popups.filter(
			(p: PopUp) =>
				p.popupShowOption === 'all' ||
				(p.popupShowOption === 'main_page' && pathname === '/') ||
				(p.popupShowOption !== 'main_page' && p.popupSelectedPages.includes(stripUrl(pathname))),
		);
		return currentPagePopups as PopUp[];
	};

	const getXPosition = () => {
		if (typeof document !== 'undefined') {
			const el = document.getElementById('popup');
			if (el) {
				let rect = el.getBoundingClientRect();

				let topRightX = rect.right;
				let topRightY = rect.top;

				return { x: `${topRightX - 50}px`, y: `${topRightY + 10}px` };
			}
			return INITIAL_X_POSITION;
		}
		return INITIAL_X_POSITION;
	};

	useEffect(() => {
		const interval = setInterval(() => {
			const nextScheduled = filterPopups(asPath).find((p: PopUp) => p.nextTimestamp < Date.now());
			if (!currentPopup && nextScheduled) {
				document.body.style.overflow = 'hidden';
				setCurrentPopup(nextScheduled);
			}
			// @ts-ignore
			if (ref?.current && ref.current.width > 0) {
				setXPosition(getXPosition());
			}
		}, 1000);
		return () => clearInterval(interval);
	}, [asPath, popups]);

	const close = () => {
		if (currentPopup) {
			let remainingPopups = popups.filter((p: PopUp) => p.id != currentPopup.id);
			if (currentPopup?.popupInterval > 0) {
				const nextTimestamp = Date.now() + currentPopup?.popupInterval * 1000 * 60;
				const nextPopup = {
					...currentPopup,
					nextTimestamp,
				};
				// @ts-ignore
				remainingPopups = [...remainingPopups, nextPopup];
			}
			setPopups(remainingPopups);
		}
		document.body.style.overflow = 'visible';
		setCurrentPopup(undefined);
	};

	return (
		<>
			{!!currentPopup && (
				<Grid
					item
					container
					alignItems={'center'}
					justifyContent={'center'}
					onClick={(event) => {
						event.stopPropagation();
						close();
					}}
					sx={{
						position: 'fixed',
						top: 0,
						left: 0,
						width: '100vw',
						height: '100vh',
						backgroundColor: 'rgba(0,0,0,0.5)',
						zIndex: 10000,
					}}
				>
					<Box
						ref={ref}
						component={'img'}
						id={'popup'}
						alt={'popup'}
						src={currentPopup.image}
						onClick={(event) => {
							router.push(currentPopup?.link?.url);
							event.stopPropagation();
						}}
						sx={{
							maxWidth: '80%',
							maxHeight: '80%',
							position: 'relative',
							cursor: currentPopup?.link?.url ? 'pointer' : 'auto',
						}}
					/>
					<IconButton
						onClick={() => close()}
						sx={{
							position: 'absolute',
							color: 'lightblack',
							zIndex: 100001,
							top: xPosition['y'],
							left: xPosition['x'],
						}}
					>
						<CloseIcon fontSize={'small'} />
					</IconButton>
				</Grid>
			)}
		</>
	);
};
export default Popup;
