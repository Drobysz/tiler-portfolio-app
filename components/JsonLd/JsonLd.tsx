export const JsonLd = ({ data }: { data: object }) => {
    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
                // "<" is escaped so the data cannot close the script tag
                __html: JSON.stringify(data).replace(/</g, "\\u003c"),
            }}
        />
    );
};
