"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useRef, useState } from "react";

const GALLERY = [
  {
    src: "/images/reference-staging/ref-08.jpg",
    alt: "Interns at laptops around a shared table in Nudge Lab, with electronics components between them",
    caption: "Nudge Lab interns training",
  },
  {
    src: "/images/reference-staging/ref-09.jpg",
    alt: "An intern wires jumper cables into a breadboard",
    caption: "Nudge Lab interns training",
  },
  {
    src: "/images/reference-staging/ref-10.jpg",
    alt: "Interns work on laptops around a shared table during mobile app development training",
    caption: "Mobile app development interns training",
  },
  {
    src: "/images/reference-staging/ref-11.jpg",
    alt: "An intern works at a laptop with a notebook of handwritten notes open beside her",
    caption: "Mobile app development interns training",
  },
  {
    src: "/images/reference-staging/ref-12.jpg",
    alt: "A phone on a tripod records two women seated in the studio",
    caption: "Nudge Studio interns training",
  },
  {
    src: "/images/reference-staging/ref-13.jpg",
    alt: "An intern frames a shot on a phone mounted on a tripod in Nudge Studio",
    caption: "Nudge Studio interns training",
  },
  {
    src: "/images/reference-staging/ref-14.jpg",
    alt: "DataCamp scholars seated in a row listening during a meetup at the hub",
    caption: "DataCamp scholars meetup",
  },
  {
    src: "/images/reference-staging/ref-15.jpg",
    alt: "A facilitator leads an EveryGirl 2.0 session in front of a projected talk on AI in healthcare",
    caption: "EveryGirl 2.0 training",
  },
  {
    src: "/images/reference-staging/ref-16.jpg",
    alt: "Six women stand together beside a Women Techmakers Gombe banner",
    caption: "Women Techmakers Gombe event",
  },
];

export function GalleryReel() {
  const trackRef = useRef<HTMLOListElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  function updateActiveIndex() {
    const track = trackRef.current;
    if (!track) return;

    const center = track.getBoundingClientRect().left + track.clientWidth / 2;
    let closestIndex = 0;
    let closestDistance = Number.POSITIVE_INFINITY;

    Array.from(track.children).forEach((item, index) => {
      const bounds = item.getBoundingClientRect();
      const distance = Math.abs(bounds.left + bounds.width / 2 - center);
      if (distance < closestDistance) {
        closestIndex = index;
        closestDistance = distance;
      }
    });

    setActiveIndex(closestIndex);
  }

  function moveTo(index: number) {
    const item = trackRef.current?.children.item(index);
    if (item instanceof HTMLElement) {
      item.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
    }
  }

  return (
    <section id="gallery" className="home-gallery" aria-labelledby="reel-title">
      <div className="home-gallery-heading">
        <div>
          <span className="home-eyebrow home-eyebrow-dark">Inside the hub</span>
          <h2 id="reel-title" className="home-section-title home-section-title-dark">
            The work, <em>in pictures.</em>
          </h2>
        </div>
        <div className="home-gallery-controls">
          <p className="home-gallery-count" aria-hidden="true">
            <strong>{String(activeIndex + 1).padStart(2, "0")}</strong> / {String(GALLERY.length).padStart(2, "0")}
          </p>
          <button
            type="button"
            className="home-gallery-button"
            aria-label="Previous photo"
            disabled={activeIndex === 0}
            onClick={() => moveTo(activeIndex - 1)}
          >
            <ArrowLeft aria-hidden="true" />
          </button>
          <button
            type="button"
            className="home-gallery-button"
            aria-label="Next photo"
            disabled={activeIndex === GALLERY.length - 1}
            onClick={() => moveTo(activeIndex + 1)}
          >
            <ArrowRight aria-hidden="true" />
          </button>
        </div>
      </div>
      <ol
        ref={trackRef}
        className="home-gallery-track"
        tabIndex={0}
        aria-label="Photos from inside the hub"
        onScroll={updateActiveIndex}
      >
        {GALLERY.map((image, index) => (
          <li
            key={image.src}
            className={`home-gallery-card${index === activeIndex ? " is-active" : ""}`}
          >
            <figure>
              <div className="home-gallery-frame">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 767px) 82vw, 56vw"
                />
              </div>
              <figcaption>
                <span>{String(index + 1).padStart(2, "0")}</span> {image.caption}
              </figcaption>
            </figure>
          </li>
        ))}
      </ol>
      <div className="home-gallery-progress" aria-hidden="true">
        <span className="home-gallery-progress-track">
          <span
            className="home-gallery-progress-fill"
            style={{ transform: `scaleX(${(activeIndex + 1) / GALLERY.length})` }}
          />
        </span>
      </div>
    </section>
  );
}
