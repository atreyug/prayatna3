import "./Sponsers.css";
// Import images
import titleImg from "./Main Small logo-09-09.png";
import sponsor1 from "./Botmartz_silver.avif";
import sponsor2 from "./g30.png";
import sponsor3 from "./unstop.png";

const Sponsers = () => {
    const titleSponsor = titleImg;
    const sponsors = [
        sponsor1,
        sponsor2,
        sponsor3,
    ];

    return (
        <>
            <div className="box1" id="sponsors">
                <h1 className="main-heading">Sponsors</h1>

                <div className="bigboss">
                    <section className="reviews">
                        <div className="marquee">
                            <div className="marquee-content">

                                {/* First Set of Logos */}
                                {sponsors.map((src, idx) => (
                                    <div key={`set1-${idx}`} className="ti-review-item">
                                        <img src={src} alt={`Sponsor ${idx + 1}`} className="sponsor-img" />
                                    </div>
                                ))}

                                {/* DUPLICATE Set of Logos (This creates the infinite loop) */}
                                {sponsors.map((src, idx) => (
                                    <div key={`set2-${idx}`} className="ti-review-item">
                                        <img src={src} alt={`Sponsor duplicate ${idx + 1}`} className="sponsor-img" />
                                    </div>
                                ))}

                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </>
    );
};

export default Sponsers;