export const Padlock = ({color}:any) => {
	return (
		<svg
			width='23'
			height='24'
			viewBox='0 0 23 24'
			fill='none'
			xmlns='http://www.w3.org/2000/svg'>
			<path
				fillRule='evenodd'
				clipRule='evenodd'
				d='M5.07143 10.75C4.4797 10.75 4.00001 11.2833 4.00001 11.875L4 20.9286C4 21.5203 4.4797 22 5.07143 22H17.9286C18.5203 22 19 21.5203 19 20.9286V11.875C19 11.2833 18.5203 10.75 17.9286 10.75H5.07143Z'
				fill={color}
			/>
			<path
				fillRule='evenodd'
				clipRule='evenodd'
				d='M15.25 18.25V7C15.25 4.92893 13.5711 3.25 11.5 3.25C9.42893 3.25 7.75 4.92893 7.75 7V18.25H15.25ZM11.5 2C8.73858 2 6.5 4.23858 6.5 7V19.5H16.5V7C16.5 4.23858 14.2614 2 11.5 2Z'
				fill={color}
			/>
		</svg>
	);
};