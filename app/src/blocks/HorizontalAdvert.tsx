import { Box, Grid } from '@mui/material';
import { useEffect, useState } from 'react';
import { countClick, countDisplay } from '@/web/advert-api';
import Advert from '@/model/Advert';
import { useInView } from 'react-intersection-observer';

type Props = {
	content: any;
	marginY?: string;
};
const HorizontalAdvert = ({ content, marginY = '40px' }: Props) => {
	const [advert, setAdvert] = useState<Advert | null>();
	const WIDTH = '940px';
	const HEIGHT = '200px';
	const { ref, inView } = useInView();
	const [sendStats, setSendStats] = useState(false);

	useEffect(() => {
		const adverts = !!content.adverts_list ? content.adverts_list.map((data: any) => Advert.fromApiResponse(data)) : [];
		const min = 0;
		const max = adverts.length - 1;
		const randomIndex = Math.floor(Math.random() * (max - min + 1)) + min;
		setAdvert(adverts[randomIndex]);
	}, []);

	useEffect(() => {
		if (!sendStats && inView && advert) {
			countDisplay(advert.id.toString());
			setSendStats(true);
		}
	}, [inView]);

	const onClick = () => {
		if (advert?.id) {
			const windowRef = window.open('', '_blank');
			countClick(advert.id.toString()).finally(() => {
				windowRef && (windowRef.location = advert.link);
			});
		}
	};

	return (
		<Grid
			container
			justifyContent={'center'}
		>
			<Grid
				container
				item
				ref={ref}
				justifyContent={'center'}
				alignItems={'center'}
				mx={{ xs: '26px', lg: 0 }}
				xs={12}
				lg={10}
				sx={{
					marginY: marginY,
					display: 'flex',
					justifyContent: 'center',
					alignItems: 'center',
				}}
			>
				{advert && (
					<Box
						component={'img'}
						alt={'sponsored'}
						sx={{
							maxWidth: WIDTH,
							maxHeight: HEIGHT,
							width: '100%',
							'&:hover': { cursor: 'pointer' },
						}}
						src={advert.imageUrl}
						onClick={onClick}
					/>
				)}
			</Grid>
		</Grid>
	);
};

export default HorizontalAdvert;
