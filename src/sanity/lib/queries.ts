import { groq } from 'next-sanity'

const filmFields = groq`
  _id,
  title,
  "slug": slug.current,
  role,
  year,
  format,
  minutes,
  "group": coalesce(group, select(
    role match "Produc*" => "produced",
    role in ["Cinematographer", "Director of Photography"] => "shot",
    "directed"
  )),
  summary,
  poster,
  posterUrl,
  youtubeUrl,
  "videoUrl": coalesce(videoFile.asset->url, videoUrl)
`

// Visual pieces belong to the Visual Expressions gallery.
export const filmsQuery = groq`
  *[_type == "project" && defined(slug.current) && format != "Visual piece"] | order(sortOrder asc, year desc) { ${filmFields} }
`

export const filmBySlugQuery = groq`
  *[_type == "project" && slug.current == $slug][0] {
    ${filmFields},
    description,
    credits[] { role, names },
    "scriptUrl": coalesce(scriptFile.asset->url, scriptUrl),
    "trailerUrl": coalesce(trailerYoutubeUrl, trailerVideoFile.asset->url, trailerVideoUrl),
    "gallery": expandedGallery[] {
      "image": imageFile,
      imageUrl,
      "videoUrl": coalesce(videoFile.asset->url, videoUrl)
    }
  }
`

export const galleryQuery = groq`
  *[_type == "gallery"] | order(_createdAt asc) {
    "shots": shots[defined(asset)] {
      _key,
      caption,
      category,
      place,
      year,
      "photo": select(_type == "photo" => { asset, crop, hotspot }),
      "videoUrl": select(_type == "video" => asset->url),
      "videoRef": select(_type == "video" => asset._ref)
    }
  }
`

const playable = groq`_type == "audioTrack" && (defined(audioFile.asset) || defined(listenUrl))`

export const tracksQuery = groq`
  *[${playable}] | order(sortOrder asc, _createdAt desc) {
    _id, title, category, year, duration, cover, listenUrl,
    "audioUrl": audioFile.asset->url
  }
`

export const settingsQuery = groq`
  *[_type == "globalSettings"][0] {
    email,
    bio,
    headshot,
    clientRoster,
    "socialLinks": socialLinks[defined(platform) && defined(url)] { platform, url },
    "roles": *[_type == "heroSection"][0].roles,
    "hasVisuals": count(*[_type == "gallery" && count(shots[defined(asset)]) > 0]) > 0,
    "hasMusic": count(*[${playable}]) > 0
  }
`
