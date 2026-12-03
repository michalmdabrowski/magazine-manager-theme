export class BlockedArticle {
	title: string;
	subtitle: string;
	text: string;
	image: any;

	constructor(title: string, subtitle: string, text: any, image: any) {
		this.title = title;
		this.subtitle = subtitle;
		this.text = text;
		this.image = image;
	}
}

export class Settings {
	header: string;
	contactAgreements: string[];
	contactHeader: string;
	contactPerson: any;
	contactEmail: string;
	copyright: string;
	copyright_2: string;
	copyrightLink: string;
	email: string;
	facebook: string;
	instagram: string;
	linkedin: string;
	nip: string;
	phone: string;
	regon: string;
	twitter: string;
	street: string;
	menu: any;
	logo: any;
	company: string;
	number: string;
	postCode: string;
	city: string;
	blockedArticle: BlockedArticle;
	subscriptionArticle: BlockedArticle;

	constructor(
		header: string,
		contactAgreements: string[],
		contactHeader: string,
		contactPerson: any,
		contactEmail: string,
		copyright: string,
		copyright_2: string,
		copyrightLink: string,
		email: string,
		facebook: string,
		instagram: string,
		linkedin: string,
		nip: string,
		phone: string,
		regon: string,
		twitter: string,
		street: string,
		menu: any,
		logo: any,
		company: string,
		number: string,
		postCode: string,
		city: string,
		blockedArticle: BlockedArticle,
		subscriptionArticle: BlockedArticle,
	) {
		this.header = header;
		this.contactAgreements = contactAgreements;
		this.contactHeader = contactHeader;
		this.contactPerson = contactPerson;
		this.contactEmail = contactEmail;
		this.copyright = copyright;
		this.copyright_2 = copyright_2;
		this.copyrightLink = copyrightLink;
		this.email = email;
		this.facebook = facebook;
		this.instagram = instagram;
		this.linkedin = linkedin;
		this.nip = nip;
		this.phone = phone;
		this.regon = regon;
		this.twitter = twitter;
		this.street = street;
		this.menu = menu;
		this.logo = logo;
		this.company = company;
		this.number = number;
		this.postCode = postCode;
		this.city = city;
		this.blockedArticle = blockedArticle;
		this.subscriptionArticle = subscriptionArticle;
	}

	public static fromApiResponse({ acf }: any) {
		const blockedArticle = new BlockedArticle(
			acf.blocked_title,
			acf.blocked_subtitle,
			acf.blocked_text,
			acf.blocked_image,
		);

		const subscriptionArticle = new BlockedArticle(
			acf.subscription_title,
			acf.subscription_subtitle,
			acf.subscription_text,
			acf.subscription_image,
		);

		return new Settings(
			acf.header,
			acf.contact_agreements ? acf.contact_agreements.map((a: any) => a.agreement) : [],
			acf.header_above_contacts,
			acf.contact_person,
			acf.contact_email,
			acf.copyright,
			acf.copyright_2,
			acf.copyright_link,
			acf.email,
			acf.facebook,
			acf.instagram,
			acf.linkedin,
			acf.nip,
			acf.phone,
			acf.regon,
			acf.twitter,
			acf.street,
			acf.menu_footer,
			acf.logo,
			acf.company,
			acf.number,
			acf.post_code,
			acf.city,
			blockedArticle,
			subscriptionArticle,
		);
	}
}

export default Settings;
