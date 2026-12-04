import liningImg from '../assets/lining-label.jpg';
import patchImg from '../assets/patch.jpg';
import tagImg from '../assets/luggage-tag.jpg';
import cardImg from '../assets/activation-card.jpg';
import stickersImg from '../assets/stickers.jpg';

const FORMATS = [
  {
    img: liningImg,
    alt: 'QR lining label with ID stitched inside a suitcase',
    title: 'Inner lining label',
    text: 'Printed on the care or brand label inside the bag.',
  },
  {
    img: patchImg,
    alt: 'QR patch on the front of a navy backpack',
    title: 'Patch or badge',
    text: 'Woven, rubber or metal, on the shell or strap.',
  },
  {
    img: tagImg,
    alt: 'Orange QR luggage tag on a navy suitcase handle',
    title: 'Hang tag or luggage tag',
    text: 'On the brand tag that ships with every bag.',
  },
  {
    img: cardImg,
    alt: 'Activation card with QR and ID on a new bag in its box',
    title: 'Card in the box',
    text: 'An activation card with a matching sticker.',
  },
  {
    img: stickersImg,
    alt: 'Sheet of QR stickers next to a navy suitcase',
    title: 'Ready-made stickers',
    text: (
      <>
        Prefer stickers? We supply them at a small extra cost. <a href="#contact">Contact us</a>.
      </>
    ),
  },
];

export default function Formats() {
  return (
    <section className="sec" id="formats">
      <div className="wrap stack-48">
        <div className="sec-head">
          <span className="eyebrow">Apply it your way</span>
          <h2 className="h2">One code. Any surface on your bag.</h2>
          <p className="sec-lead">
            You get print-ready files. Put them wherever and however suits your design and your production line.
          </p>
        </div>
        <div className="formats">
          {FORMATS.map((format) => (
            <div key={format.title} className="format">
              <img src={format.img} alt={format.alt} loading="lazy" />
              <h3>{format.title}</h3>
              <p>{format.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
