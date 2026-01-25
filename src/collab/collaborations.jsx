import "./collaborations.css";
// Import images
import collab1 from "./assets/pce.png";
import collab2 from "./assets/xim.jpg";
import collab3 from "./assets/pcew.png";
import collab4 from "./assets/tulas.jpg";
import collab5 from "./assets/bvdudet.jpg";
import collab6 from "./assets/sist.jpeg";
import collab7 from "./assets/rbu.jpg";
import collab8 from "./assets/ditu.jpg";
import collab9 from "./assets/diet.png";
import collab10 from "./assets/amtics.png";
import collab11 from "./assets/iet.png";

const Collab = () => {
    const collabs = [
        collab1,
        collab2,
        collab3,
        collab4,
        collab5,
        collab6,
        collab7,
        collab8,
        collab9,
        collab10,
        collab11
    ];

    return (
        <>
            <div className="box1" id="collabs">
                <h1 className="main-heading">Collaborating Student Chapters</h1>

                <div className="bigboss">
                    <section className="reviews">
                        <div className="marquee">
                            <div className="marquee-content">

                                {/* First Set of Logos */}
                                {collabs.map((src, idx) => (
                                    <div key={`set1-${idx}`} className="ti-review-item">
                                        <img src={src} alt={`Collab ${idx + 1}`} className="collab-img" />
                                    </div>
                                ))}

                                {/* DUPLICATE Set of Logos (This creates the infinite loop) */}
                                {collabs.map((src, idx) => (
                                    <div key={`set2-${idx}`} className="ti-review-item">
                                        <img src={src} alt={`collab duplicate ${idx + 1}`} className="collab-img" />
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

export default Collab;