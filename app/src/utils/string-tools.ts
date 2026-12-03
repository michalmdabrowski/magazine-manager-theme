import DOMPurify from 'isomorphic-dompurify';

export const getRelativeLink = (url: string | undefined): string => {
	const appUrl = process.env.NEXT_PUBLIC_API_CMS ? process.env.NEXT_PUBLIC_API_CMS : '';
	return url ? url.replace(appUrl, '') : '';
};

export const stripUrl = (url: string) => {
	url = url.toLowerCase();
	if (url.endsWith('/')) {
		url = url.slice(0, -1);
	}
	return url.split('#')[0];
};

export const getEventLink = (slug: string, isArchived: boolean) => {
	if (isArchived) {
		return getRelativeLink(`/wydarzenia/archiwalne-wydarzenia/${slug}`);
	} else {
		return getRelativeLink(`/wydarzenia/nadchodzace-wydarzenia/${slug}`);
	}
};

export const getMagazineLink = (url: string) => {
	const slugPrev = getRelativeLink(url);
	const slug = slugPrev.replace('/czasopismo/', '');
	return getRelativeLink(`/o-czasopismie/wszystkie-wydania/${slug}`);
};

export const cleanUpHtml = (content: string, config?: DOMPurify.Config): string => {
	return `${DOMPurify.sanitize(content, { ...{ ADD_ATTR: ['target'] }, ...config })}`;
};

export const removeHTMLTags = (htmlString: string) => {
	const sanitizedString = DOMPurify.sanitize(htmlString);

	const stringWithoutTags = sanitizedString.replace(/<\/?[^>]+(>|$)/g, '');

	return stringWithoutTags.length > 150 ? shortText(stringWithoutTags, 150) : stringWithoutTags;
};

export const shortText = (text: string, maxLength: number) => {
	return text.length > maxLength ? text.slice(0, maxLength) + '...' : text;
};
