import type { NextApiRequest, NextApiResponse } from 'next'

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
): Promise<void> {
    console.time('Rebuild time')
    const { path, token } = req.query


    if ((token as string) !== process.env.NEXT_REVALIDATE_TOKEN) {
        return res.status(401).json({message: "Invalid token"})
    } else if ((path as string).length === 0) {
        return res.status(401).json({message: "Path is required"})
    }

    try {
        await res.revalidate(path as string)
        console.log('Page rebuilt: ' + path)
    } catch (err: any) {
        if(err.message.includes('Invalid response 404'))
        {
            console.log('Page not found: ' + path)
            return res.status(404).send("No page found with slug: " + path)
        } else {
            console.log('Page rebuilt error: ' + path)
            return res.status(500).send("Error revalidating page")
        }
    } finally {
        console.timeEnd('Rebuild time')
    }

    return res.status(200).json({
        revalidated: true,
        message: `Path ${path} revalidated successfully`
    })
}
