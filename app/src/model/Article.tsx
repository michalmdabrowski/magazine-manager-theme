import Block from './Block';

class Avatar {
	alt: string;
	url: string;

	constructor(alt: string, url: string) {
		this.alt = alt;
		this.url = url;
	}

	public static fromApiResponse(data: any) {
		return new Avatar(data?.alt, data?.url);
	}
}
export class Author {
	authorName: string;
	authorSurname: string;
	authorRole: string;
	authorCompany: string;
	authorBio: string;
	authorAvatar: Avatar;
	socialMedia: any;

	constructor(
		author_name: string,
		author_surname: string,
		author_role: string,
		author_company: string,
		author_bio: string,
		author_avatar: Avatar,
		social_media: any,
	) {
		this.authorName = author_name;
		this.authorSurname = author_surname;
		this.authorRole = author_role;
		this.authorCompany = author_company;
		this.authorBio = author_bio;
		this.authorAvatar = author_avatar;
		this.socialMedia = social_media;
	}

	public static fromApiResponse(data: any) {
		return new Author(
			data?.author_name,
			data?.author_surname,
			data?.author_role,
			data?.author_company,
			data?.author_bio,
			Avatar.fromApiResponse(data?.author_avatar),
			data?.social_media,
		);
	}
}

class Article {
	title: string;
	slug: string;
	articleAccess: string;
	articleLogIn: object;
	articleSubscription: object;
	articleDate: string;
	articleCategory: string;
	articleShortDescription: string;
	socialMedia: boolean;
	articleImg: any;
	suggestedArticles: any;
	authors: Author;
	blocks: Block[];
	jsonLd: string;
	meta: any;
	modifiedDate: string;
	tableOfContents: [];

	constructor(
		title: string,
		slug: string,
		article_access: string,
		article_log_in: object,
		article_subscription: object,
		article_date: string,
		article_category: string,
		article_short_description: string,
		social_media: boolean,
		article_img: string,
		suggested_articles: any,
		authors: Author,
		blocks: Block[],
		schema_json: string,
		meta: any,
		modified_date: string,
		table_of_contents: [],
	) {
		this.title = title;
		this.slug = slug;
		this.articleAccess = article_access;
		this.articleLogIn = article_log_in;
		this.articleSubscription = article_subscription;
		this.articleDate = article_date;
		this.articleCategory = article_category;
		this.articleShortDescription = article_short_description;
		this.socialMedia = social_media;
		this.articleImg = article_img;
		this.suggestedArticles = suggested_articles;
		this.authors = authors;
		this.blocks = blocks;
		this.jsonLd = schema_json;
		this.meta = meta;
		this.modifiedDate = modified_date;
		this.tableOfContents = table_of_contents;
	}

	public static fromApiResponse(data: any) {
		return new Article(
			data?.page?.post_title,
			data?.page?.post_name,
			data?.acf?.article_access,
			data?.acf?.article_log_in,
			data?.acf?.article_subscription,
			data?.acf?.article_date,
			data?.acf?.article_category,
			data?.acf?.article_short_description,
			data?.acf?.social_media,
			data?.acf?.article_img,
			data?.acf?.suggested_articles_settings,
			(data?.authors && data?.authors.map((author: any) => Author.fromApiResponse(author))) ||
				(data?.page?.authors && data?.page?.authors.map((author: any) => Author.fromApiResponse(author))),
			data?.acf?.blocks ? data.acf.blocks.map((block: any) => new Block(block.acf_fc_layout, block)) : [],
			data?.acf?.schema_json ? data?.acf?.schema_json : '',
			data?.acf?.meta ? data?.acf?.meta : '',
			data?.page?.post_modified ? data?.page?.post_modified : '',
			data?.acf?.table_of_contents ? data?.acf?.table_of_contents : [],
		);
	}
}

export default Article;
