import { getRelativeLink, stripUrl } from '@/utils/string-tools';

class PopUp {
	id: number;
	image: any;
	link: any;
	popupShowOption: string;
	popupSelectedPages: any;
	popupMode: string;
	popupInterval: number;
	popupDelay: number;
	nextTimestamp: number;

	constructor(
		id: number,
		image: string,
		link: string,
		popupShowOption: string,
		popupSelectedPages: any,
		popupMode: string,
		popupInterval: number,
		popupDelay: number,
		nextTimestamp: number,
	) {
		this.id = id;
		this.image = image;
		this.link = link;
		this.popupShowOption = popupShowOption;
		this.popupSelectedPages = popupSelectedPages;
		this.popupMode = popupMode;
		this.popupInterval = popupInterval;
		this.popupDelay = popupDelay;
		this.nextTimestamp = nextTimestamp;
	}

	public static fromApiResponse(data: any) {
		return new PopUp(
			data?.ID ? data.ID : 0,
			data.popup_image ? data?.popup_image?.url : '',
			data.popup_link ? data.popup_link : {},
			data.popup_show_option ? data.popup_show_option : '',
			data.popup_selected_pages ? data?.popup_selected_pages.map((p: any) => stripUrl(getRelativeLink(p))) : [],
			data.popup_mode ? data.popup_mode : '',
			!isNaN(Number(data.popup_interval)) ? Number(data.popup_interval) : 0,
			!isNaN(Number(data.popup_delay)) ? Number(data.popup_delay) : 0,
			Date.now() + (!isNaN(Number(data.popup_delay)) ? Number(data.popup_delay) * 1000 : 0),
		);
	}
}

export default PopUp;
