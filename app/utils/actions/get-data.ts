import { HomeObject } from "../home.type";
import { PostObject, PostProps } from "../post.type";

export async function getDataHome() {
    const query = encodeURIComponent(JSON.stringify({ type: "homes" }));
    const url = `${process.env.NEXT_PUBLIC_API_URL}/objects?pretty=true&query=${query}&limit=1&skip=0&read_key=${process.env.READ_KEY}&depth=1&props=slug,title,metadata`;

    const res = await fetch(url, { next: { revalidate: 120 } });

    if (!res.ok) {
        throw new Error(`Erro ao buscar dados da home (${res.status})`);
    }

    const data = await res.json();
    const object = data.objects?.[0] as HomeObject | undefined;

    if (!object) {
        throw new Error("Nenhum objeto home encontrado");
    }

    return object;
}

export async function getSubmenu() {
    try {
        const url = `${process.env.NEXT_PUBLIC_API_URL}/objects?pretty=true&query=%7B%22type%22%3A%22pages%22%7D&limit=10&skip=0&read_key=${process.env.READ_KEY}&depth=1&props=slug%2Ctitle&sort=-order`;
        const res = await fetch(url, { next: { revalidate: 120 } });

        if (!res.ok) {
            throw new Error("Failed to fetch menu data");
        }

        return res.json();
    } catch {
        throw new Error("Erro ao buscar submenu");
    }
}

export async function getItemBySlug(itemSlug: string): Promise<PostObject> {
    const baseUrl = `${process.env.NEXT_PUBLIC_API_URL}/objects`;

    const queryParams = new URLSearchParams({
        pretty: "true",
        query: JSON.stringify({
            slug: itemSlug
        }),
        props: "slug,title,content,metadata",
        limit: "1",
        skip: "0",
        depth: "1",
        read_key: process.env.READ_KEY as string || "",
    });

    const url = `${baseUrl}?${queryParams.toString()}`;

    try {
        const res = await fetch(url, { next: { revalidate: 120 } });

        if (!res.ok) {
            throw new Error("Failed to fetch item data");
        }

        const data = (await res.json()) as PostProps;
        const post = data.objects?.[0];

        if (!post) {
            throw new Error("Nenhum objeto encontrado para este slug");
        }

        return post;
    } catch (error) {
        console.error("Erro ao buscar item pelo slug:", error);
        throw new Error("Erro ao buscar item pelo slug");
    }
}