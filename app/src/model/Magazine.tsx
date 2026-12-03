import Block from './Block';

class Magazine {
	title: string;
	slug: string;
	magazineAccess: string;
	magazineHeader: object;
	magazineTitle: string;
	magazineVersion: object;
	blocks: Block[];
	jsonLd: string;
	meta: any;

	constructor(
		title: string,
		slug: string,
		magazine_access: string,
		magazine_header: object,
		magazine_title: string,
		magazine_version: object,
		blocks: Block[],
		jsonLd: string,
		meta: any,
	) {
		this.title = title;
		this.slug = slug;
		this.magazineAccess = magazine_access;
		this.magazineHeader = magazine_header;
		this.magazineTitle = magazine_title;
		this.magazineVersion = magazine_version;
		this.blocks = blocks;
		this.jsonLd = jsonLd;
		this.meta = meta;
	}

	public static fromApiResponse(data: any) {
		return new Magazine(
			data?.page?.post_title,
			data?.page?.post_name,
			data?.acf?.magazine_access,
			data?.acf?.magazine_header,
			data?.acf?.magazine_title,
			data?.acf?.magazine_version,
			data?.acf?.blocks ? data.acf.blocks.map((block: any) => new Block(block.acf_fc_layout, block)) : [],
			data?.acf?.schema_json ? data?.acf?.schema_json : '',
			data?.acf?.meta ? data?.acf?.meta : '',
		);
	}
}

export default Magazine;
