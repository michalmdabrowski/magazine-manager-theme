import {useRouter} from "next/router"
import {useEffect, useState} from "react"
import {getPostById} from "@/web/content-api";
import ArticlePage from "@/pages/artykuly/[slug]";
import EventPage from "@/pages/wydarzenia/nadchodzace-wydarzenia/[subSlug]";
import PageBySlug from "@/pages/[slug]";

const PreviewPage = () => {
    const [content, setContent] = useState<any>();
    const router = useRouter()
    const queryParams = new URLSearchParams(router.asPath.split(/\?/)[1]);

    const postId = queryParams.get('postId')

    useEffect(() => {
        if (postId) {
            const id = Array.isArray(postId) ? postId[0] : postId;
            getPostById(id)
                .then((response) => {
                    setContent(response.data)
                })
                .catch((error) => console.log(error))
        }
    }, [])

    const getPage = (postType: string) => {
        switch (postType) {
            case 'article': return <ArticlePage page={{page: content, acf: content.acf}} adverts={[]}/>
            case 'events': return <EventPage page={{page: content, acf: content.acf}}/>
            case 'page': return <PageBySlug page={{page: content, acf: content.acf}}/>
            default: return <></>
        }
    }

    return <>{content && getPage(content.post_type)}</>
}

export default PreviewPage;