import { NextSeo } from 'next-seo';

const SEO = ({ title, description, url, image }) => {
    return (
        <NextSeo
            title={title}
            description={description}
            canonical={url}
            openGraph={{
                url: url,
                title: title,
                description: description,
                images: [
                    {
                        url: image,
                        alt: title,
                    },
                ],
                site_name: 'Nattawan Boonrod Portfolio',
            }}
            twitter={{
                handle: '@yourtwitterhandle',
                site: '@yoursite',
                cardType: 'summary_large_image',
            }}
        />
    );
};

export default SEO;