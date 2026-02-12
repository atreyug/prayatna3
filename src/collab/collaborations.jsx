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
import collab12 from "./assets/ghrcem.jpg";
import collab13 from "./assets/mu.jpg";
import collab14 from "./assets/nmiet.jpg";
import collab15 from "./assets/rvce.jpg";
import collab16 from "./assets/sjce.jpg";
import collab17 from "./assets/nmimsw.jpg";
import collab18 from "./assets/gls.jpg";
import collab19 from "./assets/ssgmce.jpg";
import collab20 from "./assets/gdgaitr.png";
import collab21 from "./assets/ioit.png";
import collab22 from "./assets/bvducoep.png";
import collab23 from "./assets/svvv.jpg";
import collab24 from "./assets/oist.png";
import collab25 from "./assets/ieeebit.jpeg";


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
        collab11,
        collab12,
        collab13,
        collab14,
        collab15,
        collab16,
        collab17,
        collab18,
        collab19,
        collab20,
        collab21,
        collab22,
        collab23,
        collab24,
        collab25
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