import "./Sponsers.css";
// Import images
import titleImg from "./Main Small logo-09-09.png";
import sponsor1 from "./assets/botmartz.png";
import sponsor2 from "./assets/g30.png";
import sponsor3 from "./assets/unstop.png";
import sponsor4 from "./assets/CodeCrafters.png";
import sponsor5 from "./assets/hotwax-logo.png";
import sponsor6 from "./assets/idp.png";
import sponsor7 from "./assets/navan.jpg";
import icelush from "./assets/icelush.png";
import sponsor8 from "./assets/wangoes.png";
import sponsor9 from "./assets/ieeempsection.png";
import sponsor10 from "./assets/n8n.png";


const Sponsers = () => {
    const titleSponsor = titleImg;
    const sponsors = [
        sponsor1,
        sponsor2,
        sponsor3,
        sponsor4,
        sponsor5,
        sponsor6,
        sponsor7,
        sponsor8,
        sponsor9,
        sponsor10,
        icelush
    ];

    // Array of links in the same order as images above
    const sponsorLinks = [
        "https://botmartz.com/",
        "https://interviewbuddy.net/",
        "https://unstop.com/",
        "https://codecrafters.io/",
        "https://www.hotwax.co/",
        "https://www.idp.com/",
        "https://navan.ai",
        "https://wangoes.com/",
        "https://ieeemp.org/",
        "https://n8n.io/",
    ];

    return (
        <>
            <div className="box1" id="sponsors">
                <h1 className="main-heading">Sponsors</h1>

                <div className="bigboss">
                    <section className="reviews">
                        <div className="marquee">
                            <div className="marquee-content">

                                
                                {sponsors.map((src, idx) => (
                                    <div key={`set1-${idx}`} className="ti-review-item">
                                        <a href={sponsorLinks[idx]} target="_blank" rel="noopener noreferrer">
                                            <img src={src} alt={`Sponsor ${idx + 1}`} className="sponsor-img" />
                                        </a>
                                    </div>
                                ))}

                            
                                {sponsors.map((src, idx) => (
                                    <div key={`set2-${idx}`} className="ti-review-item">
                                        <a href={sponsorLinks[idx]} target="_blank" rel="noopener noreferrer">
                                            <img src={src} alt={`Sponsor duplicate ${idx + 1}`} className="sponsor-img" />
                                        </a>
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