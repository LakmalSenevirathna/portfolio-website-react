import React, { useState } from 'react'
import './Teamwork.css'
import useScrollReveal from '../../Hooks/useScrollReveal'

// Loads every image placed in src/Assets/Teamwork (sorted by file name).
// Just drop your photos there, e.g. teamwork1.jpg and teamwork2.jpg.
const imageModules = import.meta.glob(
  '../../Assets/Teamwork/*.{png,jpg,jpeg,webp,PNG,JPG,JPEG,WEBP}',
  { eager: true, import: 'default' }
);

const teamworkImages = Object.keys(imageModules)
  .sort()
  .map((path) => imageModules[path]);

const Teamwork = () => {

  useScrollReveal('.teamwork__gallery', {origin: 'bottom'});

  // Width / height ratio of each photo, measured once it loads.
  // Each photo gets a share of the row equal to its ratio, so together they
  // fill the full content width at one shared height without any cropping.
  const [ratios, setRatios] = useState({});

  const handleLoad = (index) => (e) => {
    const { naturalWidth, naturalHeight } = e.target;
    if (naturalWidth && naturalHeight) {
      setRatios((prev) => ({ ...prev, [index]: naturalWidth / naturalHeight }));
    }
  };

  if (teamworkImages.length === 0) return null;

  return (
    <div className='teamwork__section__container' id='teamwork'>
      <div className="teamwork__gallery">
        {teamworkImages.map((image, index) => (
          <div
            className="teamwork__item"
            key={index}
            style={{ flex: `${ratios[index] || 1} 1 0` }}
          >
            <img
              src={image}
              alt={`Teamwork photo ${index + 1}`}
              className='teamwork__image'
              onLoad={handleLoad(index)}
            />
          </div>
        ))}
      </div>
    </div>
  )
}

export default Teamwork
