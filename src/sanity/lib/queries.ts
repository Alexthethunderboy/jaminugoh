import { groq } from 'next-sanity'

const filmFields = groq`
  _id,
  title,
  "slug": slug.current,
  role,
  year,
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

export const filmsQuery = groq`
  *[_type == "project" && defined(slug.current)] | order(sortOrder asc, year desc) { ${filmFields} }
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

export const settingsQuery = groq`
  *[_type == "globalSettings"][0] {
    email,
    bio,
    headshot,
    clientRoster,
    "socialLinks": socialLinks[defined(platform) && defined(url)] { platform, url },
    "roles": *[_type == "heroSection"][0].roles
  }
`
