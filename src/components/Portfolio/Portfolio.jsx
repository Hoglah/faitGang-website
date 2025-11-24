import React, { useState } from "react";
import "./Portfolio.css";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import port from "../../assets/port.jpg";
import port1 from "../../assets/port 1.jpg";
import port2 from "../../assets/port 2.jpg";
import port3 from "../../assets/port 3.jpg";
import port4 from "../../assets/port 4.jpg";
import port5 from "../../assets/port 5.jpg";
import port6 from "../../assets/port 6.jpg";
import port7 from "../../assets/port 7.jpg";
import port8 from "../../assets/port 8.jpg";
import port9 from "../../assets/port 9.jpg";
import port10 from "../../assets/port 10.jpg";
import port11 from "../../assets/port 11.jpg";
import port12 from "../../assets/port 12.jpg";
import port13 from "../../assets/port 13.jpg";
import port14 from "../../assets/port 14.jpg";
import port15 from "../../assets/port 15.jpg";
import port16 from "../../assets/port 16.jpg";
import port17 from "../../assets/port 17.jpg";
import port18 from "../../assets/port 18.jpg";
import port19 from "../../assets/port 19.jpg";
import port20 from "../../assets/port 20.jpg";
import port21 from "../../assets/port 21.jpg";
import port22 from "../../assets/port 22.jpg";
import port23 from "../../assets/port 23.jpg";
import port24 from "../../assets/port 24.jpg";
import port25 from "../../assets/port 25.jpg";
import port26 from "../../assets/port 26.jpg";
import port27 from "../../assets/port 27.jpg";
import port28 from "../../assets/port 28.jpg";
import port29 from "../../assets/port 29.jpg";

const Portfolio = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const allImages = [
    port,
    port1,
    port2,
    port3,
    port4,
    port5,
    port6,
    port7,
    port8,
    port9,
    port10,
    port11,
    port12,
    port13,
    port14,
    port15,
    port16,
    port17,
    port18,
    port19,
    port20,
    port21,
    port22,
    port23,
    port24,
    port25,
    port26,
    port27,
    port28,
    port29,
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    autoplay: true,
    autoplaySpeed: 5000,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  const handleImageClick = (index) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  return (
    <section className="portfolio-section" id="portfolio">
      <h2>My Works</h2>
      <div className="general">
        <Slider {...settings}>
          {[
            { title: "1", images: [port, port1, port2, port3, port4, port5] },
            {
              title: "2",
              images: [port6, port7, port8, port9, port10, port11],
            },
            {
              title: "3",
              images: [port12, port13, port14, port15, port16, port17],
            },
            {
              title: "4",
              images: [port18, port19, port20, port21, port22, port23],
            },
            {
              title: "5",
              images: [port24, port25, port26, port27, port28, port29],
            },
          ].map((group, groupIndex) => (
            <div className="card" key={group.title}>
              <div className="gen-img">
                {group.images.map((img, imgIndex) => {
                  const globalIndex = groupIndex * 4 + imgIndex;
                  return (
                    <img
                      src={img}
                      alt={group.title}
                      loading="lazy"
                      style={{ cursor: "pointer" }}
                      onClick={() => handleImageClick(globalIndex)}
                    />
                  );
                })}
              </div>
              <div className="line"></div>
            </div>
          ))}
        </Slider>
      </div>

      {lightboxOpen && (
        <Lightbox
          open={lightboxOpen}
          close={() => setLightboxOpen(false)}
          slides={allImages.map((img) => ({ src: img }))}
          index={lightboxIndex}
        />
      )}
    </section>
  );
};

export default Portfolio;
