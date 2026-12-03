import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';

type Props = {
	content: any;
};

const Code = ({ content }: Props) => {
	const router = useRouter();

	useEffect(() => {
		if (content.code_html && content.code_js) {
			const widget = document.querySelector('#widget');
			const script = document.createElement('script');

			script.innerHTML = content.code_js;
			script.type = 'text/javascript';

			// @ts-ignore
			widget.appendChild(script);

			return () => {
				// @ts-ignore
				widget.removeChild(script);
			};
		}
	}, [router.asPath]);

	return (
		content.code_html &&
		content.code_js && (
			<>
				<div
					id={'widget'}
					dangerouslySetInnerHTML={{
						__html: content.code_html,
					}}
				></div>
			</>
		)
	);
};

export default Code;
