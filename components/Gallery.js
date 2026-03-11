"use client";

import { useState } from "react";

export default function Gallery() {

  const images = [
    "/gallery/photo1.jpeg",
    "/gallery/photo2.jpeg",
    "/gallery/photo3.jpeg",
    "/gallery/photo4.jpeg",
    "/gallery/photo5.jpeg",
    "/gallery/photo6.jpeg",
    "/gallery/photo7.jpeg",
    "/gallery/photo8.jpeg",
    "/gallery/photo9.jpeg",
    "/gallery/photo10.jpeg",
    "/gallery/photo11.jpeg",
    "/gallery/photo12.jpeg",
    "/gallery/photo13.jpeg",
    "/gallery/photo14.jpeg",
    "/gallery/photo15.jpeg",
    "/gallery/photo16.jpeg",
    "/gallery/photo17.jpeg",
    "/gallery/photo18.jpeg",
    "/gallery/photo19.jpeg"
  ];

  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section className="gallery-section" id="gallery">

      <h2 className="gallery-title">Our Love Story</h2>

      <div className="gallery-grid">

        {images.map((img, index) => (
          <div
            key={index}
            className="gallery-item"
            onClick={() => setSelectedImage(img)}
          >
            <img src={img} alt="Wedding photo"/>
          </div>
        ))}

      </div>

      {selectedImage && (
        <div
          className="lightbox"
          onClick={() => setSelectedImage(null)}
        >
          <img src={selectedImage} alt="Large view"/>
        </div>
      )}

<style jsx>{`

.gallery-section {
  padding: 100px 20px;
  background: #fff;
  text-align: center;
}

.gallery-title {
  font-size: 2.5rem;
  color: #bfa66a;
  margin-bottom: 60px;
  font-family: Georgia, serif;
}

.gallery-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit,minmax(250px,1fr));
  gap: 20px;
  max-width: 1200px;
  margin: auto;
}

.gallery-item {
  overflow: hidden;
  border-radius: 10px;
  cursor: pointer;
}

.gallery-item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s ease;
}

.gallery-item:hover img {
  transform: scale(1.1);
}

/* LIGHTBOX */

.lightbox {
  position: fixed;
  top:0;
  left:0;
  width:100%;
  height:100%;
  background: rgba(0,0,0,0.9);
  display:flex;
  justify-content:center;
  align-items:center;
  z-index:200;
}

.lightbox img{
  max-width:90%;
  max-height:90%;
  border-radius:10px;
}

@media (max-width:768px){

.gallery-grid{
  grid-template-columns: repeat(auto-fit,minmax(150px,1fr));
}

}

`}</style>

    </section>
  );
}