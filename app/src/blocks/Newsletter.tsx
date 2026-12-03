import NewsletterSmart from '@/components/Forms/NewsletterSmart';
import NewsletterDefault from '@/components/Forms/NewsletterDefault';

type Props = {
	content: any;
	isArticle?: boolean;
};

const Newsletter = ({ content, isArticle = false }: Props) => {
	const appName = process.env.NEXT_PUBLIC_APP_NAME ? process.env.NEXT_PUBLIC_APP_NAME : '';

	const isSmart = appName.toLowerCase() === 'smart business';

	return isSmart ? (
		<NewsletterSmart
			content={content}
			isArticle={isArticle}
		/>
	) : (
		<NewsletterDefault
			content={content}
			isArticle={isArticle}
		/>
	);
};

export default Newsletter;
