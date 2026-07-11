export interface PostProps {
    objects: PostObject[];
}

export interface PostObject {
    slug: string;
    title: string;

    metadata: {
        banner: {
            url: string;
        };
        button: {
            url: string;
            title: string;
        };
        description: {
            title: string;
            text: string;
            banner: {
                url: string;
            };
            button_active: boolean;
            button_title: string;
            button_url: string;
        };
    };
}
