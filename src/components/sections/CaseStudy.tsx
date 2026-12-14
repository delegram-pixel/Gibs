import { ReferenceImage } from "@/components/ReferenceImage";
import { ShowcaseButton } from "@/components/ShowcaseButton";

export function CaseStudy() {
  return (
    <section className="section case-study" id="case-study">
      <div className="padding-global">
        <div className="container-large">
          <div className="padding-vertical">
            <div className="w-layout-grid grid is-casestudy">
              <div
                id="w-node-_17502089-a26e-8b00-c23d-03081f42b3af-9e09d35b"
                className="section-title _0-gap"
              >
                <div className="overflow-hidden">
                  <h2 data-w-id="17502089-a26e-8b00-c23d-03081f42b3b1">
                    Case
                    <br />
                  </h2>
                </div>
                <div className="overflow-hidden">
                  <h2 data-w-id="17502089-a26e-8b00-c23d-03081f42b3b5">
                    study
                  </h2>
                </div>
              </div>
              <div
                id="w-node-_97449641-c5ba-9793-ad4c-37e3d01856e2-9e09d35b"
                className="column casestudy-intro"
              >
                <div>
                  Our inspired solutions have helped shape modern living
                  feeling. Alluring spaces, internationally recognised for their
                  product design and exceptional.
                </div>
                <ShowcaseButton href="#case-study-gallery">
                  See case study
                </ShowcaseButton>
              </div>
            </div>
            <div
              className="w-layout-grid grid is-casestudy"
              id="case-study-gallery"
            >
              <div
                id="w-node-bfdfcfa3-a944-d8fe-25a8-ac66d46d23f1-9e09d35b"
                data-w-id="bfdfcfa3-a944-d8fe-25a8-ac66d46d23f1"
                className="image-wrapper"
              >
                <ReferenceImage
                  name="caseInteriorOne"
                  alt="Bedroom case study, first interior"
                  sizes="(max-width: 479px) 93vw, (max-width: 767px) 96vw, (max-width: 991px) 92vw, 99vw"
                  className="image-fill"
                />
                <div className="image-overlay" />
              </div>
              <div
                id="w-node-_367151bc-bc6d-3153-e0e8-f97a134663dd-9e09d35b"
                data-w-id="367151bc-bc6d-3153-e0e8-f97a134663dd"
                className="image-wrapper"
              >
                <ReferenceImage
                  name="caseInteriorTwo"
                  alt="Bedroom case study, second interior"
                  sizes="(max-width: 479px) 93vw, (max-width: 767px) 96vw, (max-width: 991px) 92vw, 99vw"
                  className="image-fill"
                />
                <div className="image-overlay" />
              </div>
              <div
                id="w-node-_84c60382-c8e5-1138-969e-6aaf2f790c45-9e09d35b"
                data-w-id="84c60382-c8e5-1138-969e-6aaf2f790c45"
                className="image-wrapper"
              >
                <ReferenceImage
                  name="caseInteriorThree"
                  alt="Bedroom case study, third interior"
                  sizes="(max-width: 479px) 93vw, (max-width: 767px) 96vw, (max-width: 991px) 92vw, 99vw"
                  className="image-fill"
                />
                <div className="image-overlay" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
