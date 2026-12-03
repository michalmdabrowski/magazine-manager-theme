import {
	Table,
	TableBody,
	TableCell,
	TableContainer,
	TableHead,
	TableRow,
	tableCellClasses,
	useTheme,
} from '@mui/material';

const ArticleTable = ({ content }: any) => {
	const { palette } = useTheme();
	const header = content?.table?.header?.length > 0 && content.table.header;
	const rows = content?.table?.body?.length > 0 && content.table.body;

	return (
		<TableContainer
			id={content.id}
			sx={{ padding: { xs: '40px 26px', lg: '40px 0' }, width: '100%', margin: '0 auto' }}
		>
			<Table
				sx={{
					minWidth: { xs: 400, md: 650 },
					[`& .${tableCellClasses.root}`]: {
						border: `1px solid ${palette.customColors.grey}`,
					},
				}}
				aria-label='simple table'
			>
				{header && (
					<TableHead sx={{ textTransform: 'uppercase' }}>
						<TableRow>
							{content.table.header.map((row: any, index: number) => (
								<TableCell
									key={index}
									align='center'
									sx={{ fontWeight: '600', lineHeight: '20.16px' }}
								>
									{row.c}
								</TableCell>
							))}
						</TableRow>
					</TableHead>
				)}
				<TableBody>
					{rows &&
						rows.map((row: any, index: number) => (
							<TableRow key={index}>
								{row.map((elem: any, i: number) => (
									<TableCell
										key={i}
										align='center'
										component='th'
										scope='row'
									>
										{row[i].c}
									</TableCell>
								))}
							</TableRow>
						))}
				</TableBody>
			</Table>
		</TableContainer>
	);
};

export default ArticleTable;
