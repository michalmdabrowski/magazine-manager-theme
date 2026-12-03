export const Calendar = ({color='black'}:any) => {
	return (
		<svg
			width='24'
			height='24'
			viewBox='0 0 24 24'
			fill='none'
			xmlns='http://www.w3.org/2000/svg'>
			<path
				fillRule='evenodd'
				clipRule='evenodd'
				d='M4 4.11111H20V7.44444H4V4.11111ZM3 8.55556V7.44444V3H21V7.44444V8.55556V20.7778H3V8.55556ZM20 8.55556V19.6667H4V8.55556H20ZM6 11H8V13H6V11ZM8 15.4445H6V17.4445H8V15.4445ZM11 11H13V13H11V11ZM13 15.4445H11V17.4445H13V15.4445ZM16 11H18V13H16V11ZM18 15.4445H16V17.4445H18V15.4445Z'
				fill={color}
			/>
		</svg>
	);
};
