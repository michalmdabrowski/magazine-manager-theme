import React, { useEffect } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';

export const FacebookPixel: React.FC = () => {
	const pathname = usePathname();
	const searchParams = useSearchParams();

	useEffect(() => {
		if (process.env.NEXT_PUBLIC_APP_PIXEL) {
			const id = process.env.NEXT_PUBLIC_APP_PIXEL;
			import('react-facebook-pixel')
				.then((x) => x.default)
				.then((ReactPixel) => {
					ReactPixel.init(id);
					ReactPixel.pageView();
				});
		}
	}, [pathname, searchParams]);

	return null;
};
