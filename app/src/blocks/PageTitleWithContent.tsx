import React from 'react';
import { Typography, Grid, Box } from '@mui/material';
import theme from '@/styles/theme';
import TitleWithText from '../components/TitleWithText';
import { cleanUpHtml } from '@/utils/string-tools';

type Props = {
	content: any;
};

const PageTitleWithContent = ({ content }: Props) => {
	const clean: string = cleanUpHtml(content.paragraph);
	const typeText = content?.type ? content?.type : 'h1';

	return (
		<Grid
			container
			justifyContent={'center'}
		>
			<Grid
				item
				xs={12}
				lg={10}
				flexDirection={'column'}
				gap={'64px'}
				p={'40px 0px 80px'}
				sx={{
					[theme.breakpoints.down('lg')]: {
						padding: '40px 26px 80px',
					},
				}}
			>
				<Box
					display={'flex'}
					flexDirection={'column'}
					gap={'64px'}
				>
					<Grid
						width={'60%'}
						sx={{
							[theme.breakpoints.down('lg')]: {
								width: '100%',
							},
						}}
					>
						<TitleWithText
							title={content.header}
							text={clean}
							typeText={typeText}
							button={content.button_prenumerata}
						/>
					</Grid>
				</Box>
			</Grid>
		</Grid>
	);
};

export default PageTitleWithContent;
