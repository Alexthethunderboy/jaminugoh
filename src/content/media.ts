// Footage and enlarged stills prepared for the site. Files live in public/film.
// Clips: NAME-4k, NAME-hd (AV1), NAME (H.264 fallback), NAME-phone (reframed).

export const clips: Record<string, { name: string; label: string }> = {
  kairos: { name: 'kairos', label: 'Scenes from Kairos' },
  oore: { name: 'oore', label: 'Scenes from Oòrè' },
};

// Light silent previews for gallery videos, keyed by the Studio file.
export const previews: Record<string, string> = {
  'file-d26b649b18b1272a32669ffee83ac7300745419b-mp4': 've',
};

export interface EnlargedStill {
  name: string;
  width: number;
  height: number;
  /** Width of the NAME-4k file. */
  large: number;
}

// Keyed by the Studio image each still was made from, so choosing a new image
// in the Studio replaces the still on the site.
export const enlarged: Record<string, EnlargedStill> = {
  'image-15cb5b85a76baa5ccf1891c25db40dd09b174a93-819x1024-jpg': { name: 'kairos', width: 1024, height: 1280, large: 3072 },
  'image-edc58486bfe6dac83ef210bedb4ab70e98de5c8b-810x1080-jpg': { name: 'offair', width: 1080, height: 1440, large: 2880 },
  'image-2e4248f46af2366c48eff6ee4b8a870539f6ea39-1122x1402-png': { name: 'portrait', width: 1122, height: 1402, large: 3074 },
  'image-27349ab6e9c2d28f522c6614e675b91b57728722-1054x1492-png': { name: 'weighed', width: 1054, height: 1492, large: 2713 },
  'https://i.ytimg.com/vi/F0-8ZGFjzg0/maxres3.jpg': { name: 'oore', width: 1280, height: 720, large: 3840 },
  'https://i.ytimg.com/vi/UnwVTmEbZWc/maxresdefault.jpg': { name: 'onyourway', width: 1280, height: 720, large: 3840 },
  'https://i.ytimg.com/vi/r6QFR20Gtpw/maxresdefault.jpg': { name: 'uncertain', width: 1280, height: 720, large: 3840 },
  'https://i.ytimg.com/vi/Ii8-cLKn6KM/maxresdefault.jpg': { name: 'ready', width: 1280, height: 720, large: 3840 },
  'https://i.ytimg.com/vi/iHq9CNhqyVk/hqdefault.jpg': { name: 'girls', width: 1280, height: 720, large: 3840 },
};

// Full-screen shots for films whose poster is upright: a crop above the lettering, or a frame from the film.
export const wide: Record<string, EnlargedStill> = {
  'image-edc58486bfe6dac83ef210bedb4ab70e98de5c8b-810x1080-jpg': { name: 'offair-wide', width: 1280, height: 544, large: 3840 },
  'image-27349ab6e9c2d28f522c6614e675b91b57728722-1054x1492-png': { name: 'weighed-wide', width: 1280, height: 884, large: 3840 },
};
