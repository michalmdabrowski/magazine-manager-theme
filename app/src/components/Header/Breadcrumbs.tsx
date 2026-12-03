import NextLink from 'next/link';
import { useTheme, Grid, styled } from '@mui/material';
import { useState } from 'react';

type Props = {
	page: any;
	pageParent: any;
	pageGrand: any;
	bannerColor?: string;
};

const LinkStyled = styled(NextLink)(({ theme }) => ({
	display: 'flex',
	alignItems: 'center',
	justifyContent: 'center',
	fontWeight: 500,
	lineHeight: '20px',
	color: theme.palette.primary.main,
	textTransform: 'uppercase',
	textDecoration: 'none',
	transition: 'all .1s ease',
	fontSize: '14px',
}));

const Breadcrumbs = ({ page, pageParent, pageGrand, bannerColor }: Props) => {
	return (
		<Grid
			container
			justifyContent={'center'}
			mt={'40px'}
			mb={'20px'}
		>
			<Grid
				item
				xs={12}
				lg={10}
				display={'flex'}
				flexWrap={'wrap'}
				gap={'8px'}
				px={{ xs: '26px', lg: 0 }}
				sx={{ color: bannerColor }}
			>
				<LinkStyled
					href={'/'}
					sx={{ color: bannerColor }}
				>
					Strona Główna
				</LinkStyled>
				<span>/</span>
				{pageGrand ? (
					<LinkStyled
						href={'/' + pageGrand.page.post_name}
						sx={{ pointerEvents: pageGrand.page.post_name === 'wydarzenia' ? 'none' : 'auto', color: bannerColor }}
					>
						{pageGrand.page.post_title}
					</LinkStyled>
				) : (
					''
				)}
				{pageParent ? <span>/</span> : ''}
				{pageParent ? (
					<LinkStyled
						href={'/' + pageGrand.page.post_name + '/' + pageParent.page.post_name}
						sx={{ color: bannerColor }}
					>
						{pageParent.page.post_title}
					</LinkStyled>
				) : (
					''
				)}
				{page ? <span>/</span> : ''}
				{page ? (
					<LinkStyled
						href={'/' + pageGrand.page.post_name + '/' + pageParent.page.post_name + '/' + page.page.post_name}
						sx={{ color: bannerColor }}
					>
						{page.page.post_title}
					</LinkStyled>
				) : (
					''
				)}
			</Grid>
		</Grid>
	);
};

export default Breadcrumbs;
