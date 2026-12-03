import { Grid } from '@mui/material';

type Props = {
	content: any;
};
const MarginBlock = ({ content }: Props) => {
	return (
		<Grid container justifyContent={'center'}>
			<Grid
				item
				xs={12}
				mt={content.margin ? `${content.margin}px` : ''}></Grid>
		</Grid>
	);
};

export default MarginBlock;
