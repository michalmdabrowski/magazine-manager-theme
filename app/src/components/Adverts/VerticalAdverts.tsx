import { Box, Grid } from '@mui/material';
import { useEffect, useState } from 'react';
import { useInView } from 'react-intersection-observer';
import Advert from '@/model/Advert';
import { countClick, countDisplay } from '@/web/advert-api';

type AdvertTileProps = {
	content: any;
};
const VerticalAdvertTile = ({ content }: Props) => {
	const WIDTH = '271px';
	const HEIGHT = '369px';
	const { ref, inView } = useInView();
	const [adverts, setAdverts] = useState<Advert[]>([]);
	const [index, setIndex] = useState(0);
	const [sendStats, setSendStats] = useState(false);

	const selectNextAdvert = () => {
		setIndex((prevIndex) => {
			if (!!content.adverts_list && prevIndex + 1 > content.adverts_list.length - 1) {
				return 0;
			} else {
				return prevIndex + 1;
			}
		});
		setSendStats(false);
	};

	const setRandomIndex = (advertsLength: number) => {
		const min = 0;
		const max = advertsLength - 1;
		const randomIndex = Math.floor(Math.random() * (max - min + 1)) + min;
		setIndex(randomIndex);
		setSendStats(false);
	};

	useEffect(() => {
		const adverts = !!content.adverts_list ? content.adverts_list.map((data: any) => Advert.fromApiResponse(data)) : [];
		setAdverts(adverts);
		setRandomIndex(adverts.length);
		const interval = setInterval(selectNextAdvert, content.vertical_advert_rotation_time * 1000);

		return () => {
			clearInterval(interval);
		};
	}, []);

	useEffect(() => {
		if (!sendStats && adverts[index]?.id && inView) {
			countDisplay(adverts[index].id.toString());
			setSendStats(true);
		}
	}, [inView, index]);

	const onClick = () => {
		if (adverts[index]?.id) {
			const windowRef = window.open('', '_blank');
			countClick(adverts[index].id.toString()).finally(() => {
				windowRef && (windowRef.location = adverts[index].link);
			});
		}
	};

	return (
		<Grid
			item
			ref={ref}
			sx={{
				maxWidth: WIDTH,
				maxHeight: HEIGHT,
			}}
		>
			{adverts[index]?.id && (
				<Box
					component='img'
					alt='sponsored'
					onClick={onClick}
					sx={{ width: { xs: '100%', md: 'auto' }, '&:hover': { cursor: 'pointer' } }}
					src={adverts[index]?.imageUrl}
				/>
			)}
		</Grid>
	);
};

type Props = {
	content: any;
};
const VerticalAdverts = ({ content }: Props) => {
	return (
		<Grid
			item
			container
			flexDirection={'column'}
			alignItems={'end'}
			xs={12}
			lg={4}
		>
			<Grid
				item
				container
				justifyContent={{ xs: 'center', lg: 'end' }}
				flexDirection={'column'}
				alignItems={{ xs: 'center', lg: 'end' }}
				pt={4}
				pb={6}
				sx={{
					rowGap: { xs: '20px', md: '110px', lg: '120px' },
				}}
			>
				{content &&
					content.length > 0 &&
					content.map((c: any, index: number) => (
						<VerticalAdvertTile
							key={'ad-' + index}
							content={c}
						/>
					))}
			</Grid>
		</Grid>
	);
};

export default VerticalAdverts;
