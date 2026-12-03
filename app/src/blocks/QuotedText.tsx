import { Grid, useTheme, Divider, Box } from '@mui/material';
import React from 'react';
import QuoteIcon from '@/ui/icons/QuoteIcon';
import { cleanUpHtml } from '@/utils/string-tools';

type Props = {
	content: any;
};

const QuotedText = ({ content }: Props) => {
	const { typography, palette, breakpoints } = useTheme();
	const clean = cleanUpHtml(content.text);

	return (
		<Grid
			id={content.id}
			container
			justifyContent={'center'}
		>
			<Grid
				item
				xs={12}
				flexDirection={'column'}
				display={'flex'}
				m={'40px 0 40px'}
				sx={{
					[breakpoints.down('lg')]: {
						p: '0px 26px 0px',
					},
				}}
			>
				{content.text ? (
					<Box>
						<Divider
							sx={{
								margin: '0 0 16px',
								backgroundColor: 'primary.main',
							}}
						/>
						<Box
							display={'flex'}
							flexDirection={'column'}
							alignItems={'flex-start'}
							sx={{
								'& svg:last-child': {
									transform: 'rotate(180deg)',
									alignSelf: 'flex-end',
								},
							}}
						>
							<QuoteIcon />
							<Box
								sx={{
									fontStyle: 'italic',
									fontSize: '22px',
									fontWeight: typography.body2.fontWeight,
									color: palette.primary.main,
									'& ul': {
										padding: 0,
									},
									'& li': {
										margin: '20px 0 20px 10px',
									},
									[breakpoints.down('lg')]: {
										'& *': { whiteSpace: 'normal' },
									},
								}}
								dangerouslySetInnerHTML={{
									__html: clean,
								}}
							/>
							<QuoteIcon />
						</Box>
						<Divider
							sx={{
								margin: '16px 0 0',
								backgroundColor: 'primary.main',
							}}
						/>
					</Box>
				) : (
					''
				)}
			</Grid>
		</Grid>
	);
};

export default QuotedText;
