import { Button, styled, useTheme } from '@mui/material';
import { Line } from '@/ui/icons/Line';
import { WhiteLine } from '@/ui/icons/WhiteLine';

const StyledButton = styled(Button)(({ theme }) => ({
	borderRadius: '40px',
	lineHeight: '20px',
	fontSize: '15px',
	textAlign: 'center',
	textTransform: 'none',
	padding: '10px 15px',
	minWidth: '174px',
	'&:hover': {
		backgroundColor: 'transparent',
		borderColor: theme.palette.orange.main,
	},
}));

type Prop = {
	title: string;
	color: string;
	borderColor: string;
	type?: 'submit' | 'reset' | 'button';
	onClick?: any;
	backgroundColor?: string;
	padding?: string;
	bgColorHover?: string;
	styles?: any;
};

const MainButton = ({
	title,
	color,
	borderColor,
	type,
	onClick,
	backgroundColor,
	padding,
	bgColorHover,
	styles,
}: Prop) => {
	const { typography, palette } = useTheme();
	return (
		<StyledButton
			variant='outlined'
			onClick={onClick}
			type={type}
			sx={{
				fontWeight: typography.h2.fontWeight,
				fontFamily: typography.h2.fontFamily,
				color: { color },
				borderColor: { borderColor },
				backgroundColor: { backgroundColor },
				padding: { padding },
				'&:hover': { backgroundColor: bgColorHover },
				...styles,
			}}
		>
			{color === palette.primary.main ? <Line /> : <WhiteLine />}
			&nbsp;{title}
		</StyledButton>
	);
};

export default MainButton;
