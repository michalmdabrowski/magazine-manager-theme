const SearchIcon = (color?: any) => {
	return (
		<svg
			width='22'
			height='24'
			viewBox='0 0 22 22'
			fill='none'
			xmlns='http://www.w3.org/2000/svg'
		>
			<path
				fillRule='evenodd'
				clipRule='evenodd'
				d='M7.31234 13.2809C10.7295 13.2809 13.4997 10.5556 13.4997 7.19382C13.4997 3.83202 10.7295 1.10674 7.31234 1.10674C3.89515 1.10674 1.12497 3.83202 1.12497 7.19382C1.12497 10.5556 3.89515 13.2809 7.31234 13.2809ZM7.31234 14.3876C11.3508 14.3876 14.6247 11.1669 14.6247 7.19382C14.6247 3.22078 11.3508 0 7.31234 0C3.27384 0 0 3.22078 0 7.19382C0 11.1669 3.27384 14.3876 7.31234 14.3876Z'
				fill={color.color ? color.color : '#FAFAFA'}
			/>
			<path
				fillRule='evenodd'
				clipRule='evenodd'
				d='M19.2045 20L11.2497 12.1742L12.0452 11.3916L20 19.2174L19.2045 20Z'
				fill={color.color ? color.color : '#FAFAFA'}
			/>
		</svg>
	);
};

export default SearchIcon;
