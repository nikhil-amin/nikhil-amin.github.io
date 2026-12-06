/**
 * Artworks data — hand-drawn sketches and digital creations.
 *
 * Originals live on ImageKit; the gallery requests resized, contrast-enhanced
 * versions via URL transforms (see js/utils/imagekit.js), so `file` should
 * always point at the original upload.
 *
 * `w`/`h` are the image proportions (any scale). They let the gallery reserve
 * the right space before each image loads, so artworks are shown uncropped
 * with no layout jump. To add an artwork, append { file, w, h } in the order
 * it should appear.
 */

const IK = 'https://ik.imagekit.io/nikhilamin/Artworks/';

export const artworks = [
  { file: 'Chester%20Bennington.jpg?updatedAt=1748710320352', w: 200, h: 143 },
  { file: 'Jamil%20sir%20&%20Aisha.jpg?updatedAt=1748710326524', w: 200, h: 115 },
  { file: 'Kajol.jpg?updatedAt=1748710327379', w: 200, h: 153 },
  { file: 'Vaishali.jpg?updatedAt=1748710333318', w: 200, h: 131 },
  { file: 'Swathi.jpg?updatedAt=1748710333249', w: 200, h: 137 },
  { file: 'Sujith.jpg?updatedAt=1748710333042', w: 200, h: 115 },
  { file: 'Rakshith.jpg?updatedAt=1748710333010', w: 200, h: 140 },
  { file: 'Roshan.jpg?updatedAt=1748710332269', w: 200, h: 121 },
  { file: 'Pratheek.jpg?updatedAt=1748710331830', w: 200, h: 128 },
  { file: 'Nishmitha.jpg?updatedAt=1748710329367', w: 200, h: 144 },
  { file: 'Nisar.jpg?updatedAt=1748710329232', w: 200, h: 150 },
  { file: 'Niyaza.jpg?updatedAt=1748710329231', w: 200, h: 242 },
  { file: 'Linsha.jpg?updatedAt=1748710328484', w: 200, h: 154 },
  { file: 'Kashyap.jpg?updatedAt=1748710327817', w: 200, h: 147 },
  { file: 'Aditi.jpg?updatedAt=1748710319725', w: 200, h: 142 },
  { file: 'Ankitha.jpg?updatedAt=1748710318959', w: 200, h: 147 },
  { file: 'Paid%20Sketch%2001.jpg?updatedAt=1748710330415', w: 200, h: 136 },
  { file: 'Paid%20Sketch%2002.jpg?updatedAt=1748710330143', w: 200, h: 136 },
  { file: 'Paid%20Sketch%2003.jpeg?updatedAt=1748710331314', w: 200, h: 323 },
  { file: 'CaptShield.png?updatedAt=1748710319116', w: 200, h: 198 },
  { file: 'nerd000002.png?updatedAt=1748712353716', w: 200, h: 142 },
  { file: 'NewYork(girl).jpg?updatedAt=1748710329505', w: 200, h: 150 },
  { file: 'NewYork(boy).jpg?updatedAt=1748710328672', w: 200, h: 144 },
  { file: 'IMG_20170729_235905_183.jpg?updatedAt=1748710320048', w: 200, h: 113 },
  { file: 'IMG_20170901_164642_658_1_1504264789944.jpg?updatedAt=1748710320422', w: 200, h: 115 },
  { file: 'IMG_20170917_001608_966.jpg?updatedAt=1748710319800', w: 200, h: 241 },
  { file: 'IMG_20170919_234735_281_1505845262588.jpg?updatedAt=1748710320338', w: 200, h: 303 },
  { file: 'IMG_20170928_234124_064.jpg?updatedAt=1748710319935', w: 200, h: 136 },
  { file: 'IMG_20170930_221709_396.jpg?updatedAt=1748710319925', w: 200, h: 129 },
  { file: 'IMG_20171119_161251_795.jpg?updatedAt=1748710323179', w: 200, h: 131 },
  { file: 'IMG_20180107_183641_748.jpg?updatedAt=1748710323182', w: 200, h: 124 },
  { file: 'IMG_20180108_001224_517.jpg?updatedAt=1748710324102', w: 200, h: 136 },
  { file: 'IMG_20180109_061629_277.jpg?updatedAt=1748710324533', w: 200, h: 140 },
  { file: 'IMG_20180118_180141_684.jpg?updatedAt=1748710324667', w: 200, h: 249 },
  { file: 'IMG_20180122_121121_636.jpg?updatedAt=1748710324828', w: 200, h: 137 },
  { file: 'IMG_20180129_224639_024.jpg?updatedAt=1748710324949', w: 200, h: 143 },
  { file: 'IMG_20180225_084246_842.jpg?updatedAt=1748710325091', w: 200, h: 147 },
  { file: 'IMG_20180426_002056_613.jpg?updatedAt=1748710325074', w: 200, h: 251 },
  { file: 'IMG_20180511_003849_427.jpg?updatedAt=1748710325068', w: 200, h: 250 },
].map(({ file, w, h }) => ({ url: IK + file, w, h }));
