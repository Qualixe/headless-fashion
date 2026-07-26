
import {useState, useEffect} from 'react';
import {Link} from 'react-router';

type HeroSlideData = {
  id: string;
  fields: {
    key: string;
    value: string | null;
    reference?: {
      image?: {
        url: string;
        altText: string | null;
        width: number;
        height: number; 
      };
    };
  }[];
};

function parseHeroSlide(slide: HeroSlideData) {
  const getField = (key: string) =>
    slide.fields.find((f) => f.key === key)?.value ?? '';

  const imageField = slide.fields.find((f) => f.key === 'image');

  return {
    id: slide.id,
    heading: getField('heading'),
    subheading: getField('sub_heading'),
    buttonText: getField('button_text'),
    buttonLink: getField('button_link'),
    image: imageField?.reference?.image,
  };
}

export function HeroSlider({slides}: {slides: HeroSlideData[]}) {
  const parsedSlides = slides.map(parseHeroSlide);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (parsedSlides.length <= 1) return;

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % parsedSlides.length);
    }, 5000); // প্রতি ৫ সেকেন্ডে slide change হবে

    return () => clearInterval(interval);
  }, [parsedSlides.length]);

  if (!parsedSlides || parsedSlides.length === 0) return null;

  return (
    <section className="relative w-full h-[70vh] overflow-hidden">
      {parsedSlides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 flex items-center justify-center text-center transition-opacity duration-1000 ${
            index === activeIndex ? 'opacity-100 z-1' : 'opacity-0 z-0'
          }`}
        >
          {slide.image && (
            <img
              src={slide.image.url}
              alt={slide.image.altText || slide.heading}
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
          <div className="relative z-10 bg-black/30 w-full h-full flex flex-col items-center justify-center text-white px-4">
            <h1 className="text-4xl md:text-5xl font-semibold !mb-2">
              {slide.heading}
            </h1>
            <p className="text-lg !mb-6">{slide.subheading}</p>
            {slide.buttonText && (
              <Link
                to={slide.buttonLink || '/'}
                className="bg-white text-black px-6 py-3 uppercase text-sm tracking-wide hover:bg-gray-200 transition-colors"
              >
                {slide.buttonText}
              </Link>
            )}
          </div>
        </div>
      ))}

      {/* Dots indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {parsedSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => setActiveIndex(index)}
            className={`w-2 h-2 rounded-full transition-colors ${
              index === activeIndex ? 'bg-white' : 'bg-white/50'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}

export const HERO_SLIDES_QUERY = `#graphql
  query HeroSlides($country: CountryCode, $language: LanguageCode)
    @inContext(country: $country, language: $language) {
    metaobjects(type: "hero_slide", first: 10) {
      nodes {
        id
        fields {
          key
          value
          reference {
            ... on MediaImage {
              image {
                url
                altText
                width
                height
              }
            }
          }
        }
      }
    }
  }
` as const;