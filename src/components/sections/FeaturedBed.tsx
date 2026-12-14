import { ReferenceImage } from "@/components/ReferenceImage";
import { ShowcaseButton } from "@/components/ShowcaseButton";
import { images } from "@/lib/images";
import { featuredBeds } from "@/lib/showcase";

export function FeaturedBed({
  variant,
}: {
  variant: keyof typeof featuredBeds;
}) {
  const bed = featuredBeds[variant];
  return (
    <section data-w-id={bed.interaction} className="section is-fullscreen">
      <div className={bed.wrapperClass}>
        <div className="explore-image-wrapper">
          <ReferenceImage
            name={bed.photo}
            alt={bed.name}
            sizes={bed.sizes}
            className="image-explore"
          />
        </div>
        <div className={bed.captionClass}>
          <div className="explore-info-item">
            <div className="explore-info-image">
              <ReferenceImage
                name={bed.thumb}
                alt=""
                sizes={bed.thumbSizes || undefined}
              />
            </div>
            <div className="explore-info-text">
              <div className="section-title">
                <div className="text-subtitle">{bed.category}</div>
                <h3>{bed.name}</h3>
              </div>
              <ShowcaseButton
                href={images[bed.photo].src}
                label={`View ${bed.name} photograph`}
              >
                See Product
              </ShowcaseButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
