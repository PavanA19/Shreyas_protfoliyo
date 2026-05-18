import React from 'react';
import Lightbox from "yet-another-react-lightbox";
import Video from "yet-another-react-lightbox/plugins/video";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import "yet-another-react-lightbox/styles.css";

const LightboxViewer = ({ open, close, slides, index }) => {
  const lightboxSlides = slides.map(item => {
    if (item.type === 'video') {
      return {
        type: "video",
        width: item.width,
        height: item.height,
        poster: item.poster,
        sources: [
          {
            src: item.src,
            type: "video/mp4",
          },
        ],
        autoPlay: true,
        muted: true,
        controls: true,
        playsInline: true,
      };
    }
    return {
      src: item.src,
      width: item.width,
      height: item.height,
    };
  });

  return (
    <Lightbox
      open={open}
      close={close}
      index={index}
      slides={lightboxSlides}
      plugins={[Video, Zoom]}
      styles={{
        container: { backgroundColor: "rgba(0, 0, 0, 0.95)" },
        root: { "--yarl__color_backdrop": "rgba(0, 0, 0, 0.95)" },
      }}
      animation={{ fade: 500, swipe: 500, zoom: 500 }}
      carousel={{ finite: false, preload: 3 }}
      video={{
        autoPlay: true,
        muted: false,
        controls: true,
      }}
    />
  );
};

export default LightboxViewer;
