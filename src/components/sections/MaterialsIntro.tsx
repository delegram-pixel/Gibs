import { ReferenceImage } from "@/components/ReferenceImage";

export function MaterialsIntro() {
  return (
    <>
      <section className="section">
        <div
          data-w-id="b412ddb3-5b65-48f3-24dc-c5de5dddf8e5"
          className="divider-line"
        />
        <div className="padding-global">
          <div className="container-large">
            <div className="padding-vertical">
              <div className="wrapper is-wood-intro">
                <div className="overflow-hidden">
                  <ReferenceImage
                    name="materialsTitle"
                    alt="Our materials"
                    data-w-id="adff47c1-d172-5a1b-2eb1-3881e8c3b5d1"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section
        data-w-id="3a2d5378-2e11-a63f-800d-03ea7926d1e5"
        className="section background-color-grey"
      >
        <div className="wrapper is-wood-image">
          <div className="overflow-hidden">
            <ReferenceImage
              name="woodBowl"
              alt="Wood grain on a turned timber bowl"
              sizes="(max-width: 479px) 90vw, (max-width: 991px) 80vw, (max-width: 3200px) 60vw, 1920px"
              className="image-wood"
            />
          </div>
        </div>
      </section>
    </>
  );
}
