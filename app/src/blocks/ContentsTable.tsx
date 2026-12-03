import React, { useContext } from 'react';
import { Box, useTheme, Typography, Link, List, ListItem } from '@mui/material';
import { getRelativeLink } from '@/utils/string-tools';
import { Padlock } from '@/ui/icons/Padlock';
import AuthContext from '@/store/auth-context';
import { OpenPadlock } from '@/ui/icons/OpenPadlock';

type MagazineAuthorProps = {
	article: any;
};
const MagazineAuthor = ({ article }: MagazineAuthorProps) => {
	const { palette, typography } = useTheme();
	const { token, subscription } = useContext(AuthContext);

	const getPadlock = () => {
		if (article.magazine_checkbox.includes('loggedin')) {
			return !!token ? <OpenPadlock color={palette.primary.main} /> : <Padlock color={palette.primary.main} />;
		}
		if (article.magazine_checkbox.includes('subscribers')) {
			return !!subscription ? <OpenPadlock color={palette.orange.main} /> : <Padlock color={palette.orange.main} />;
		}
	};

	const addCommaToEndIfNeeded = (input: string) => {
		const specialCharacterPattern = /[!@#$%^&*()\[\]{}|\\;:'"<>./?]/;
		const lastChar = input.slice(-1);

		if (!specialCharacterPattern.test(input.slice(-1)) && lastChar !== ',' && lastChar !== '?' && lastChar !== '!') {
			return input + ',';
		}
		return input;
	};

	return (
		<Box
			mx={0}
			fontSize={typography.subtitle2.fontSize}
			lineHeight={'19.5px'}
			textAlign={typography.h6.textAlign}
			fontFamily={typography.subtitle2.fontFamily}
			fontWeight={typography.subtitle1.fontWeight}
		>
			{`${addCommaToEndIfNeeded(article.magazine_contents_title)}`}
			<Box
				position='relative'
				component='span'
				sx={{
					fontStyle: 'italic',
					fontWeight: typography.subtitle2.fontWeight,
					paddingLeft: '5px',
				}}
			>
				{` ${article.magazine_author} `}
			</Box>
			<Box
				position='absolute'
				display='inline'
				px={1}
				sx={{ top: 'auto' }}
			>
				{getPadlock()}
			</Box>
		</Box>
	);
};

const ContentsTable = ({ content }: any) => {
	const { typography } = useTheme();
	const typeText = content?.type ? content?.type : 'h1';

	return (
		<>
			{content?.contents_table_magazine && (
				<Box
					sx={{
						padding: {
							xs: '64px 25px 40px',
							sm: '64px 30px 40px',
							lg: '64px 8% 40px',
						},
					}}
				>
					<Typography
						component={typeText}
						variant='h1'
						mb='48px'
						textTransform={typography.h4.textTransform}
					>
						spis treści
					</Typography>
					{content.contents_table_magazine.map((item: any, index: number) => (
						<Box
							pb='48px'
							key={index}
						>
							<Typography
								fontSize={typography.h4.fontSize}
								lineHeight={'24.4px'}
								textTransform={typography.h4.textTransform}
								textAlign={typography.h4.textAlign}
								fontFamily={typography.h4.fontFamily}
								fontWeight={typography.h4.fontWeight}
							>
								{item.magazine_section_title}
							</Typography>
							<List
								sx={{
									listStyleType: 'auto',
									pl: 3,
									width: { sm: '80%', md: '70%', lg: '53%' },
								}}
							>
								{item.magazine_contents_section &&
									item.magazine_contents_section.length > 0 &&
									item.magazine_contents_section.map((art: any, index: number) => (
										<ListItem
											key={index}
											sx={{
												display: 'list-item',
												paddingLeft: '0',
											}}
										>
											{art.magazine_link.url ? (
												<Link
													href={getRelativeLink(art.magazine_link.url)}
													sx={{
														display: 'inline-flex',
														textDecoration: 'none',
													}}
												>
													<MagazineAuthor article={art} />
												</Link>
											) : (
												<MagazineAuthor article={art} />
											)}
										</ListItem>
									))}
							</List>
						</Box>
					))}
				</Box>
			)}
		</>
	);
};

export default ContentsTable;
