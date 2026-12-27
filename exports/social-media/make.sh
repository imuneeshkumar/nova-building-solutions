#!/usr/bin/env bash
# Rebuilds the NOVA social media images. Run from the project root: bash exports/social-media/make.sh
set -euo pipefail
IMG=artifacts/nova-web/public/images
OUT=exports/social-media
T=$(mktemp -d)

# Plus Jakarta Sans (same font as the website)
css=$(curl -fsS 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;700')
urls=($(grep -o 'https://[^)]*\.ttf' <<<"$css"))
curl -fsS "${urls[0]}" -o "$T/medium.ttf"
curl -fsS "${urls[1]}" -o "$T/bold.ttf"

# White-lettered logo made from the higher-resolution original (gold parts unchanged)
magick $IMG/nova-logo-light-transparent.png -channel RGB \
  -fx '(u.r-u.b)>0.2 ? u : 1' +channel -trim +repage $T/logo.png

GOLD='#e3b873'; DARK='#191a18'

panel() { magick "$IMG/$1" -resize "$2x$3^" -gravity center -extent "$2x$3" "$4"; }
text() { # font size colour string output
  magick -background none -fill "$3" -font "$T/$1.ttf" -pointsize "$2" label:"$4" "$5"; }

# Wide covers: five project photos, darkened, with everything centred (crop-safe)
wide() { # name width height logoW gap textSize line1 [line2]
  local n=$1 w=$2 h=$3 lw=$4 gap=$5 fs=$6 pw=$(( ($2+4)/5 )) i=0
  for p in hero kitchen pool-deck driveway bathroom; do
    panel perth-$p.jpg $pw $h $T/p$i.png; i=$((i+1)); done
  magick $T/p{0,1,2,3,4}.png +append -gravity center -extent ${w}x$h \
    -fill "$DARK" -colorize 68% $T/bg.png
  magick $T/logo.png -resize ${lw}x $T/l.png
  text bold $fs "$GOLD" "$7" $T/t1.png
  local stack=($T/l.png '(' -size 1x$gap xc:none ')' $T/t1.png)
  if [ -n "${8:-}" ]; then
    text medium $((fs*9/10)) white "$8" $T/t2.png
    stack+=('(' -size 1x$((gap/2)) xc:none ')' $T/t2.png)
  fi
  magick -background none -gravity center "${stack[@]}" -append $T/stack.png
  magick $T/bg.png $T/stack.png -gravity center -composite -quality 92 $OUT/$n.jpg
}

# Square and tall posts: one photo, logo at top, message at bottom
tall() { # name width height photo logoW topY bottomY headSize
  local n=$1 w=$2 h=$3
  panel $4 $w $h $T/bg.png
  magick -size ${w}x$((h*45/100)) gradient:'rgba(17,18,16,0.93)-rgba(17,18,16,0)' $T/top.png
  magick -size ${w}x$((h*55/100)) gradient:'rgba(17,18,16,0)-rgba(17,18,16,0.96)' $T/bot.png
  magick $T/logo.png -resize $5x $T/l.png
  text bold $8 white "You dream it." $T/h1.png
  text bold $8 "$GOLD" "We build it." $T/h2.png
  text medium $(($8*36/100)) white "Building  •  Renovations  •  Landscaping" $T/s.png
  text bold $(($8*34/100)) "$GOLD" "www.novabuildingsolutions.com.au" $T/u.png
  text medium $(($8*33/100)) white "Yash 0414 500 006   |   Harsh 0426 058 700" $T/ph.png
  magick -background none -gravity center $T/h1.png $T/h2.png \
    '(' -size 1x22 xc:none ')' $T/s.png '(' -size 1x20 xc:none ')' $T/u.png \
    '(' -size 1x10 xc:none ')' $T/ph.png -append $T/copy.png
  magick $T/bg.png $T/top.png -gravity north -composite $T/bot.png -gravity south -composite \
    $T/l.png -gravity north -geometry +0+$6 -composite \
    $T/copy.png -gravity south -geometry +0+$7 -composite -quality 92 $OUT/$n.jpg
}

WEB='www.novabuildingsolutions.com.au'
TAG='Residential Building  •  Renovations  •  Landscaping  •  Perth WA'
PHONES="$WEB   |   Yash 0414 500 006   |   Harsh 0426 058 700"

wide facebook-cover-1640x624     1640 624  560 30 30 "$TAG" "$WEB"
wide linkedin-cover-2256x382     2256 382  430 18 30 "$TAG   |   $WEB"
wide x-twitter-header-1500x500   1500 500  450 22 26 "$TAG" "$WEB"
wide youtube-banner-2560x1440    2560 1440 600 36 36 "$TAG" "$PHONES"
wide google-business-cover-1024x576 1024 576 540 30 22 "$TAG" "$WEB"

tall instagram-post-1080x1350  1080 1350 perth-hero.jpg      520 60  60  86
tall instagram-square-1080x1080 1080 1080 perth-kitchen.jpg  420 40  40  66
tall story-status-1080x1920    1080 1920 perth-pool-deck.jpg 660 250 340 96

# Profile picture (logo kept inside the circular crop)
magick -size 1080x1080 xc:"$DARK" \( $T/logo.png -resize 820x \) -gravity center -composite \
  -quality 94 $OUT/profile-picture-1080x1080.jpg

rm -f $OUT/nova-social-media.zip
(cd $OUT && zip -q nova-social-media.zip ./*.jpg)
magick montage -font $T/medium.ttf -pointsize 18 -fill white -label '%t' $OUT/*[0-9].jpg \
  -tile 3x -geometry 520x400+14+14 -background '#3a3b36' $OUT/preview-sheet.png
rm -rf $T
