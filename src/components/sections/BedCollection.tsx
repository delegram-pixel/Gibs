import { ReferenceImage } from "@/components/ReferenceImage";
import { ShowcaseButton } from "@/components/ShowcaseButton";
import { images } from "@/lib/images";

export function BedCollection() {
  return (
    <section className="section is-fullscreen">
      <div
        data-w-id="5f82a890-6130-8ab3-823f-270449ad8ec4"
        className="wrapper is-hero-image"
      >
        <ReferenceImage
          name="heroRoom"
          alt="Stryker bedroom interior"
          loading="eager"
          sizes="100vw"
          className="image-hero"
        />
      </div>
      <section
        id="products"
        data-w-id="66607bc4-1629-8401-92c6-b745b10866a6"
        className="wrapper is-intro"
      >
        <div className="padding-global" id="about">
          <div className="container-large">
            <div className="w-layout-grid grid is-intro">
              <div className="column intro-left">
                <div className="intro-number">
                  <div className="overflow-hidden">
                    <div
                      data-w-id="f5628d83-aed8-89ac-5f53-3782396b1010"
                      className="intro-number-text"
                    >
                      8
                    </div>
                  </div>
                  <div className="text-capitalize">Designer</div>
                </div>
                <div className="intro-number">
                  <div className="overflow-hidden">
                    <div
                      data-w-id="2bb946a1-718f-9080-7821-8cc749b86bf9"
                      className="intro-number-text"
                    >
                      125
                    </div>
                  </div>
                  <div className="text-capitalize">Products</div>
                </div>
                <div
                  data-w-id="83cd6a9f-f253-d86a-47da-de092276908b"
                  className="divider-line vertical"
                />
              </div>
              <div className="column intro-right">
                <div className="text-size-large">
                  Stryker designs and manufactures circular furniture for modern
                  homes. With a focus on innovation and circularity, we rethink
                  the role of furniture in the built environment. For the
                  benefit of people, the planet and the climate.
                </div>
              </div>
            </div>
          </div>
        </div>
        <div
          data-w-id="a2d86fb5-9c0b-8e76-e5ff-264196617c3e"
          className="divider-line"
        />
        <div className="padding-global nospace-right">
          <div className="container-large">
            <div className="padding-vertical">
              <div className="w-layout-grid grid is-product">
                <div
                  id="w-node-_84fe3906-dd2f-edfa-7223-5e848712c3b3-9e09d35b"
                  className="column product-left"
                >
                  <div className="section-title">
                    <div className="text-subtitle">products</div>
                    <div className="overflow-hidden">
                      <h2 data-w-id="6bcac1a5-62b1-6b30-c6ab-0853c3146376">
                        our beds
                      </h2>
                    </div>
                  </div>
                  <div
                    data-w-id="ee6b3968-b6a8-b813-d53e-de7dfe5cfcf1"
                    className="divider-line vertical"
                  />
                  <div className="text-color-grey">
                    Exclusively designed
                    <br />
                    by Martinez Rodriguez
                  </div>
                </div>
                <div
                  id="w-node-bb8a6e2c-4b97-520f-66c5-393611ae1db7-9e09d35b"
                  className="column product-right"
                >
                  <div className="wrapper is-product-teaser">
                    <a
                      href={images.vengRoom.src}
                      aria-label="View Veng Double Rustic photograph"
                      data-w-id="33419200-aa1e-809b-7578-a6becb4f7855"
                      className="link is-product-teaser w-inline-block"
                    >
                      <ReferenceImage
                        name="vengDetail"
                        alt=""
                        sizes="(max-width: 479px) 93vw, (max-width: 767px) 96vw, (max-width: 991px) 48vw, 50vw"
                        className="product-image is-teaser"
                      />
                      <ReferenceImage
                        name="vengRoom"
                        alt="Veng Double Rustic"
                        sizes="(max-width: 479px) 74vw, (max-width: 767px) 77vw, (max-width: 991px) 38vw, 40vw"
                        className="product-image is-bed"
                      />
                    </a>
                    <div className="column product-teaser-right">
                      <div className="section-title">
                        <div className="text-subtitle">double beds</div>
                        <h4>Veng Double Rustic</h4>
                      </div>
                      <ShowcaseButton
                        href={images.vengRoom.src}
                        label="View Veng Double Rustic photograph"
                      >
                        See Product
                      </ShowcaseButton>
                    </div>
                  </div>
                  <div className="wrapper is-product-teaser">
                    <div className="column product-teaser-right">
                      <div className="divider-line vertical" />
                      <div className="section-title">
                        <div className="text-subtitle">Divan beds</div>
                        <h4>Presley Premium</h4>
                      </div>
                      <ShowcaseButton
                        href={images.presleyRoom.src}
                        label="View Presley Premium photograph"
                      >
                        See Product
                      </ShowcaseButton>
                    </div>
                    <a
                      href={images.presleyRoom.src}
                      aria-label="View Presley Premium photograph"
                      data-w-id="003c3caa-3789-6795-5eb4-e0f3ce7028b9"
                      className="link is-product-teaser w-inline-block"
                    >
                      <ReferenceImage
                        name="presleyDetail"
                        alt=""
                        sizes="(max-width: 479px) 93vw, (max-width: 767px) 96vw, (max-width: 991px) 48vw, 50vw"
                        className="product-image is-teaser"
                      />
                      <ReferenceImage
                        name="presleyRoom"
                        alt="Presley Premium"
                        sizes="(max-width: 479px) 74vw, (max-width: 767px) 77vw, (max-width: 991px) 38vw, 40vw"
                        className="product-image is-bed"
                      />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div
          data-w-id="a16193d3-7932-1ed5-bfff-6a2a5e81ce71"
          className="divider-line"
        />
      </section>
    </section>
  );
}
