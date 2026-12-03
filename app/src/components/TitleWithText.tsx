import theme from '@/styles/theme';
import ButtonLine from '@/ui/icons/ButtonLine';
import { getRelativeLink } from '@/utils/string-tools';
import { Box, Divider, Link, styled, Typography } from '@mui/material';
import React from 'react';

type Props = {
	title: string;
	text: string;
	typeText: any;
	button: any;
};

const StyledButton = styled(Link)(({ theme }) => ({
	borderRadius: '40px',
	padding: '16px 24px',
	border: '1px',
	borderStyle: 'solid',
	borderColor: 'primary',
	textDecoration: 'none',
	display: 'inline-flex',
	justifyContent: 'center',
	alignItems: 'center',
	gap: '8px',
	fontSize: '16px',
	fontWeight: '500',
	textTransform: 'none',

	'&:hover': {
		backgroundColor: 'inherit',
		borderColor: theme.palette.secondary.main,
	},
}));

const TitleWithText = ({ title, text, typeText, button }: Props) => {
	return (
		<>
			{title ? (
				<Typography
					component={typeText}
					variant='h1'
					sx={{
						textTransform: 'uppercase',
						[theme.breakpoints.down('md')]: {
							fontSize: '32px',
						},
					}}
				>
					{title}
				</Typography>
			) : (
				''
			)}
			{text ? (
				<Box
					sx={{
						fontSize: '18px',
						fontWeight: 400,
						lineHeight: '22px',
					}}
					dangerouslySetInnerHTML={{
						__html: text,
					}}
				/>
			) : (
				''
			)}
			{button ? (
				<>
					<Divider
						sx={{
							margin: '40px 0 24px',
							borderBottomWidth: 2,
							backgroundColor: 'customColors.grey',
						}}
					/>
					<StyledButton
						href={getRelativeLink(button.url)}
						target={button.target}
					>
						<ButtonLine />
						{button.title}
					</StyledButton>
				</>
			) : (
				''
			)}
		</>
	);
};

export default TitleWithText;
