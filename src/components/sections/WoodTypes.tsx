import { ReferenceImage } from "@/components/ReferenceImage";
import { ArrowIcon } from "@/components/ArrowIcon";
import { images } from "@/lib/images";
import { woods } from "@/lib/showcase";

export function WoodTypes() {
  return (
    <section className="section">
      <div
        data-w-id="9cb07b43-fe60-4c8c-adc5-e0af9e2e5130"
        className="divider-line"
      />
      <div className="padding-global">
        <div className="container-large">
          <div className="padding-vertical">
            <div className="w-layout-grid grid is-wood">
              <div
                id="w-node-_9cb07b43-fe60-4c8c-adc5-e0af9e2e5129-9e09d35b"
                className="column wood-left"
              >
                <div
                  data-w-id="1ad9cb0e-07f5-d6b7-51a1-8435dd7fff11"
                  className="divider-line vertical"
                />
                <div className="section-title">
                  <div className="text-subtitle">products</div>
                  <div className="overflow-hidden">
                    <h2 data-w-id="122f9993-537e-db56-504c-109b6639ae67">
                      only wood
                    </h2>
                  </div>
                </div>
                <div className="text-color-grey">
                  All our woods are sustainably deforested and
                  <br />
                  compensated through replanting projects.
                </div>
              </div>
              <div
                id="w-node-_9cb07b43-fe60-4c8c-adc5-e0af9e2e512c-9e09d35b"
                className="column wood-right"
              >
                <div className="wood-component-wrapper">
                  {woods.map((wood) => (
                    <div className="wood-component-item" key={wood.title}>
                      <div
                        data-w-id={wood.interaction}
                        className="image-wrapper wood"
                      >
                        <ReferenceImage
                          name={wood.image}
                          alt=""
                          sizes="(max-width: 767px) 192px, 309.9921875px"
                          className="image-fill"
                        />
                        <div className="image-overlay" />
                      </div>
                      <div className="wood-component-content">
                        <div className="divider-line" />
                        <div className="wood-component-title">
                          <h4>{wood.title}</h4>
                          <a
                            href={images[wood.image].src}
                            aria-label={`View ${wood.title.slice(4)} grain`}
                            className="wood-component-link w-inline-block"
                          >
                            <div className="wood-component-icon">
                              <div className="wood-component-icon_arrow w-embed">
                                <ArrowIcon />
                              </div>
                            </div>
                          </a>
                        </div>
                        <div className="wood-component-text">
                          <div>{wood.description}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        data-w-id="2e391df3-0fd3-01dc-1d87-2e89689e82db"
        className="divider-line"
      />
    </section>
  );
}
