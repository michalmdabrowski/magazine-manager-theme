import { Box, Divider, Grid, Typography, useTheme } from '@mui/material';
import slugify from 'slugify';
import { scrollToId } from '@/utils/ui-tools';

type Props = {
	blocks: any;
	fontOptions: any;
	bgColor?: string;
};

const EventMenu = ({ blocks, fontOptions, bgColor }: Props) => {
	const { palette, breakpoints } = useTheme();
	const showMenu = blocks.find((it: any) => it.content.show_in_upper_menu);
	const bgMenuColor = bgColor ? bgColor : '#FAFAFA';

	return (
		<Grid
			container
			justifyContent={'center'}
			sx={{
				position: 'sticky',
				top: '80px',
				left: 0,
				zIndex: 100,
			}}
		>
			<Grid
				item
				xs={12}
				lg={10}
				m={'0px 0px 40px'}
				display={'flex'}
				flexDirection={'column'}
				gap={'24px'}
				sx={{
					backgroundColor: bgMenuColor,
					[breakpoints.down('lg')]: {
						m: '0px 26px 40px',
					},
					[breakpoints.down('md')]: {
						display: 'none',
					},
				}}
			>
				{showMenu && (
					<>
						<Divider sx={{ bgcolor: palette.primary.main }} />
						<Box
							display={'flex'}
							gap={'16px'}
							p={'1px 16px'}
							justifyContent={'space-between'}
							mx={blocks.length >= 3 ? '0' : '160px'}
						>
							{blocks &&
								blocks.map((block: any, index: number) => {
									return (
										<Box
											key={index}
											display={
												block.content.show_in_upper_menu
													? block.content.title !== ''
														? block.content.title !== undefined
															? block.content.title.length > 1
																? 'block'
																: 'none'
															: 'none'
														: 'none'
													: 'none'
											}
										>
											<Typography
												fontSize={fontOptions.size && fontOptions.size + 'px'}
												fontWeight={fontOptions.weight && fontOptions.weight}
												color={palette.primary.main}
												textTransform={'uppercase'}
												onClick={() => scrollToId(slugify(block.content?.title))}
												sx={{
													cursor: 'pointer',
												}}
											>
												{block.content?.title ? block.content.title : ''}
											</Typography>
										</Box>
									);
								})}
						</Box>
						<Divider sx={{ bgcolor: palette.primary.main }} />
					</>
				)}
			</Grid>
		</Grid>
	);
};

export default EventMenu;
