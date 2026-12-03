class UserMaterial {
    name: string;
    url: string;
    type: string;


    constructor(name: string, url: string, type: string) {
        this.name = name;
        this.url = url;
        this.type = type;
    }

    public static fromApiResponse(data: any) {
        return new UserMaterial(
            data.user_materials_name,
            data.user_materials_type === 'link' ? data.user_materials_link : data.user_materials_file,
            data.user_materials_type
        )
    }
}

export default UserMaterial;