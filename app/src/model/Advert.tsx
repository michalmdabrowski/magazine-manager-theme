class Advert {
    id: number;
    link: string;
    imageUrl: string;

    constructor(id: number, link: string, imageUrl: string) {
        this.id = id;
        this.link = link;
        this.imageUrl = imageUrl;
    }

    public static fromApiResponse(res: any){
        return new Advert(
            res.ID,
            res.acf?.advert_link ? res.acf?.advert_link : '',
            res.acf?.advert_image ? res.acf?.advert_image : ''
        )
    }
}

export default Advert;