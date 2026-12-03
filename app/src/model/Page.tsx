import Block from './Block';

class Page {
	title: string;
	blocks: Block[];
	thumbnail?: string;
	description?: string;
	slug?: string;
	jsonLd?: string;
	meta?: any;

	constructor(
		title: string,
		blocks: Block[],
		thumbnail?: string,
		description?: string,
		slug?: string,
		jsonLd?: string,
		meta?: any,
	) {
		this.title = title;
		this.blocks = blocks;
		this.thumbnail = thumbnail;
		this.description = description;
		this.slug = slug;
		this.jsonLd = jsonLd;
		this.meta = meta;
	}

	public static fromApiResponse(data: any) {
		let blocks = [];
		if (data?.acf?.blocks) {
			blocks = data.acf.blocks.map((block: any) => new Block(block.acf_fc_layout, block));
		}
		return new Page(
			data.page?.post_title,
			blocks,
			data?.thumbnail,
			data.page?.post_excerpt,
			data.page?.post_name,
			data?.acf?.schema_json ? data?.acf?.schema_json : '',
			data?.acf?.meta ? data?.acf?.meta : '',
		);
	}
}

export default Page;
