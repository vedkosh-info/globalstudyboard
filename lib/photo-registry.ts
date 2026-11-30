export interface PhotoImageProvenance {
  kind: 'photo';
  sourceUrl: string;
  originalUrl: string;
  author: string;
  license: 'CC0-1.0' | 'public-domain';
  licenseUrl: string;
  evidence: string;
  verifiedAt: string;
  /** Identifies the real subject displayed in the credit. */
  subject: string;
  institutionSlug?: string;
}
export interface PhotoAsset {
  src: string;
  srcWebp: string;
  srcSm: string;
  srcSmWebp: string;
  width: number;
  height: number;
  widthSm: number;
  heightSm: number;
  alt: string;
  provenance: PhotoImageProvenance;
}
export const PHOTO_REGISTRY: Readonly<Record<string, PhotoAsset>> = {
  "regions/india/campus-quad-golden-hour": {
    "src": "/images/regions/india/campus-quad-golden-hour-photo-f5680e90.avif",
    "srcWebp": "/images/regions/india/campus-quad-golden-hour-photo-f5680e90.webp",
    "srcSm": "/images/regions/india/campus-quad-golden-hour-photo-f5680e90-sm.avif",
    "srcSmWebp": "/images/regions/india/campus-quad-golden-hour-photo-f5680e90-sm.webp",
    "width": 1400,
    "height": 788,
    "widthSm": 560,
    "heightSm": 315,
    "alt": "Academic buildings, tree cover and campus roads at IIT Hyderabad in Telangana, India.",
    "provenance": {
      "kind": "photo",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:IIT_Hyderabad_Campus,_Sanga_Reddy_District,_Telangana.jpg",
      "originalUrl": "https://upload.wikimedia.org/wikipedia/commons/8/88/IIT_Hyderabad_Campus%2C_Sanga_Reddy_District%2C_Telangana.jpg",
      "author": "Rohitjahnavi",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
      "evidence": "File-specific licensing checked via Commons original page source, revision 1256024501, and imageinfo extmetadata on 2026-10-23. The photographer marks the source as own work and explicitly applies {{self|cc-zero}}, with the CC0 1.0 dedication linked for this individual photograph.",
      "verifiedAt": "2026-10-23",
      "subject": "IIT Hyderabad campus, Sangareddy district, Telangana, India.",
      "institutionSlug": "iit-hyderabad"
    }
  },
  "regions/usa/collegiate-brick-autumn": {
    "src": "/images/regions/usa/collegiate-brick-autumn-photo-54034a1b.avif",
    "srcWebp": "/images/regions/usa/collegiate-brick-autumn-photo-54034a1b.webp",
    "srcSm": "/images/regions/usa/collegiate-brick-autumn-photo-54034a1b-sm.avif",
    "srcSmWebp": "/images/regions/usa/collegiate-brick-autumn-photo-54034a1b-sm.webp",
    "width": 1400,
    "height": 788,
    "widthSm": 560,
    "heightSm": 315,
    "alt": "Stone residential hall architecture at Princeton University in New Jersey, United States.",
    "provenance": {
      "kind": "photo",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Architecture_of_Holder_and_Madison_Halls,_Princeton_University,_2007.jpg",
      "originalUrl": "https://upload.wikimedia.org/wikipedia/commons/c/c4/Architecture_of_Holder_and_Madison_Halls%2C_Princeton_University%2C_2007.jpg",
      "author": "DimiTalen",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
      "evidence": "File-specific licensing checked via Commons original page source, revision 1062628591, and imageinfo extmetadata on 2026-10-23. The photographer marks the source as own work and explicitly applies {{self|cc-zero}}, with the CC0 1.0 dedication linked for this individual photograph.",
      "verifiedAt": "2026-10-23",
      "subject": "Architecture of Holder and Madison Halls at Princeton University, Princeton, New Jersey, United States.",
      "institutionSlug": "princeton-university"
    }
  },
  "regions/canada/maple-campus-autumn": {
    "src": "/images/regions/canada/maple-campus-autumn-photo-13122720.avif",
    "srcWebp": "/images/regions/canada/maple-campus-autumn-photo-13122720.webp",
    "srcSm": "/images/regions/canada/maple-campus-autumn-photo-13122720-sm.avif",
    "srcSmWebp": "/images/regions/canada/maple-campus-autumn-photo-13122720-sm.webp",
    "width": 1400,
    "height": 788,
    "widthSm": 560,
    "heightSm": 315,
    "alt": "The Desjardins pavilion at Université Laval with snow in the foreground, Quebec City, Canada.",
    "provenance": {
      "kind": "photo",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:University_building_at_Universite_Laval.jpg",
      "originalUrl": "https://upload.wikimedia.org/wikipedia/commons/7/78/University_building_at_Universite_Laval.jpg",
      "author": "Wilfredor",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
      "evidence": "File-specific licensing checked via Commons original page source, revision 1269748958, and imageinfo extmetadata on 2026-10-23. The photographer marks the source as own work and explicitly applies {{self|cc-zero}}, with the CC0 1.0 dedication linked for this individual photograph.",
      "verifiedAt": "2026-10-23",
      "subject": "Boulevard René-Lévesque facade of the Desjardins pavilion at Université Laval, Quebec City, Quebec, Canada.",
      "institutionSlug": "universite-laval"
    }
  },
  "regions/uk-ireland/honey-stone-quad": {
    "src": "/images/regions/uk-ireland/honey-stone-quad-photo-213ca61f.avif",
    "srcWebp": "/images/regions/uk-ireland/honey-stone-quad-photo-213ca61f.webp",
    "srcSm": "/images/regions/uk-ireland/honey-stone-quad-photo-213ca61f-sm.avif",
    "srcSmWebp": "/images/regions/uk-ireland/honey-stone-quad-photo-213ca61f-sm.webp",
    "width": 1400,
    "height": 788,
    "widthSm": 560,
    "heightSm": 315,
    "alt": "Historic university buildings and a central tower on Oxford Road at the University of Manchester, England, United Kingdom.",
    "provenance": {
      "kind": "photo",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:The_University_Of_Manchester_Oxford_Road.jpg",
      "originalUrl": "https://upload.wikimedia.org/wikipedia/commons/0/00/The_University_Of_Manchester_Oxford_Road.jpg",
      "author": "MichaelDavidBeckwith",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
      "evidence": "File-specific licensing checked via Commons original page source, revision 1117316415, and imageinfo extmetadata on 2026-10-23. The photographer marks the source as own work and explicitly applies {{self|cc-zero}}, with the CC0 1.0 dedication linked for this individual photograph.",
      "verifiedAt": "2026-10-23",
      "subject": "University of Manchester buildings on Oxford Road, Manchester, England, United Kingdom.",
      "institutionSlug": "university-of-manchester"
    }
  },
  "regions/europe/continental-courtyard": {
    "src": "/images/regions/europe/continental-courtyard-photo-e9af1b8e.avif",
    "srcWebp": "/images/regions/europe/continental-courtyard-photo-e9af1b8e.webp",
    "srcSm": "/images/regions/europe/continental-courtyard-photo-e9af1b8e-sm.avif",
    "srcSmWebp": "/images/regions/europe/continental-courtyard-photo-e9af1b8e-sm.webp",
    "width": 1400,
    "height": 788,
    "widthSm": 560,
    "heightSm": 315,
    "alt": "Brick and reflective metal university buildings at the Roeterseiland campus in Amsterdam, the Netherlands.",
    "provenance": {
      "kind": "photo",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Modern_architecture_of_university_buildings_at_the_campus_Roeterseiland;_free_photo_Amsterdam,_Fons_Heijnsbroek_10-2021.jpg",
      "originalUrl": "https://upload.wikimedia.org/wikipedia/commons/b/b4/Modern_architecture_of_university_buildings_at_the_campus_Roeterseiland%3B_free_photo_Amsterdam%2C_Fons_Heijnsbroek_10-2021.jpg",
      "author": "Fons Heijnsbroek",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
      "evidence": "File-specific licensing checked via Commons original page source, revision 1264579317, and imageinfo extmetadata on 2026-10-23. The photographer marks the source as own work and explicitly applies {{self|cc-zero}}, with the CC0 1.0 dedication linked for this individual photograph.",
      "verifiedAt": "2026-10-23",
      "subject": "University buildings at the Roeterseiland campus, Amsterdam, the Netherlands.",
      "institutionSlug": "university-of-amsterdam"
    }
  },
  "common/fields/computer-science-lab": {
    "src": "/images/common/fields/computer-science-lab-photo-e4fd212c.avif",
    "srcWebp": "/images/common/fields/computer-science-lab-photo-e4fd212c.webp",
    "srcSm": "/images/common/fields/computer-science-lab-photo-e4fd212c-sm.avif",
    "srcSmWebp": "/images/common/fields/computer-science-lab-photo-e4fd212c-sm.webp",
    "width": 1400,
    "height": 788,
    "widthSm": 560,
    "heightSm": 315,
    "alt": "Rows of desktop computers and black chairs in an empty university computer laboratory.",
    "provenance": {
      "kind": "photo",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:De_La_Salle_University_%E2%80%93_Dasmari%C3%B1as_(DLSU%E2%80%93D)_Information_and_Communications_Technology_Center_(ICTC)_laboratory_room_203_(ICT203)_%E2%80%94_normal_view.jpg",
      "originalUrl": "https://upload.wikimedia.org/wikipedia/commons/1/17/De_La_Salle_University_%E2%80%93_Dasmari%C3%B1as_%28DLSU%E2%80%93D%29_Information_and_Communications_Technology_Center_%28ICTC%29_laboratory_room_203_%28ICT203%29_%E2%80%94_normal_view.jpg",
      "author": "UndueMarmot",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
      "evidence": "File-specific Wikimedia Commons Licensing section declares CC0 1.0 Universal Public Domain Dedication; photographer identifies this as their own work. Imageinfo extmetadata license=cc0, LicenseShortName=CC0, AttributionRequired=false, Restrictions empty. File preview and crop were visually inspected at 1280px or above; no identifiable people, religious symbols, political subjects, logos, personal data or watermarks found.",
      "verifiedAt": "2026-10-23",
      "subject": "ICTC computer laboratory, De La Salle University–Dasmariñas, Philippines"
    }
  },
  "common/fields/biotechnology-lab": {
    "src": "/images/common/fields/biotechnology-lab-photo-fd72ba7f.avif",
    "srcWebp": "/images/common/fields/biotechnology-lab-photo-fd72ba7f.webp",
    "srcSm": "/images/common/fields/biotechnology-lab-photo-fd72ba7f-sm.avif",
    "srcSmWebp": "/images/common/fields/biotechnology-lab-photo-fd72ba7f-sm.webp",
    "width": 1400,
    "height": 788,
    "widthSm": 560,
    "heightSm": 315,
    "alt": "Close view of a monocular microscope on a wooden laboratory bench.",
    "provenance": {
      "kind": "photo",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Biology_microscope.jpg",
      "originalUrl": "https://upload.wikimedia.org/wikipedia/commons/a/a3/Biology_microscope.jpg",
      "author": "J.Doniyorovich",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
      "evidence": "File-specific Wikimedia Commons Licensing section declares CC0 1.0 Universal Public Domain Dedication; photographer identifies this as their own work. Imageinfo extmetadata license=cc0, LicenseShortName=CC0, AttributionRequired=false, Restrictions empty. File preview and crop were visually inspected at 1280px or above; no identifiable people, religious symbols, political subjects, logos, personal data or watermarks found.",
      "verifiedAt": "2026-10-23",
      "subject": "Laboratory microscope"
    }
  },
  "regions/australia-nz/anu-campus": {
    "src": "/images/regions/australia-nz/anu-campus-photo-fb68a4b023eb.avif",
    "srcWebp": "/images/regions/australia-nz/anu-campus-photo-fb68a4b023eb.webp",
    "srcSm": "/images/regions/australia-nz/anu-campus-photo-fb68a4b023eb-sm.avif",
    "srcSmWebp": "/images/regions/australia-nz/anu-campus-photo-fb68a4b023eb-sm.webp",
    "width": 1120,
    "height": 630,
    "widthSm": 560,
    "heightSm": 315,
    "alt": "A path, trees and nearby buildings at the Australian National University campus.",
    "provenance": {
      "kind": "photo",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:ANU_AD_Hope_building_and_surrounding_area.jpg",
      "originalUrl": "https://upload.wikimedia.org/wikipedia/commons/8/86/ANU_AD_Hope_building_and_surrounding_area.jpg",
      "author": "MrMosely",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
      "evidence": "Commons revision 1176955707 identifies the campus, credits the photographer’s own work and carries the photographer’s file-specific CC0 dedication.",
      "verifiedAt": "2026-11-29",
      "subject": "Campus near the A. D. Hope Building, Australian National University, Canberra, Australia.",
      "institutionSlug": "australian-national-university"
    }
  },
  "regions/east-southeast-asia/tokyo-hongo-campus": {
    "src": "/images/regions/east-southeast-asia/tokyo-hongo-campus-photo-2b4c93089620.avif",
    "srcWebp": "/images/regions/east-southeast-asia/tokyo-hongo-campus-photo-2b4c93089620.webp",
    "srcSm": "/images/regions/east-southeast-asia/tokyo-hongo-campus-photo-2b4c93089620-sm.avif",
    "srcSmWebp": "/images/regions/east-southeast-asia/tokyo-hongo-campus-photo-2b4c93089620-sm.webp",
    "width": 1120,
    "height": 630,
    "widthSm": 560,
    "heightSm": 315,
    "alt": "A large tree and the surrounding grounds on the Hongo campus of the University of Tokyo.",
    "provenance": {
      "kind": "photo",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Big_tree_-_Hongo_Campus%2C_the_University_of_Tokyo_-_DDSC04887.JPG",
      "originalUrl": "https://upload.wikimedia.org/wikipedia/commons/9/9b/Big_tree_-_Hongo_Campus%2C_the_University_of_Tokyo_-_DDSC04887.JPG",
      "author": "Daderot",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
      "evidence": "Commons revision 1179996821 identifies Hongo Campus, credits Daderot’s own work and carries the photographer’s file-specific CC0 dedication.",
      "verifiedAt": "2026-11-29",
      "subject": "Hongo campus, University of Tokyo, Japan.",
      "institutionSlug": "university-of-tokyo"
    }
  },
};
