export const Arrow = ({color}:any) => {
	return (
		<svg
			width='16'
			height='16'
			viewBox='0 0 24 24'
			fill='none'
			xmlns='http://www.w3.org/2000/svg'>
			<path
				fillRule='evenodd'
				clipRule='evenodd'
				d='M21.0244 21.0244V2H22V22H2V21.0244H21.0244Z'
				fill={color}
			/>
			<path
				fillRule='evenodd'
				clipRule='evenodd'
				d='M3.56444 2.87458L21.8571 21.1673L21.1673 21.8571L2.87458 3.56444L3.56444 2.87458Z'
				fill={color}
			/>
		</svg>
	);
};