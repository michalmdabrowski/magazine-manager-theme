import Block from './Block';

class EventDetailedInfo {
	date: string;
	dateEnd: string;
	time: DetailedInfoTime;
	price: string;
	link: DetailedInfoLink;

	constructor(date: string, dateEnd: string, time: DetailedInfoTime, price: string, link: DetailedInfoLink) {
		this.date = date;
		this.dateEnd = dateEnd;
		this.time = time;
		this.price = price;
		this.link = link;
	}

	public static fromApiResponse(data: any) {
		return new EventDetailedInfo(
			data?.date,
			data?.date_end,
			DetailedInfoTime.fromApiResponse(data?.time),
			data?.price,
			DetailedInfoLink.fromApiResponse(data?.link),
		);
	}
}

class DetailedInfoTime {
	startHour: string;
	untilHour: string;

	constructor(start_hour: string, until_hour: string) {
		this.startHour = start_hour;
		this.untilHour = until_hour;
	}

	public static fromApiResponse(data: any) {
		return new DetailedInfoTime(data?.start_hour, data?.until_hour);
	}
}

class DetailedInfoLink {
	title: string;
	url: string;
	target: string;

	constructor(title: string, url: string, target: string) {
		this.title = title;
		this.url = url;
		this.target = target;
	}

	public static fromApiResponse(data: any) {
		return new DetailedInfoLink(data?.title, data?.url, data?.target);
	}
}

class BannerPlace {
	bannerStreet: string;
	bannerStreetNumber: string;
	bannerTown: string;
	bannerZipCode: string;

	constructor(banner_street: string, banner_street_number: string, banner_town: string, banner_zip_code: string) {
		this.bannerStreet = banner_street;
		this.bannerStreetNumber = banner_street_number;
		this.bannerTown = banner_town;
		this.bannerZipCode = banner_zip_code;
	}

	public static fromApiResponse(data: any) {
		return new BannerPlace(data?.banner_street, data?.banner_street_number, data?.banner_town, data?.banner_zip_code);
	}
}

class Event {
	title: string;
	detailedInfo: EventDetailedInfo;
	bannerPlace: BannerPlace;
	bannerRemote: string;
	image: string;
	opacity: string;
	blur: string;
	button: object;
	upperMenuFontSize: string;
	upperMenuBgColor: string;
	upperMenuFontWeight: string;
	blocks: Block[];
	jsonLd: string;
	meta: any;

	constructor(
		title: string,
		detailed_info: EventDetailedInfo,
		banner_place: BannerPlace,
		banner_remote: string,
		img: string,
		opacity: string,
		blur: string,
		button: object,
		upper_menu_font_size: string,
		bg_menu_color: string,
		upper_menu_font_weight: string,
		blocks: Block[],
		jsonLd: string,
		meta: any,
	) {
		this.title = title;
		this.detailedInfo = detailed_info;
		this.bannerPlace = banner_place;
		this.bannerRemote = banner_remote;
		this.image = img;
		this.opacity = opacity;
		this.blur = blur;
		this.button = button;
		this.upperMenuFontSize = upper_menu_font_size;
		this.upperMenuBgColor = bg_menu_color;
		this.upperMenuFontWeight = upper_menu_font_weight;
		this.blocks = blocks;
		this.jsonLd = jsonLd;
		this.meta = meta;
	}

	public static fromApiResponse(data: any) {
		return new Event(
			data?.page?.post_title,
			EventDetailedInfo.fromApiResponse(data?.acf?.detailed_info),
			BannerPlace.fromApiResponse(data?.acf?.banner_place),
			data?.acf?.banner_remote,
			data?.acf?.img.url,
			data?.acf?.image_opacity,
			data?.acf?.blur,
			data?.acf?.button,
			data?.acf?.upper_menu_font_size,
			data?.acf?.bg_menu_color,
			data?.acf?.upper_menu_font_weight,
			data?.acf?.blocks ? data.acf.blocks.map((block: any) => new Block(block.acf_fc_layout, block)) : [],
			data?.acf?.schema_json ? data?.acf?.schema_json : '',
			data?.acf?.meta ? data?.acf?.meta : '',
		);
	}
}

export default Event;
