import { ReferenceImage } from "@/components/ReferenceImage";

export function Certifications() {
  return (
    <section className="section">
      <div className="padding-global">
        <div className="container-large">
          <div className="padding-vertical padding-xhuge">
            <div className="wrapper is-awards">
              <div className="overflow-hidden">
                <h2 data-w-id="33e76c34-714d-e4ac-a95b-58bfa5e854e6">
                  awarded and certified
                </h2>
              </div>
              <div className="w-layout-grid grid is-awards">
                <ReferenceImage
                  name="globalImpact"
                  alt="Global Impact"
                  id="w-node-_475cdd72-ea07-a028-2b96-2283bcf0c9fd-9e09d35b"
                  className="image-award"
                />
                <ReferenceImage
                  name="fsc"
                  alt="Forest Stewardship Council"
                  id="w-node-b45005eb-20b5-dcc7-7a2c-905c65f20c37-9e09d35b"
                  className="image-award"
                />
                <ReferenceImage
                  name="geca"
                  alt="GECA Certified"
                  id="w-node-cf8643ca-1306-604c-ffc7-45055590bb2e-9e09d35b"
                  className="image-award"
                />
                <ReferenceImage
                  name="supplyNation"
                  alt="Supply Nation Registered"
                  loading="eager"
                  id="w-node-edacd64c-8b3e-1f73-bc60-5c5d637a9a3c-9e09d35b"
                  className="image-award"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
