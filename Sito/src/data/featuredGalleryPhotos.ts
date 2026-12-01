import { workGalleryPhoto } from './workGalleryPhoto'

export const featuredGalleryPhotos = {
  wa3700: workGalleryPhoto('infissi', '3700', 1200, 1600, 'Vetrata ad arco sul mare'),
  wa3315: workGalleryPhoto('infissi', '3315', 1920, 2560, 'Cucina affacciata sul cortile vetrato'),
  wa3717: workGalleryPhoto('oscuranti', '3717', 1600, 900, 'Frangisole con vista sul mare'),
  wa3929: workGalleryPhoto('oscuranti', '3929', 1600, 1200, 'Schermature tessili in soggiorno'),
  wa1963: workGalleryPhoto(
    'porte-ingresso',
    '1963',
    768,
    1024,
    'Porta antracite nella nicchia in pietra',
  ),
  wa3117: workGalleryPhoto(
    'porte-ingresso',
    '3117',
    1200,
    1600,
    'Portone in legno sotto l’arco in pietra',
  ),
  wa4349: workGalleryPhoto(
    'porte-interne',
    '4349',
    1064,
    1600,
    'Porta scorrevole in vetro color bronzo',
  ),
  wa1949: workGalleryPhoto('porte-interne', '1949', 1024, 768, 'Porte decorate nel disimpegno'),
  wa4177: workGalleryPhoto(
    'outdoor',
    '4177',
    1600,
    1200,
    'Pergola con tenda estesa sulla terrazza',
  ),
  wa1055: workGalleryPhoto('outdoor', '1055', 1600, 900, 'Pergola sul mare al tramonto'),
} as const
