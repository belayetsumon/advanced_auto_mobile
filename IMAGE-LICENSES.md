# Website image licensing

All website photography must permit free commercial website use. Prefer Pexels or CC0; no paid or watermarked assets. Pexels license: https://www.pexels.com/license/ . Terms: https://www.pexels.com/terms-of-service/ . Attribution is optional under Pexels license but retain source and photographer records. Do not imply endorsement, actual company personnel, facilities or completed customer work. Review recognizable people, trademarks and third-party rights before publishing.

## Candidate assets (free license listed on source; visual and third-party rights review pending)

| Intended use | Photographer | Source |
|---|---|---|
| Hero: workshop | Jae Park | https://www.pexels.com/photo/mechanics-at-a-car-garage-15489247/ |
| Hero: engine service | Artem Podrez | https://www.pexels.com/photo/a-mechanic-fixing-a-car-engine-8985456/ |
| Hero: vehicle inspection | Artem Podrez | https://www.pexels.com/photo/a-mechanic-repairing-a-car-8985455/ |
| Service: tires | Gustavo Fring | https://www.pexels.com/photo/mechanic-holding-a-car-tire-6870311/ |
| Service: engine | Sergey Meshkov | https://www.pexels.com/photo/a-mechanic-working-on-a-car-8478219/ |

## Integration requirements

Store reviewed assets locally as optimized WebP, with responsive variants and descriptive alt text. Target hero 1920x1080, mobile 768x1024, cards 800x600; crop only where suitable. Lazy-load below-fold images. Record every final asset path and source here. Gallery stock imagery must be explicitly illustrative, not presented as completed company work. No remote hotlink dependency. Download, optimization, integration and runtime verification remain pending. CI remains skipped per owner instruction.

## Owner-approved full-color direction
Use natural full-color stock photography coordinated with red, white, black and silver. Prefer red workshop equipment, neutral vehicles and clean industrial lighting; do not force grayscale or excessive saturation. Preserve dark text-legibility overlays. Supply six additional reviewed JPEG originals named `breadcrumb-about`, `breadcrumb-services`, `breadcrumb-gallery`, `breadcrumb-why-us`, `breadcrumb-contact`, and `breadcrumb-default` in `image-originals/`. The preparation script outputs 1920x640 WebP banners under `public/images/breadcrumbs/`. Actual downloads and individual license records remain pending. Client logos retain original colors and require separate original assets.
