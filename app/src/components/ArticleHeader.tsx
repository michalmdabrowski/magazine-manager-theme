import React, { useContext, useState } from 'react';
import {
	Accordion,
	AccordionDetails,
	AccordionSummary,
	Box,
	Button,
	Divider,
	Grid,
	Link,
	Typography,
	useTheme,
} from '@mui/material';
import TitleWithWYSIWYGEditor from '@/components/TitleWithWYSIWYGEditor';
import { ArrowLeft } from '@/ui/icons/ArrowLeft';
import LinkedInIcon from '@/ui/icons/LinkedInIcon';
import TwitterIcon from '@/ui/icons/TwitterIcon';
import FacebookIcon from '@/ui/icons/FacebookIcon';
import { getRelativeLink } from '@/utils/string-tools';
import ShareIcon from '@/ui/icons/ShareIcon';
import SnackbarContext from '@/store/snackbar-context';
import { FacebookShareButton, LinkedinShareButton, TwitterShareButton } from 'react-share';
import { ArrowDropDown } from '@mui/icons-material';

type Props = {
	article: any;
};

const ArticleHeader = ({ article }: Props) => {
	const appDomain = process.env.NEXT_PUBLIC_APP_DOMAIN ? process.env.NEXT_PUBLIC_APP_DOMAIN : '';
	const { palette, breakpoints } = useTheme();
	let fixedDate = typeof article.articleDate === 'string' ? article.articleDate.replace(/\//g, '.') : '';
	let modifiedDate = typeof article.modifiedDate === 'string' ? new Date(article.modifiedDate) : '';
	if (modifiedDate instanceof Date) {
		let day = String(modifiedDate.getDate()).padStart(2, '0');
		let month = String(modifiedDate.getMonth() + 1).padStart(2, '0');
		let year = modifiedDate.getFullYear();
		modifiedDate = `${day}.${month}.${year}`;
	}

	const { setMsg } = useContext(SnackbarContext);

	const urlArticle = appDomain + getRelativeLink(`/artykuly/${article.slug}`);

	const handleClick = () => {
		navigator.clipboard.writeText(window.location.origin + `/artykuly/${article.slug}`).then(() => {
			setMsg({ msg: 'Skopiowano do schowka', severity: 'info' });
			return;
		});
	};

	const scrollToElement = (id: string) => {
		const element = document.getElementById(id);
		if (element) {
			window.location.hash = id;
			window.scrollTo({
				top: element.offsetTop - 100,
				behavior: 'smooth',
			});
		}
	};

	return (
		<Grid
			container
			justifyContent={'center'}
		>
			<Grid
				item
				xs={12}
				p={'0px 0px 30px'}
				display={'flex'}
				flexDirection={'column'}
				sx={{
					[breakpoints.down('lg')]: {
						p: '0px 26px 30px',
					},
				}}
			>
				<Box display={'flex'}>
					<Link
						href={getRelativeLink('/artykuly/')}
						height={'64px'}
						width={'64px'}
						ml={'-24px'}
						mb={'20px'}
					>
						<Button
							sx={{
								height: '64px',
								'& * path': {
									fill: `${palette.primary.main}`,
								},
							}}
						>
							<ArrowLeft />
						</Button>
					</Link>
				</Box>
				<Box
					width={'100%'}
					m={'0 auto'}
					sx={{
						[breakpoints.down('md')]: {
							margin: '0',
							width: '100%',
						},
					}}
				>
					{article.articleCategory && (
						<Typography
							variant={'body1'}
							mb={'8px'}
							lineHeight={'22px'}
							color={palette.secondary.main}
						>
							{article.articleCategory.map((c: any) => c.toUpperCase()).join(', ')}
						</Typography>
					)}
					{article.title && (
						<TitleWithWYSIWYGEditor
							header={article.title}
							description={article.articleShortDescription}
							headerFontSize={'32px'}
							headerFontWeight={'700'}
							headerLineHeight={'32.5px'}
						/>
					)}
					<Divider
						sx={{
							margin: '16px 0',
							backgroundColor: 'primary.main',
						}}
					/>
					<Box
						display={'flex'}
						justifyContent={'space-between'}
						sx={{
							[breakpoints.down('sm')]: {
								flexWrap: 'wrap',
								justifyContent: 'center',
								'& div': {
									flexBasis: '100%',
								},
							},
						}}
					>
						<Grid
							sx={{
								flexDirection: 'column',
							}}
						>
							{fixedDate !== '' ? <Typography variant={'body2'}>Data publikacji: {fixedDate}</Typography> : <Box />}
							{modifiedDate !== '' ? (
								<Typography
									variant={'body2'}
									mt={'2px'}
								>
									{'Data aktualizacji: ' + modifiedDate}
								</Typography>
							) : (
								<Box />
							)}
						</Grid>
						{article.socialMedia && (
							<Box
								display={'flex'}
								gap={'24px'}
								sx={{
									[breakpoints.down('sm')]: {
										marginTop: '12px',
										justifyContent: 'center',
									},
								}}
							>
								<Typography
									variant={'body2'}
									lineHeight={'19.5px'}
									sx={{
										transform: 'translateY(2px)',
										[breakpoints.down('sm')]: {
											display: 'none',
										},
									}}
								>
									Podziel się:
								</Typography>
								<Box
									width={'20px'}
									height={'20px'}
									display={'flex'}
									sx={{
										cursor: 'pointer',
										'&:hover *': {
											fill: palette.secondary.main,
										},
										'& svg': {
											mt: '5px',
											transform: 'scale(110%)',
										},
									}}
									onClick={handleClick}
								>
									<ShareIcon />
								</Box>
								<Box
									component={LinkedinShareButton}
									url={urlArticle}
									title={article.title}
									summary={article.articleShortDescription}
									source={urlArticle}
									sx={{
										display: 'flex',
										width: '20px',
										cursor: 'pointer',
										'&:hover *': {
											fill: palette.secondary.main,
										},
									}}
								>
									<LinkedInIcon />
								</Box>
								<Box
									component={TwitterShareButton}
									url={urlArticle}
									title={article.title}
									sx={{
										display: 'flex',
										width: '20px',
										cursor: 'pointer',
										'&:hover *': {
											fill: palette.secondary.main,
										},
									}}
								>
									<TwitterIcon />
								</Box>
								<Box
									component={FacebookShareButton}
									url={urlArticle}
									sx={{
										display: 'flex',
										width: '20px',
										cursor: 'pointer',
										'&:hover *': {
											fill: palette.secondary.main,
										},
									}}
								>
									<FacebookIcon />
								</Box>
							</Box>
						)}
					</Box>
				</Box>
				<Box
					component='img'
					pt={2}
					alt={article.articleImg.alt && article.articleImg.alt}
					src={article.articleImg.url}
				/>
				{article && article.tableOfContents && article.tableOfContents.length > 0 && (
					<Accordion
						defaultExpanded
						sx={{
							marginTop: '16px',
							border: '1px solid gray',
							display: 'flex',
							flexDirection: 'column',
							boxShadow: 'none',
							'&::before': {
								display: 'none',
							},
						}}
					>
						<AccordionSummary
							expandIcon={<ArrowDropDown />}
							aria-controls='panel1-content'
							id='panel1-header'
						>
							<Typography
								component={'span'}
								variant={'body1'}
								sx={{ fontWeight: 500 }}
							>
								Spis treści:{' '}
							</Typography>
						</AccordionSummary>
						<AccordionDetails
							sx={{
								display: 'flex',
								flexDirection: 'column',
								gap: '10px',
								padding: '10px 30px 30px 30px',
							}}
						>
							{article.tableOfContents.map((it: { id: string; title: string }, index: number) => {
								return (
									<Link
										key={index}
										href={`#${it.id}`}
										onClick={(e) => {
											e.preventDefault();
											scrollToElement(it.id);
										}}
									>
										<Typography
											variant={'body2'}
											sx={{ cursor: 'pointer' }}
										>
											{index + 1 + '. ' + it.title}
										</Typography>
									</Link>
								);
							})}
						</AccordionDetails>
					</Accordion>
				)}
			</Grid>
		</Grid>
	);
};

export default ArticleHeader;
