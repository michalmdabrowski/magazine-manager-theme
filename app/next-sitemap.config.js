/** @type {import('next-sitemap').IConfig} */

const siteUrl = process.env.NEXT_APP_DOMAIN;

module.exports = {
	siteUrl,
	generateRobotsTxt: true,
	exclude: [
		'/potwierdzenie-zamowienia',
		'/preview',
		'/profil',
		'/resetowanie-hasla',
		'/weryfikacja-konta',
		'/wyszukiwanie',
		'/zamowienie',
		'/404',
		'/server-sitemap.xml',
		'/o-czasopismie/prenumerata-easy',
	],
	robotsTxtOptions: {
		policies: [
			{
				userAgent: '*',
				disallow: [
					'/potwierdzenie-zamowienia',
					'/preview',
					'/profil',
					'/resetowanie-hasla',
					'/weryfikacja-konta',
					'/wyszukiwanie',
					'/zamowienie',
					'/404',
					'/o-czasopismie/prenumerata-easy',
				],
			},
			{ userAgent: '*', allow: '/' },
		],
		additionalSitemaps: [`${siteUrl}/server-sitemap.xml`],
	},
};
