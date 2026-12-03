export const scrollToId = (id: string, options?: any) => {
	const element = document.getElementById(id);
	if (element) {
		element.scrollIntoView({ behavior: 'smooth', block: 'center', ...options });
	}
};
