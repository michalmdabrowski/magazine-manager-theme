import { getRelativeLink } from '../utils/string-tools';

export class MenuItem {
	title: string;
	url: string;
	event: any;
	article: any;
	magazine: any;
	subMenu: MenuItem[] | undefined;

	constructor(title: string, url: string, event?: any, article?: any, magazine?: any, subMenu?: MenuItem[]) {
		this.title = title;
		this.url = url;
		this.event = event;
		this.article = article;
		this.magazine = magazine;
		this.subMenu = subMenu;
	}
}

class Menu {
	menuItems: MenuItem[];
	logoWhite: any;
	logoDark: any;
	link: any;

	constructor(menuItems: MenuItem[], logoWhite: {}, logoDark: {}, link: {}) {
		this.menuItems = menuItems;
		this.logoWhite = logoWhite;
		this.logoDark = logoDark;
		this.link = link;
	}

	public static fromApiResponse(data: any) {
		const mainMenu = data[0]?.menu
			.filter((item: any) => item.menu.menu_item_parent == 0)
			.sort((a: any, b: any) => a.menu_order - b.menu_order);
		const menu = mainMenu.map((mainItem: any) => {
			const subMenus = data[0]?.menu
				.filter((item: any) => item.menu.menu_item_parent == mainItem.menu.ID)
				.sort((a: any, b: any) => a.menu_order - b.menu_order)
				.map((item: any) => new MenuItem(item.menu.title, getRelativeLink(item.menu.url)));
			return new MenuItem(
				mainItem.menu.title,
				getRelativeLink(mainItem.menu.url),
				mainItem.event,
				mainItem.article,
				mainItem.magazine,
				subMenus,
			);
		});
		const logoWhite = data[0].logoWhite;
		const logoDark = data[0].logoDark;
		const link = data[0].link;
		return new Menu(menu, logoWhite, logoDark, link);
	}
}

export default Menu;
