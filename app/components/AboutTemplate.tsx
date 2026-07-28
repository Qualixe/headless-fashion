import {RichText} from '@shopify/hydrogen';


export function AboutTemplate({content}: {content: any}) {
  const getField = (key: string) =>
    content.fields.find((f: any) => f.key === key)?.value ?? '';

  const imageField = content.fields.find((f: any) => f.key === 'image');
  const heading = getField('heading');
  const storyRaw = getField('story');
  const image = imageField?.reference?.image;


  // Rich text field JSON structure theke plain text ber kora
  const story = parseRichText(storyRaw);

  return (
    <section className="px-6 py-20 bg-gray-50">
        <div className="px-2 md:px-6 md:py-16 py-8 max-w-4xl mx-auto">
          <h1 className="text-4xl !mt-0 font-semibold text-left mb-10">{heading}</h1>

          {image && (
            <div className="aspect-[16/9] overflow-hidden bg-gray-100 mb-10">
              <img
                src={image.url}
                alt={image.altText || heading}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <div className="prose max-w-none text-gray-700 leading-relaxed">
            <RichText data={storyRaw} />
          </div>
        </div>
    </section>
    
  );
}

function parseRichText(raw: string): string[] {
  if (!raw) return [];

  try {
    const parsed = JSON.parse(raw);
    const paragraphs: string[] = [];

    parsed.children?.forEach((child: any) => {
      if (child.type === 'paragraph') {
        const text = child.children
          ?.map((c: any) => c.value || '')
          .join('');
        if (text) paragraphs.push(text);
      }
    });

    return paragraphs;
  } catch {
    // JSON parse fail korle, plain text hisebe treat koro (fallback)
    return raw.split('\n\n').filter(Boolean);
  }
}