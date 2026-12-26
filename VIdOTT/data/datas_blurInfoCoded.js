// 25 unique sample video sources (public domain / Google's public test bucket + MDN/samplelib demos).
  // Thumbnails are generated placeholders (numbered) since these public demo clips don't ship official posters.
  // Replace src/thumb on any entry with your own files or links as needed.
  const videos = [

    {
      title: "SPRING 2019 -Short",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://video.blender.org/download/web-videos/3d95fb3d-c866-42c8-9db1-fe82f48ccb95-804.mp4",
      thumb: "https://video.blender.org/lazy-static/thumbnails/3d95fb3d-c866-42c8-9db1-fe82f48ccb95.jpg",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category: ["Shorts", "Family"],
      // Blur-panel timecodes. The panel is invisible (opacity 0) by default.
      // Between each "start" and "end" (m:ss or h:mm:ss) it becomes active at the given
      // "opacity" (1 = full blur, lower = more transparent; defaults to 1 if omitted).
      // "end" is optional (omit = until the video ends). Add as many ranges as you like.
      blurTimecodes: [
        { start: "5:45", end: "5:48", opacity: 0.2 },
        { start: "7:40", end: "7:44", opacity: 0.2 }
      ]
    },
    {
      title: "Sintel -Short.",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "http://peach.themazzone.com/durian/movies/sintel-2048-surround.mp4",
      thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHyqEeO_d66wHHlyGLtZ_0rGfQegfnZgxfqQ&s",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Sintel(2010).eng.srt",
      category: ["Shorts", "Family"],
      // Blur panel is invisible by default; active only in these ranges.
      blurTimecodes: [
        { start: "1:03", end: "1:15", opacity: 0.7 },
        { start: "10:00", end: "10:05", opacity: 0.7 }
      ]
    },
   {
      title: "Making-Sintel -Doc.",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://video.blender.org/download/web-videos/6a12c7a4-6c0f-46db-a5fd-e212a83661f8-720.mp4",
      thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHyqEeO_d66wHHlyGLtZ_0rGfQegfnZgxfqQ&s",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category: "Shorts"
    },
    {
      title: "Big Buck Bunny -Short",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/BigBuckBunny_328/BigBuckBunny_512kb.mp4",
      thumb: "https://i1.sndcdn.com/artworks-000005011281-9brqv2-t1080x1080.jpg",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category: "Shorts"
    },
    {
      title: "Cosmos Laundromat -Short",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://studio.blender.org/download-source/files/9e/9e18c8684db6ae04cc458477554f2976062f4d9d/9e18c8684db6ae04cc458477554f2976062f4d9d.mp4",
      thumb: "https://video.blender.org/lazy-static/thumbnails/f507dfdc-e73e-45a4-9778-d758cbe1ce96.jpg",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Cosmos_Laundromat_First_Cycle_(2015)_.minitoons._.EN.srt",
      category: "Shorts"
    },
    {
      title: "Agent 327: Operation Barbershop 2017 -Short",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://video.blender.org/download/web-videos/264ff760-803e-430e-8d81-15648e904183-804.mp4",
      thumb: "https://video.blender.org/lazy-static/thumbnails/264ff760-803e-430e-8d81-15648e904183.jpg",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Agent%20327.%20Operation%20Barbershop%20(2017)%20-%20EN%20.720p.%20-%20.minitoons.srt",
      category: "Shorts"
    },
    {
      title: "Sprite Fright -Short",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://video.blender.org/download/web-videos/a69d68a5-a0e0-4a80-9d66-49f093c97aaf-804.mp4",
      thumb: "https://video.blender.org/lazy-static/thumbnails/ff105d09-ca07-4128-b5f7-6e25351bb899.jpg",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/SpriteFright_en.srt",
      category: "Shorts"
    },
    {
      title: "Charge -Short",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://video.blender.org/download/web-videos/04da454b-9893-4184-98f3-248d00625efe-1080.mp4",
      thumb: "https://video.blender.org/lazy-static/thumbnails/0dd54e62-2ae7-4db9-8144-4da805fbe4ba.jpg",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category: "Shorts"
    },
    {
      title: "Making-Charge -Doc.",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://video.blender.org/download/web-videos/d06afb85-ecea-4df6-be75-005a7954a93c-1080.mp4",
      thumb: "https://video.blender.org/lazy-static/thumbnails/da8a3e07-dd59-4a14-adfa-b5e3ae65cb8c.jpg",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category: "Shorts"
    },
   {
      title: "Caminandes:Llama Drama -Short",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://video.blender.org/download/web-videos/fb70d459-48d2-4db5-adba-813c84f9200a-1080.mp4",
      thumb: "https://video.blender.org/lazy-static/thumbnails/fb70d459-48d2-4db5-adba-813c84f9200a.jpg",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category: "Shorts"

    },
   {
      title: "Caminandes:Llamigos -Short",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://video.blender.org/download/web-videos/23f3ef79-15dc-44c5-aa45-cf92e78a4509-1080.mp4",
      thumb: "https://video.blender.org/lazy-static/thumbnails/23f3ef79-15dc-44c5-aa45-cf92e78a4509.jpg",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category: "Shorts"
    },
   {
      title: "Making -Caminandes: Llamigos -Doc.",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://video.blender.org/download/web-videos/515fa4ff-7038-42a3-9e1b-ef7154bd7398-1080.mp4",
      thumb: "https://video.blender.org/lazy-static/thumbnails/eb768a62-cd22-4fba-80a8-4652bf6238ba.jpg",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category: "Shorts"  
    },
   {
      title: "Heros -Short",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://video.blender.org/download/web-videos/3eb93cab-79a2-4fd5-a636-d42e5c59ddea-536.mp4",
      thumb: "https://video.blender.org/lazy-static/thumbnails/8d2a64e7-089c-4ad5-a676-7eec5e51f7c0.jpg",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category: "Shorts"
    },
   {
      title: "WingIt -Short",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://video.blender.org/download/web-videos/bd0084a5-1d26-4816-ab5e-1bad9e2fb990-1080.mp4",
      thumb: "https://video.blender.org/lazy-static/thumbnails/4efa0a16-83b0-4c62-a4bc-4dcd30c05749.jpg",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category: "Shorts"
    },
   {
      title: "Singularity -Short",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://upload.wikimedia.org/wikipedia/commons/f/f2/SINGULARITY_-_Blender_Open_Movie-full_movie.webm",
      thumb: "https://video.blender.org/lazy-static/thumbnails/38b6e48a-40e7-4c46-801f-9a46baf9c02a.jpg",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category: "Shorts"
    },
   {
      title: "Making-Singularity -Doc.",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://upload.wikimedia.org/wikipedia/commons/4/4e/Liway_%282018_film%29.webm",
      thumb: "https://video.blender.org/lazy-static/thumbnails/3d61fdb7-28d4-4e9e-8b44-2225fcd04e35.jpg",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category: "Shorts"
    },
   {
      title: "Glass Half -Short",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://video.blender.org/download/web-videos/64222c8a-c4c7-4b3b-9850-7fb2078edcf6-1080.mp4",
      thumb: "https://video.blender.org/lazy-static/thumbnails/64222c8a-c4c7-4b3b-9850-7fb2078edcf6.jpg",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category: "Shorts"
    },
   {
      title: "The Daily Dweebs -Short",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://video.blender.org/download/web-videos/7b2eff2a-35f2-4403-9d88-d0dd6e4b5ba1-1080.mp4",
      thumb: "https://video.blender.org/lazy-static/thumbnails/7b2eff2a-35f2-4403-9d88-d0dd6e4b5ba1.jpg",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category: "Shorts"
    },
   {
      title: "Coffee Run -Short",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://video.blender.org/download/web-videos/ff8fe61b-026f-4f07-b66b-2a790d6f6ab1-804.mp4",
      thumb: "https://video.blender.org/lazy-static/thumbnails/ff8fe61b-026f-4f07-b66b-2a790d6f6ab1.jpg",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category: "Shorts"
    },
   {
      title: "Elephants Dream -Short",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://video.blender.org/download/web-videos/cccc3e60-0291-4ecc-aa56-39b2e2c7d0d5-720.mp4",
      thumb: "https://video.blender.org/lazy-static/thumbnails/cccc3e60-0291-4ecc-aa56-39b2e2c7d0d5.jpg",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/elephants.dream.2006.720p.bluray.x264-bipolar.srt"	   ,
      category: "Shorts"
    },
    {
      title: "Tears of Steel -Short",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://video.blender.org/object-storage/web_videos/8533ea43-4271-4a57-9694-e9d0b35e1aa1-800.mp4",
      thumb: "https://m.media-amazon.com/images/S/pv-target-images/ac878c08d94a3da94048c54c4585013f2c7672c33ef5236307eba9fb8ae96d38.png",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Tears.of.Steel.2012.BRRip.srt",
      category: "Shorts"
    },
     {
      title: "TearsOfSteel-4k -Short",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://ftp.nluug.nl/pub/graphics/blender/demo/movies/ToS/tears_of_steel_surround.webm",
      thumb: "https://m.media-amazon.com/images/S/pv-target-images/ac878c08d94a3da94048c54c4585013f2c7672c33ef5236307eba9fb8ae96d38.png",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Tears.of.Steel.2012.BRRip.srt",
      category: "Shorts"
    },
    {
      title: "Snow White and the Seven Dwarfs 1937",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://dn720203.ca.archive.org/0/items/snow-white-and-the-seven-dwarfs-1937_202404/Snow%20White%20and%20the%20Seven%20Dwarfs%20%281937%29.mp4",
      thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQShSDpKN_qs_cn86LpWBgYO8iUTIiMLeC_Kk8mQWMVFA&s=10",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category: "Family"
    },
    {
      title: "Peter Pan - 1953",
      AspectRatio: "16:9", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/the-three-caballeros-1996-vhs_20220516/Peter%20Pan%20%282007%20DVD%29.mp4",
      thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTggHIj-GHzI9FrNQ5CBmXPzIX7WDbHU42OErqgxQUHR220WUw7fQyrQVI&s=10",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category: "Family"
    },
    {
      title: "Gullivers Travel 1939",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/gullivers_travels_1080hd/gullivers_travels_1080hd.mkv",
      thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQauuDTpEgnUeMAY4iMw_qpDdXiatFymFDn8o-eyhc5gw&s=10",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category: "Family"
    },
    {
      title: "101 Dalmations 1961",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://dn721807.ca.archive.org/0/items/Popcornarchive-101Dalmatians1961/Popcornarchive-101Dalmatians1961.mp4",
      thumb: "https://disney.images.edge.bamgrid.com/ripcut-delivery/v2/variant/disney/107227da-8d58-4c16-9577-439257f1ea53/compose?aspectRatio=1.78&format=webp&width=1200",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category: "Family"
    },
    {
      title: "Alladin 1992",
      AspectRatio: "16:9", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://dn601206.us.archive.org/0/items/101-dalmatians-1992-vhs-french-canadian-copy_202301/Aladdin%20%282015%20DVD%29.mp4",
      thumb: "https://i.ytimg.com/vi/ShwFa6MPgGE/maxresdefault.jpg",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category: "Family"
    },
    {
      title: "Sword in The Stone 1992",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://dn720302.ca.archive.org/0/items/the-three-caballeros-1996-vhs_20220516/The%20Sword%20in%20the%20Stone%20%282008%20DVD%29.mp4",
      thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnpw3jyyTMlt_ojGfxUvTohiRltFQfaiSbfVBwdpnFW6e9Lc7VGIk5PeI&s=10",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category: "Family"
    },
    {
      title: "Fantasia - Special Edition",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/fantasia-special-edition-laserdisc-restoration-with-sunflower-v-1.0/Fantasia_Special_Edition_Laserdisc_Restoration_with_Sunflower_v1.0.mp4",
      thumb: "https://disney.images.edge.bamgrid.com/ripcut-delivery/v2/variant/disney/019b399f-91c8-7e57-b452-6df1d4a12dfc/compose?aspectRatio=1.78&format=webp&width=1200",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category: "Family"
    },
    {
      title: "The Secret of NIMH (1982)",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/the-secret-of-nimh-1982_202511/The%20Secret%20Of%20NIMH%20%281982%29/mp4/The%20Secret%20of%20NIMH%201982.mp4",
      thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR24m6NroPJzev5KgjtWQclP1lZAfIYIvYJqcpt0dQUDA&s=10",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category: "Family"
    },
  {
      title: "Ant Bully 2006",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://dn720402.ca.archive.org/0/items/how-to-train-your-dragon-2010_202106/THE%20ANT%20BULLY%20%282006%29.mp4",
      thumb: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhCfIGyLH5R370nQP9fd7v-phlbfTVUiQ7fysbChopGayaepPGfxuV1fjPujG2yABlz2ZiFc8dG_-68-uJacdhSbKIw8_Wzoa5PcEGcgQ2c7GEO59Iw8Nh-iKwH1La3OfBpkJeykskOEbPG_ZHGuXC_4Ao6GB_EING3GkAUq2lEJvlG_cn1IRq7zzuklPk/s1395/Screencap%201.png",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/The.Ant.Bully.2006.srt",
      category: "Family"
    },
   {
    title: "Cloudy With A Chance Of Meatballs (2009)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/cloudy.with.a.-chance.of.-meatballs.-2009.1080p.-blu-ray.-h-264.-aac-rarbg/Cloudy.with.a.Chance.of.Meatballs.2009.1080p.BluRay.H264.AAC-RARBG.mp4",
    thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRA-QjjEan0KRfNKszTevNa20bc2db5Nb26ZLA1wgDi-A&s",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Family"
  },
  {
    title: "Cloudy With A Chance Of Meatballs 2 (2013)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/cloudy.with.a.-chance.of.-meatballs.-2.2013.1080p.-blu-ray.-h-264.-aac-rarbg/Cloudy.with.a.Chance.of.Meatballs.2.2013.1080p.BluRay.H264.AAC-RARBG.mp4",
    thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXHqpoYvMT9CkfBJzsf6Uq1q7g7yPSRkiozC_XPUHx8Q&s=10",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Family"
  },
  {
    title: "Smallfoot (2018)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/smallfoot.-2018.1080p.-blu-ray.x-265-rarbg/Smallfoot.2018.1080p.BluRay.x265-RARBG.mp4",
    thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6eo3t5eBN8Kk4CYuPVlWU9uJzxicCygXwY0V_3QSY-A&s=10",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Family"
  },
  {
    title: "Madagascar (2005)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/madagascar.-2005.1080p.-blu-ray.-h-264.-aac-rarbg/Madagascar.2005.1080p.BluRay.H264.AAC-RARBG.mp4",
    thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXHNHBXYptio-pfsBEiebQIW0hX__cMR6HqrHf6We9ng&s=10",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Family"
  },
  {
    title: "Over The Hedge",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/over-the-hedge-2006-full-screen-dvd-iso_202509/OVER_THE_HEDGE.mp4",
    thumb: "https://wallpapers.com/images/hd/over-the-hedge-posing-poster-uiydys939zovdv7l.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Family"
  },
  {
    title: "Robots (2005)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/Popcornarchive-robots2005_bvu4d/Popcornarchive-robots2005_bvu4d.mp4",
    thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxKG7ZImJZXsRY0GdF3uaHrvyZDiV6zWas8k1G86CPXA&s=10",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Family"
  },
  {
    title: "Up (2009)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn711105.ca.archive.org/0/items/My-Favorite-Movies_202503/Up.mp4",
    thumb: "https://www.arthipo.com/image/cache/catalog/poster/movie/759-1554/pfilm1417-up-movie-poster-500x500h.webp",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Family"
  },
  {
    title: "Rio (Full Movie)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/rio-full-movie/Rio%20%28Full%20Movie%29.mp4",
    thumb: "https://image.tmdb.org/t/p/original/AfQjxSXWGZP6KdK7iDd3bzL02Gc.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Family"
  },
  {
    title: "The Emoji Movie (2017)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/the.-emoji.-movie.-2017.1080p.-blu-ray.x-264-yts.-ag/The.Emoji.Movie.2017.1080p.BluRay.x264-%5BYTS.AG%5D.mp4",
    thumb: "http://www.impawards.com/2017/posters/emoji_movie_ver13.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Family"
  },
  {
    title: "Garfieldthemovie",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/garfieldthemovie_202503/GARFIELDTHEMOVIE.mp4",
    thumb: "https://brutifulstore.com/wp-content/uploads/2024/03/Official-New-Poster-For-The-Garfield-Movie-Releasing-In-Theaters-On-May-24-Poster-Canvas.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Family"
  },
  {
    title: "Turbo",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/turbo_202208/TURBO.mp4",
    thumb: "https://4.bp.blogspot.com/-EggXqmySZlY/UaOFXT4zW2I/AAAAAAAAQDs/B46rKkzl6v4/s1600/PHGXWraJC8S8KK_1_m.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Family"
  },
{
    title: "Shrek (2001)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/shrek.-2001.1080p.-blu-ray.x-264.-yify_202504/Shrek.2001.1080p.BluRay.x264.YIFY.mp4",
    thumb: "https://i.ebayimg.com/images/g/H1cAAOSw5EdfMG2o/s-l1200.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Family"
  },
  {
    title: "How The Grinch Stole Christmas (1966)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/how.the.-grinch.-stole.-christmas.-1966.1080p.-blu-ray.-h-264.-aac-rarbg/How.the.Grinch.Stole.Christmas.1966.1080p.BluRay.H264.AAC-RARBG.mp4",
    thumb: "https://oefv17-assets-dev.s3.amazonaws.com/event_assets/images/000/086/873/hero/HowtheGrinchStoleChristmasPoster__WixCameraRoll.png?1725032171",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Family"
  },
 {
    title: "Dantes Inferno An Animated Epic (2010)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/dantes.-inferno.-an.-animated.-epic.-2010.1080p.-blu-ray.x-265-rarbg/Dantes.Inferno.An.Animated.Epic.2010.1080p.BluRay.x265-RARBG.mp4",
    thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvCRtV3KCqRksYwnbHBdzXGLVRE6Qj8Nop9-Iqd5g9UN8hXwAEGxyQQ2lC&s=10",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Family"
  },
{
    title: "The Lord of the Rings(1978)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/the-lordofthe-rings-19781080p-blu-ray-h-264-aac-rarbg/TheLordoftheRings19781080pBluRayH264AAC-RARBG.mp4",
    thumb: "https://www.lab111.nl/wp-content/uploads/2026/08/lord_of_the_rings_16x9_banner.png",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Family"
  },
  {
    title: "The Adventures Of Tintin (2011)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/the.-adventures.of.-tintin.-2011.1080p.-blu-ray.-h-264.-aac-rarbg/The.Adventures.of.Tintin.2011.1080p.BluRay.H264.AAC-RARBG.mp4",
    thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSh0vY-9gWmFrJED3G-aPA8cV6Y4_Z_P3QDUpRZtWfGHQ&s=10",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Family"
  },
  {
    title: "The Life And Adventures Of Santa Claus (1985)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/the.-life.and.-adventures.of.-santa.-claus.-1985.1080p.-webrip.x-265-rarbg/The%20Life%20and%20Adventures%20of%20Santa%20Claus%20%281985%29%201080p/The.Life.and.Adventures.of.Santa.Claus.1985.1080p.WEBRip.x265-RARBG.mp4",
    thumb: "https://m.media-amazon.com/images/S/pv-target-images/60639db197c7142d0eecb73288d3de7aa81421e2097d1bcfdb27caa18de891b7.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Family"
  },
    {
      title: "Masters of the Universe (1987)",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/masters-of-the-universe-1987_202304/Masters%20of%20the%20universe%201987.mp4",
      thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGnFaIN2X21n94ST7uUV8rLfLlXc8j49c1eGcOcdhU8w&s=10",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category: "Family"
    },
{
    title: "Willow (1988)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/willow.-1988.1080p.-blu-ray.x-264-yts.-am/Willow.1988.1080p.BluRay.x264-%5BYTS.AM%5D.mp4",
    thumb: "https://www.filmonpaper.com/wp-content/uploads/2011/05/Willow_onesheet_USA_JohnAlvin-3.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Willow.1988.WEB-DL.DSNP.srt",
    category: "Family"
  },
  
    {
      title: "Dunston Checks In 1996",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://dn721901.ca.archive.org/0/items/Popcornarchive-dunstonChecksIn1996/Popcornarchive-dunstonChecksIn1996.mp4",
      thumb: "https://m.media-amazon.com/images/S/pv-target-images/318ccb307fe9021f36adf9cd36c520d04d0a64aa594088c66741a770549e2ff2.png",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/DunstonChecksIn1996.srt",
      category: "Family"
    },
    {
      title: "Lassie 2005",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://dn710005.ca.archive.org/0/items/Popcornarchive-lassie2005/Popcornarchive-lassie2005.mp4",
      thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRd0NopiAonxnjlUoG0zl2073l-B6jTuWGbIAqht8kBsPTqJQD7FJYyQAwQ&s=10",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category: "Family"
    },
    {
      title: "Paulie 1998",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/paulie_201907/Paulie.mp4",
      thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUy5BAAcjmzIeDSQi813vQmLBwMaiHH2uxh2mX-rip_Q&s=10",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category: "Family"
    },
    {
      title: "Stuart Little 1999",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://ia800605.us.archive.org/5/items/stuart-little-1999_20260222/Stuart%20Little%20%281999%29.mp4",
      thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFp1Sfki-9w15YL0jtEl14BkuVfIcwN-EyLEht3EB0gw&s=10",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category: "Family"
    },
    {
      title: "Stuart Little 2 2002",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://dn720409.ca.archive.org/0/items/stuart.-little.-2.2002.-br-rip.-720p.x-264.-yify/Stuart.Little.2.2002.BrRip.720p.x264.YIFY.mp4",
      thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCFnD55Oq1C9WawrcxTMHJLJtt0Tg9dXmHlFGe15_eiw&s=10",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category: "Family"
    },
    {
      title: "Mouse Hunt 1997",
      AspectRatio: "16:9", // "fit" (default) | "fill" | "zoom" | "16:9_1" |"16:9_2" | "4:3" | "squeeze"
      src: "https://archive.org/download/mousehunt1997_202001/Mousehunt%20%281997%29.mp4",
      thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQM0I8vZl-cVzqrMgMIldwn0Jj0KVqKtkl0y3_qtzvbyw&s=10",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category: "Family"
    },
 {
    title: "The Smurfs (2011)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/the.-smurfs.-2011.1080p.-blu-ray.x-264-yts.-ag_202405/The.Smurfs.2011.1080p.BluRay.x264-%5BYTS.AG%5D.mp4",
    thumb: "http://pastposters.com/cdn/shop/files/smurfs-cinema-quad-movie-poster-_1.jpg?v=1730006765",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Family",
  },
{
    title: "The Smurfs 2 (2013)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/the.-smurfs.-2.2013.1080p.-blu-ray.-h-264.-aac-rarbg/The.Smurfs.2.2013.1080p.BluRay.H264.AAC-RARBG.mp4",
    thumb: "https://www.imageworks.com/sites/default/files/2018-05/smurfs-the-lost-village-3000x1621-animation-2017-hd-7262_0.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Family",
  },
 {
    title: "Hoodwinked (2005)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/hoodwinked.-2005.1080p.-blu-ray.x-264.-aac-5.1-yts.-mx-3/Hoodwinked.2005.1080p.BluRay.x264.AAC5.1-%5BYTS.MX%5D~3.mp4",
    thumb: "https://m.media-amazon.com/images/M/MV5BMjcxZDJkMGQtZmQyNy00Mjk0LWE1MDQtZjEwNzMwNTU2YTNiXkEyXkFqcGc@._V1_.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Family",
  },
  {
    title: "Pan's Labyrinth Guillermo Del Toro (2006)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/pans-labyrinth-guillermo-del-toro-2006/Pan%27s%20Labyrinth%20-Guillermo%20del%20Toro%20%282006%29.mp4",
    thumb: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjqX_flHiQorlUn0euvaLezRAHJlZy-k0FbPKjWpuXnPcUOsN2GJ31-5MRwBMtW2Bol01tmT08ofe8peGkz7f967TZUzcE0vtijYt3on1z-tsUOEQj_V2KTkwHuErlIbI3D_HLrIoRwa2IlPrbNotVdPQALgCnWXNl7l4JUfAY-eI5JmyThKx1qD8eoNY1W/s1171/Screenshot_20231002_064104_Chrome.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Family",
  },
  {
    title: "The Spiderwick Chronicles (2008)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/the.-spiderwick.-chronicles.-2008.-multi-5-0-w-3-n_202607/The.Spiderwick.Chronicles.2008.MULTi5-0W3N.mp4",
    thumb: "https://ntvb.tmsimg.com/assets/p172064_v_h10_aa.jpg?w=1280&h=720",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Family",
  },
  {
    title: "Richie Rich",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/richie-rich_202311/Richie%20Rich.mp4",
    thumb: "https://wallpapers.com/images/hd/richie-rich-movie-poster-miorp4awyumlmicd.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Family",
  },
  {
    title: "The Neverending Story (1984)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/the-neverending-story-1984-ext/The%20Neverending%20Story%201984%20Ext.mp4",
    thumb: "https://www.lulu-berlu.com/upload/image/the-neverending-story---movie-poster-40x60cm---warner-bros-1984-p-image-427629-grande.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Family",
  },
    {
      title: "Last Action Hero 1993",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/last.-action.-hero.-1993.720p.-blu-ray.x-264.-yify/Last.Action.Hero.1993.720p.BluRay.x264.YIFY.mp4",
      thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWeRYVAZjtDgYG62KNwxyYjfSmB4MHCdvs-OiHQ7qhYA&s=10",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Last Action Hero (1993).srt",
      category: "Family"
    },
    {
      title: "Super Mario Bros 1993",
      AspectRatio: "zoom", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://ia800904.us.archive.org/4/items/super-mario-bros.-1993_202511/Super%20Mario%20Bros.%20%281993%29.mp4",
      thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTva1PQdU7BR0-UYIdsufiuTQzDOvuVHebNeGnH7SSj2A&s=10",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category: "Family"
    },
 {
    title: "Super Mario Bros 1993 Spanish",
    AspectRatio: "zoom", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/SMBFILMEDUBLADOVHS/SMBFILMEDUBLADOVHS.mp4",
    thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTva1PQdU7BR0-UYIdsufiuTQzDOvuVHebNeGnH7SSj2A&s=10",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Family"
  },
    {
      title: "Little Miss Sunshine 2006",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/little.-miss.-sunshine.-2006.720p.-blu-ray.x-264.-yify_202607/Little.Miss.Sunshine.2006.720p.BluRay.x264.YIFY.mp4",
      thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0LdfUnJHCXpLreCZMwIG-5Sf29VfmCyliJx8axhw_7g&s=10",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category: "Family"
    },

  {
    title: "Bean (1997)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/bean.-1997.1080p.-blu-ray.-h-264.-aac-rarbg/Bean.1997.1080p.BluRay.H264.AAC-RARBG.mp4",
    thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRn2_Du5XV0CdBAFyfnNZjqc7wgqvsjcS7cvHwZeut2Fg&s",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Bean1997.srt",
    category: "Family"
  },
 {
    title: "Mr Bean's Holiday (2007)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/mr.-bean.s.-holiday.-2007.1080p.-blu-ray.-h-264.-aac-rarbg/Mr.Bean.s.Holiday.2007.1080p.BluRay.H264.AAC-RARBG.mp4",
    thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZqfR0why0QUOiqZQ6_uTQqYE1vVSBhbjBfNjbq1GlbA&s=10",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Mr.Beans.Holiday.ENG.srt",
    category: "Family"
  },
  {
    title: "Johnny English (2003)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/johnny.-english.-2003.1080p.-blu-ray.-h-264.-aac-rarbg/Johnny.English.2003.1080p.BluRay.H264.AAC-RARBG.mp4",
    thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSRkM84X2144nXMTstkQ-HGqZ9C5bQYi93RD3erKRbmA&s=10",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Family"
  },
  
  {
    title: "Johnny English Strikes Again (2018)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/johnny.-english.-strikes.-again.-2018.1080p.-blu-ray.-h-264.-aac-rarbg/Johnny.English.Strikes.Again.2018.1080p.BluRay.H264.AAC-RARBG.mp4",
    thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHErTvEtNuY9EoXO4WhL14cuxSuZi7PJyaWhTsfexqWg&s",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Family"
  },
 {
    title: "Bridge To Terabithia",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://ia801609.us.archive.org/27/items/bridge-to-terabithia_202609/Bridge%20To%20Terabithia.mp4",
    thumb: "https://image.tmdb.org/t/p/original/1pna5dn5IZsFhx9sLMIbzEN6PQP.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Family",
  },
{
    title: "Ratatouille (2007)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/ratatouille.-2007.720p.-blu-ray.x-264.-yify/Ratatouille.2007.720p.BluRay.x264.YIFY.mp4",
    thumb: "https://bhpcollectibles.com/wp-content/uploads/2023/06/sr_1570765_large.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Family",
  },
  {
    title: "9 (2009)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/9.2009.1080p.-blu-ray.x-264.-yify/9.2009.1080p.BluRay.x264.YIFY.mp4",
    thumb: "https://m.media-amazon.com/images/M/MV5BODUyYzVjY2MtYmY3Mi00N2FjLThkYjQtNmFlMzNjMTI1YjM4XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    subtitle: "https://archive.org/download/9.2009.1080p.-blu-ray.x-264.-yify/9.2009.1080p.BluRay.x264.YIFY.srt",
    category: "Family",
  },
  {
    title: "Astro Boy (2009)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/astro-boy-2009_202202/Astro%20Boy%20%282009%29.mp4",
    thumb: "https://anime.astronerdboy.com/wp-content/uploads/2009/10/Astro-Boy-2009-Poster.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Family",
  },
{
    title: "The Love Bug (1968)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn720402.ca.archive.org/0/items/how-to-train-your-dragon-2010_202106/%281968%29%20THE%20LOVE%20BUG.mp4",
    thumb: "https://www.themoviedb.org/t/p/original/2XQCa1BQrsJUFx1c47Hsmi1LVXm.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category:  "Family",
  },
  {
    title: "Herbie Rides Again (1974)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn720402.ca.archive.org/0/items/how-to-train-your-dragon-2010_202106/%281974%29%20HERBIE%20RIDES%20AGAIN.mp4",
    thumb: "https://i.ebayimg.com/images/g/LeUAAOSwNARnTiXL/s-l1200.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category:  "Family",
  },
  {
    title: "Herbie Goes To Monte Carlo (1977)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn720402.ca.archive.org/0/items/how-to-train-your-dragon-2010_202106/%281977%29%20HERBIE%20GOES%20TO%20MONTE%20CARLO.mp4",
    thumb: "https://i.ytimg.com/vi/Kcd2CxSEvOI/maxresdefault.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category:  "Family",
  },
  {
    title: "Herbie Goes Bananas (1980)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn720402.ca.archive.org/0/items/how-to-train-your-dragon-2010_202106/%281980%29%20HERBIE%20GOES%20BANANAS.mp4",
    thumb: "https://i.ytimg.com/vi/0COCOv2dmjQ/maxresdefault.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category:  "Family",
  },
  {
    title: "Abominable (2019)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn720402.ca.archive.org/0/items/how-to-train-your-dragon-2010_202106/ABOMINABLE%20%282019%29.mp4",
    thumb: "https://image.tmdb.org/t/p/original/8Pn2weHVKWidOKodiSPYMajdiVh.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category:  "Family",
  },
  {
    title: "Aliens In The Attic (2009)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn720402.ca.archive.org/0/items/how-to-train-your-dragon-2010_202106/ALIENS%20IN%20THE%20ATTIC%20%282009%29.mp4",
    thumb: "https://m.media-amazon.com/images/M/MV5BZDBiMDU0ZDAtZjVkNi00ZWRjLTk0N2UtZDEyZmM4Zjk2MWI2XkEyXkFqcGc@._V1_.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category:  "Family",
  },
  {
    title: "An American Tail (1986)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn720402.ca.archive.org/0/items/how-to-train-your-dragon-2010_202106/AN%20AMERICAN%20TAIL%20%281986%29.mp4",
    thumb: "https://movieposterframes.com/cdn/shop/files/SNAP-27-40-B-32MM-NBG-F_dcb08874-3841-4bde-b2f5-436d660ec315_1445x.png?v=1713381555",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category:  "Family",
  },
  {
    title: "An American Tail 2 Fievel Goes West (1991)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn720402.ca.archive.org/0/items/how-to-train-your-dragon-2010_202106/AN%20AMERICAN%20TAIL%202%20_FIEVEL%20GOES%20WEST%20%281991%29.mp4",
    thumb: "https://thumbs.worthpoint.com/zoom/images5/1/0424/08/american-tail-fievel-goes-west-1991_1_42b4dc8a8a219816f1b87544586a3e61.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category:  "Family",
  },
  {
    title: "An American Tail 3 The Treasure Of Manhattan Island (1998)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn720402.ca.archive.org/0/items/how-to-train-your-dragon-2010_202106/AN%20AMERICAN%20TAIL%203%20_THE%20TREASURE%20OF%20MANHATTAN%20ISLAND%20%281998%29.mp4",
    thumb: "https://images.fanart.tv/fanart/an-american-tail-the-treasure-of-manhattan-island-665cea8b01b5c.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category:  "Family",
  },
  {
    title: "An American Tail 4 The Mystery Of The Night Monster (1999)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn720402.ca.archive.org/0/items/how-to-train-your-dragon-2010_202106/AN%20AMERICAN%20TAIL%204%20_THE%20MYSTERY%20OF%20THE%20NIGHT%20MONSTER%20%281999%29.mp4",
    thumb: "https://flixpatrol.com/title/an-american-tail-the-mystery-of-the-night-monster/ogimage/",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category:  "Family",
  },
  {
    title: "Beethoven (1992)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn720402.ca.archive.org/0/items/how-to-train-your-dragon-2010_202106/BEETHOVEN%20%281992%29.mp4",
    thumb: "https://m.media-amazon.com/images/S/pv-target-images/bf91697b361d343cde64cf1a90625fdfde3dddf9e1351907cfb3c732840e69b5.jpg",
    subtitle: "https://archive.org/download/THE%20MUPPET%20MOVIE%20%281979%29.srt",
    category:  "Family",
  },
  {
    title: "Beethoven's 2nd (1993)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn720402.ca.archive.org/0/items/how-to-train-your-dragon-2010_202106/BEETHOVEN%27S%202ND%20%281993%29.mp4",
    thumb: "https://m.media-amazon.com/images/I/51t6YVzQ2TL.jpg_BO30,255,255,255_UF900,850_SR1910,1000,0,C_QL100_.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category:  "Family",
  },
  {
    title: "Bolt (2008)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn720402.ca.archive.org/0/items/how-to-train-your-dragon-2010_202106/BOLT%20%282008%29.mp4",
    thumb: "https://3.bp.blogspot.com/-1Rf9ZhYgnNk/Ua9yU0vsI4I/AAAAAAAAS2Y/Zm5mwJQZ5I4/s1600/1328780278.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category:  "Family",
  },
  {
    title: "Cars (2006)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/CARS%20%282006%29.mp4",
    thumb: "https://bhpcollectibles.com/wp-content/uploads/2023/06/sr_1597559_large.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category:  "Family",
  },
  {
    title: "Cars 2 (2011)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn720402.ca.archive.org/0/items/how-to-train-your-dragon-2010_202106/CARS%202%20%282011%29.mp4",
    thumb: "https://images.citiesbox.com/poster9/cars-2-2011-ds32-4.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category:  "Family",
  },
  {
    title: "Cars 3 (2017)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn720402.ca.archive.org/0/items/how-to-train-your-dragon-2010_202106/CARS%203%20%282017%29.mp4",
    thumb: "https://media.karousell.com/media/photos/products/2025/1/30/cars_3_2017_movie_poster_2side_1738214814_5daa3a1f_progressive.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category:  "Family",
  },
  {
    title: "Cats And Dogs (2001)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn720402.ca.archive.org/0/items/how-to-train-your-dragon-2010_202106/CATS%20AND%20DOGS%20%282001%29.mp4",
    thumb: "https://v3img.voot.com/jioimage/newcpp/6497000a4b3c75387b592bb9/6497000a4b3c75387b592bb9_1687618060185_aa.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category:  "Family",
  },
  {
    title: "Cats And Dogs 2 The Revenge Of Kitty Galore (2010)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn720402.ca.archive.org/0/items/how-to-train-your-dragon-2010_202106/CATS%20AND%20DOGS%202%20THE%20REVENGE%20OF%20KITTY%20GALORE%20%282010%29.mp4",
    thumb: "https://images.plex.tv/photo?size=large-1280&url=https://metadata-static.plex.tv/7/gracenote/7650664edf95d3e5bc1cc9d0a66b8608.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category:  "Family",
  },
  {
    title: "Cats And Dogs 3 Paws Unite! (2020)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn720402.ca.archive.org/0/items/how-to-train-your-dragon-2010_202106/CATS%20AND%20DOGS%203%20PAWS%20UNITE%21%20%282020%29.mp4",
    thumb: "https://1.bp.blogspot.com/-MvJpotik8gw/X2aq9UYfW4I/AAAAAAAAEcY/gKWQAYHcP9YCNOTzVX9LucXwRlYEvUa5QCLcBGAsYHQ/w1200-h630-p-k-no-nu/cats_and_dogs_three_paws_unite_xlg.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category:  "Family",
  },
  {
    title: "Cats And Dogs The Revenge Of Kitty Galore (2010)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn720402.ca.archive.org/0/items/how-to-train-your-dragon-2010_202106/CATS%20AND%20DOGS%20THE%20REVENGE%20OF%20KITTY%20GALORE%20%282010%29.mp4",
    thumb: "https://ntvb.tmsimg.com/assets/p7995627_v_h10_ab.jpg?w=960&h=540",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category:  "Family",
  },
  {
    title: "E T The Extra Terrestrial (1982)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    //src: "https://archive.org/download/e.-t.-l-extra-terrestre-1982/E.T.%20l%27Extra-Terrestre%20%281982%29.mp4",
    src: "https://archive.org/download/My-Favorite-Movies_202503/E.T%20The%20Extra%20Terrestrial.mp4",
    thumb: "https://www.vintagemovieposters.co.uk/wp-content/uploads/2022/12/IMG_0175-scaled.jpeg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category:  "Family",
  },
  {
    title: "Escape To Witch Mountain (1975)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn720402.ca.archive.org/0/items/how-to-train-your-dragon-2010_202106/ESCAPE%20TO%20WITCH%20MOUNTAIN%20%281975%29.mp4",
    thumb: "https://pastposters.com/cdn/shop/files/escape-to-witch-mountain-cinema-quad-movie-poster-_1_BL.jpg?v=1730038214&width=1445",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category:  "Family",
  },
  {
    title: "Finding Nemo (2003)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn720402.ca.archive.org/0/items/how-to-train-your-dragon-2010_202106/FINDING%20NEMO%20%282003%29.mp4",
    thumb: "https://boonsartshop.com/wp-content/uploads/imported/3/ORIGINAL-MOVIE-POSTER-FINDING-NEMO-2003-UNFOLDED-EUROPEAN-ADVANCE-ONE-SHEET-174896581403.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category:  "Family",
  },
  {
    title: "Happy Feet (2006)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn720402.ca.archive.org/0/items/how-to-train-your-dragon-2010_202106/HAPPY%20FEET%20%282006%29.mp4",
    thumb: "http://pastposters.com/cdn/shop/files/happy-feet-cinema-quad-movie-poster-_3.jpg?v=1730250643",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category:  "Family",
  },
  {
    title: "Happy Feet 2 (2011)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn720402.ca.archive.org/0/items/how-to-train-your-dragon-2010_202106/HAPPY%20FEET%202%20%282011%29.mp4",
    thumb: "https://s.movieinsider.com/images/p/64980_m1317862024.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category:  "Family",
  },
  {
    title: "Happy Halloween Scooby Doo! (2020)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn720402.ca.archive.org/0/items/how-to-train-your-dragon-2010_202106/HAPPY%20HALLOWEEN%20SCOOBY-DOO%21%20%282020%29.mp4",
    thumb: "https://www.hirescovers.net/gallery/albums/userpics/10001/normal_Happy_Halloween__Scooby-Doo__bd__2020_.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category:  "Family",
  },
  {
    title: "Home Alone (1990)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn720402.ca.archive.org/0/items/how-to-train-your-dragon-2010_202106/HOME%20ALONE%20%281990%29.mp4",
    thumb: "https://i.etsystatic.com/35681979/r/il/ea5c64/3914908312/il_1080xN.3914908312_agd1.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category:  "Family",
  },
  {
    title: "Home Alone 2 Lost In New York (1992)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn720402.ca.archive.org/0/items/how-to-train-your-dragon-2010_202106/HOME%20ALONE%202%20_LOST%20IN%20NEW%20YORK%20%281992%29.mp4",
    thumb: "https://www.picclickimg.com/JowAAeSwWSBn7~1~/HOME-ALONE-2-LOST-IN-NEW-YORK-1992.webp",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category:  "Family",
  },
  {
    title: "How To Train Your Dragon (2010)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn720402.ca.archive.org/0/items/how-to-train-your-dragon-2010_202106/HOW%20TO%20TRAIN%20YOUR%20DRAGON%20%282010%29.mp4",
    thumb: "https://boonsartshop.com/wp-content/uploads/imported/2/ORIGINAL-MOVIE-POSTER-HOW-TO-TRAIN-YOUR-DRAGON-2010-UNFOLDED-INTL-DS-TEASER-ONE-185003541772.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category:  "Family",
  },
  {
    title: "How To Train Your Dragon 2 (2014)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn720402.ca.archive.org/0/items/how-to-train-your-dragon-2010_202106/HOW%20TO%20TRAIN%20YOUR%20DRAGON%202%20%282014%29.mp4",
    thumb: "https://i5.walmartimages.com/asr/9aa2e9e9-3ccf-4ebc-bd44-7194d829fd2d_1.a404e41344050be1f53f1c85d5e9c814.jpeg?odnHeight=612&odnWidth=612&odnBg=FFFFFF",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category:  "Family",
  },
  {
    title: "How To Train Your Dragon 3 The Hidden World (2019)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn720402.ca.archive.org/0/items/how-to-train-your-dragon-2010_202106/HOW%20TO%20TRAIN%20YOUR%20DRAGON%203%20_THE%20HIDDEN%20WORLD%20%282019%29.mp4",
    thumb: "https://i.etsystatic.com/53443241/r/il/0bcf8c/6236079280/il_fullxfull.6236079280_hvwg.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category:  "Family",
  },
  {
    title: "Inside Out (2015)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn720402.ca.archive.org/0/items/how-to-train-your-dragon-2010_202106/INSIDE%20OUT%20%282015%29.mp4",
    thumb: "https://webneel.com/daily/sites/default/files/images/daily/06-2015/2-inside-out-animation-movie-poster.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category:  "Family",
  },
  {
    title: "It's A Very Merry Muppet Christmas Movie (2002)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn720402.ca.archive.org/0/items/how-to-train-your-dragon-2010_202106/IT%27S%20A%20VERY%20MERRY%20MUPPET%20CHRISTMAS%20MOVIE%20%282002%29.mp4",
    thumb: "https://images.plex.tv/photo?size=large-1280&url=https://metadata-static.plex.tv/a/gracenote/acbc686f69d31b0bc545e5f81fca10ac.jpg",
    subtitle: "https://archive.org/download/THE%20MUPPET%20CHRISTMAS%20CAROL%20%281992%29%20Extended%20Cut.srt",
    category:  "Family",
  },
  {
    title: "Kermit's Swamp Years (2002)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn720402.ca.archive.org/0/items/how-to-train-your-dragon-2010_202106/KERMIT%27S%20SWAMP%20YEARS%20%282002%29.mp4",
    thumb: "https://images.fanart.tv/fanart/kermits-swamp-years-6621272ed5497.jpg",
    subtitle: "https://archive.org/download/KERMIT%27S%20SWAMP%20YEARS%20%282002%29.srt",
    category:  "Family",
  },
  {
    title: "Lego Batman The Movie Dc Super Heroes Unite (2013)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn720402.ca.archive.org/0/items/how-to-train-your-dragon-2010_202106/LEGO%20BATMAN%20THE%20MOVIE%20%E2%80%93%20DC%20SUPER%20HEROES%20UNITE%20%282013%29.mp4",
    thumb: "https://www.moviemistakes.com/images/titles/social/9837.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category:  "Family",
  },
  {
    title: "Mary Poppins (1964)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/MARY%20POPPINS%20%281964%29.mp4",
    thumb: "https://c8.alamy.com/comp/R9B8KK/original-film-title-mary-poppins-english-title-mary-poppins-year-1964-director-robert-stevenson-credit-walt-disney-productions-album-R9B8KK.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category:  "Family",
  },
  {
    title: "Mary Poppins Returns (2018)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn720402.ca.archive.org/0/items/how-to-train-your-dragon-2010_202106/MARY%20POPPINS%20RETURNS%20%282018%29.mp4",
    thumb: "https://www.cinemapostergallery.co.uk/wp-content/uploads/2022/02/Mary-Poppins-Returns-2018-UK-Quad-Poster-Framed.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category:  "Family",
  },
  {
    title: "Minions (2015)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn720402.ca.archive.org/0/items/how-to-train-your-dragon-2010_202106/MINIONS%20%282015%29.mp4",
    thumb: "https://mir-s3-cdn-cf.behance.net/project_modules/disp/2f44a621118789.562fbcb9eb15e.png",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category:  "Family",
  },
  {
    title: "Monsters Vs Aliens (2009)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn720402.ca.archive.org/0/items/how-to-train-your-dragon-2010_202106/MONSTERS%20VS.%20ALIENS%20%282009%29.mp4",
    thumb: "https://media-cache.cinematerial.com/p/500x/2h9ukq9q/monsters-vs-aliens-poster.jpg?v=1456318060",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category:  "Family",
  },
  {
    title: "Muppet Treasure Island (1996)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn720402.ca.archive.org/0/items/how-to-train-your-dragon-2010_202106/MUPPET%20TREASURE%20ISLAND%20%281996%29.mp4",
    thumb: "http://www.impawards.com/1996/posters/muppet_treasure_island_ver2.jpg",
    subtitle: "https://archive.org/download/MUPPET%20TREASURE%20ISLAND%20%281996%29.srt",
    category:  "Family",
  },
  {
    title: "Muppets From Space (1999)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn720402.ca.archive.org/0/items/how-to-train-your-dragon-2010_202106/MUPPETS%20FROM%20SPACE%20%281999%29.mp4",
    thumb: "https://i.ytimg.com/vi/OsuJhBFJaYU/maxresdefault.jpg",
    subtitle: "https://archive.org/download/MUPPETS%20FROM%20SPACE%20%281999%29.srt",
    category:  "Family",
  },
  {
    title: "Muppets Most Wanted (2014)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn720402.ca.archive.org/0/items/how-to-train-your-dragon-2010_202106/MUPPETS%20MOST%20WANTED%20%282014%29.mp4",
    thumb: "https://s1.bwallpapers.com/wallpapers/2014/01/04/muppets-most-wanted-2014-movie_110501.jpg",
    subtitle: "https://archive.org/download/MUPPETS%20FROM%20SPACE%20%281999%29.srt",
    category:  "Family",
  },
  {
    title: "Minions The Rise Of Gru (2022)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn720402.ca.archive.org/0/items/how-to-train-your-dragon-2010_202106/Minions%20-%20The%20Rise%20of%20Gru%20%282022%29%20%282160p%20BluRay%20x265%2010bit%20HDR%20Tigole%29.mp4",
    thumb: "http://thenewportroxy.com/wp-content/uploads/2022/06/Minions-The-Rise-of-Gru-movie-film-comedy-animation-2022-trailer-poster-2.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category:  "Family",
  },
  {
    title: "Return From Witch Mountain (1978)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn720402.ca.archive.org/0/items/how-to-train-your-dragon-2010_202106/RETURN%20FROM%20WITCH%20MOUNTAIN%20%281978%29.mp4",
    thumb: "https://i.ytimg.com/vi/1cqji85lOKo/maxresdefault.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category:  "Family",
  },
  {
    title: "Rudolph The Red Nosed Reindeer (1964)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn720402.ca.archive.org/0/items/how-to-train-your-dragon-2010_202106/RUDOLPH%20THE%20RED-NOSED%20REINDEER%20%281964%29.mp4",
    thumb: "https://m.media-amazon.com/images/I/51wDDiAZ8dL._BO30,255,255,255_UF900,850_SR1910,1000,0,C_ZA12,500,900,420,420,AmazonEmber,50,4,0,0_PIRIOFOURANDHALF-medium,BottomLeft,30,-20_QL100_.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category:  "Family",
  },
  {
    title: "Rudolph The Red Nosed Reindeer The Movie (1998)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn720402.ca.archive.org/0/items/how-to-train-your-dragon-2010_202106/RUDOLPH%20THE%20RED-NOSED%20REINDEER%20THE%20MOVIE%20%281998%29.mp4",
    thumb: "https://1.bp.blogspot.com/-y-QxAEYweyY/UrdydG95qkI/AAAAAAAAGEk/IZxf7xlx7xs/w1200-h630-p-k-no-nu/rudolph-the-red-nosed-reindeer-the-movie-movie-poster-1998-1020204732.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category:  "Family",
  },
 
  {
    title: "Scoob! (2020)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn720402.ca.archive.org/0/items/how-to-train-your-dragon-2010_202106/SCOOB%21%20%282020%29.mp4",
    thumb: "https://media.karousell.com/media/photos/products/2024/10/27/scoob_2020_movie_poster_2sided_1730010897_238c0d4c_progressive.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category:  "Family",
  },
  {
    title: "Snoopy Come Home (1972)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn720402.ca.archive.org/0/items/how-to-train-your-dragon-2010_202106/SNOOPY%20COME%20HOME%20%281972%29.mp4",
    thumb: "https://thumbs.worthpoint.com/zoom/images2/1/0423/18/original-movie-poster-snoopy-come_1_172df65d4e8212a3fcdffb32069bbe43.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category:  "Family",
  },
  {
    title: "Spirit Untamed (2021)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn720402.ca.archive.org/0/items/how-to-train-your-dragon-2010_202106/SPIRIT%20UNTAMED%20%282021%29.mp4",
    thumb: "https://cdn.flickeringmyth.com/wp-content/uploads/2021/06/spirit-untamed-header.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category:  "Family",
  },
  {
    title: "That Darn Cat (1965)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn720402.ca.archive.org/0/items/how-to-train-your-dragon-2010_202106/THAT%20DARN%20CAT%20%281965%29.mp4",
    thumb: "https://i.ytimg.com/vi/Wqw315ymxN4/maxresdefault.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category:  "Family",
  },
  {
    title: "The Brave Little Toaster (1987)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn720402.ca.archive.org/0/items/how-to-train-your-dragon-2010_202106/THE%20BRAVE%20LITTLE%20TOASTER%20%281987%29.mp4",
    thumb: "https://dvdcover.com/wp-content/uploads/The_Brave_Little_Toaster_1987_FS_R1-front-www.GetCovers.net_-950x645.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category:  "Family",
  },
  {
    title: "The Brave Little Toaster Goes To Mars (1998)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn720402.ca.archive.org/0/items/how-to-train-your-dragon-2010_202106/THE%20BRAVE%20LITTLE%20TOASTER%20GOES%20TO%20MARS%20%281998%29.mp4",
    thumb: "https://i.ytimg.com/vi/eVqadQBJ_DE/maxresdefault.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category:  "Family",
  },
  {
    title: "The Brave Little Toaster To The Rescue (1997)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn720402.ca.archive.org/0/items/how-to-train-your-dragon-2010_202106/THE%20BRAVE%20LITTLE%20TOASTER%20TO%20THE%20RESCUE%20%281997%29.mp4",
    thumb: "https://www.commonsensemedia.org/sites/default/files/styles/social_share_image/public/product-images/csm-movie/brave-little-toaster-rescue.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category:  "Family",
  },
  {
    title: "The Croods 2 A New Age (2020)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn720402.ca.archive.org/0/items/how-to-train-your-dragon-2010_202106/THE%20CROODS%202%20A%20NEW%20AGE%20%282020%29.mp4",
    thumb: "https://wallpapers.com/images/hd/the-croods-2-a-new-age-characters-vgz4nue44ugw7nag.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category:  "Family",
  },
  {
    title: "The Great Muppet Caper (1981)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn720402.ca.archive.org/0/items/how-to-train-your-dragon-2010_202106/THE%20GREAT%20MUPPET%20CAPER%20%281981%29.mp4",
    thumb: "https://thumbs.worthpoint.com/zoom/images1/1/0416/06/great-muppet-caper-movie-poster_1_a58e15b624306ca082ef2f6dc2f1bb65.jpg",
    subtitle: "https://archive.org/download/THE%20GREAT%20MUPPET%20CAPER%20%281981%29.srt",
    category:  "Family",
  },
  {
    title: "The Incredibles 1 (2004)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn720402.ca.archive.org/0/items/how-to-train-your-dragon-2010_202106/THE%20INCREDIBLES%201%20%282004%29.mp4",
    thumb: "https://boonsartshop.com/wp-content/uploads/imported/4/ORIGINAL-MOVIE-POSTER-THE-INCREDIBLES-2004-UNFOLDED-DS-ADVANCE-ONE-SHEET-PIXAR-174896497084-1536x1227.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category:  "Family",
  },
  {
    title: "The Incredibles 2 (2018)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn720402.ca.archive.org/0/items/how-to-train-your-dragon-2010_202106/THE%20INCREDIBLES%202%20%282018%29.mp4",
    thumb: "https://c8.alamy.com/comp/PA9K1K/release-date-june-15-2018-title-incredibles-2-studio-pixar-director-brad-bird-plot-bob-parr-mr-incredible-is-left-to-care-for-jack-jack-while-helen-elastigirl-is-out-saving-the-world-starring-poster-art-credit-image-pixarentertainment-pictures-PA9K1K.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category:  "Family",
  },
  {
    title: "The Iron Giant (1999)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn720402.ca.archive.org/0/items/how-to-train-your-dragon-2010_202106/THE%20IRON%20GIANT%20%281999%29.mp4",
    thumb: "https://www.prints4u.net/wp-content/uploads/2025/04/The-Iron-Giant-003.jpeg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category:  "Family",
  },
  {
    title: "The Muppet Christmas Carol (1992)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn720402.ca.archive.org/0/items/how-to-train-your-dragon-2010_202106/THE%20MUPPET%20CHRISTMAS%20CAROL%20%281992%29%20Extended%20Cut.mp4",
    thumb: "https://filmartgallery.com/cdn/shop/files/The-Muppet-Christmas-Carol-Vintage-Movie-Poster-Original_cbde8809.jpg?v=1741760112",
    subtitle: "https://archive.org/download/THE%20MUPPET%20CHRISTMAS%20CAROL%20%281992%29%20Extended%20Cut.srt",
    category:  "Family",
  },

  {
    title: "The Muppet Movie (1979)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn720402.ca.archive.org/0/items/how-to-train-your-dragon-2010_202106/THE%20MUPPET%20MOVIE%20%281979%29.mp4",
    thumb: "https://thumbs.worthpoint.com/zoom/images1/1/0518/08/muppet-movie-original-wall-poster_1_bb36761aeecd8a70997785a5c15101fa.jpg",
    subtitle: "https://archive.org/download/THE%20MUPPET%20MOVIE%20%281979%29.srt",
    category:  "Family",
  },
  {
    title: "The Muppets (2011)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn720402.ca.archive.org/0/items/how-to-train-your-dragon-2010_202106/THE%20MUPPETS%20%282011%29.mp4",
    thumb: "https://www.seekpng.com/png/detail/187-1879026_the-muppets-muppets-2011-poster.png",
    subtitle: "https://archive.org/download/THE%20MUPPET%20MOVIE%20%281979%29.srt",
    category:  "Family",
  },
  {
    title: "The Muppets Take Manhattan (1984)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn720402.ca.archive.org/0/items/how-to-train-your-dragon-2010_202106/THE%20MUPPETS%20TAKE%20MANHATTAN%20%281984%29.mp4",
    thumb: "https://images.citiesbox.com/poster8/the-muppets-take-manhattan-1984-ds11-2.jpg",
    subtitle: "https://archive.org/download/THE%20MUPPETS%20TAKE%20MANHATTAN%20%281984%29.srt",
    category:  "Family",
  },
  {
    title: "The Muppets' Wizard Of Oz (2005)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn720402.ca.archive.org/0/items/how-to-train-your-dragon-2010_202106/THE%20MUPPETS%27%20WIZARD%20OF%20OZ%20%282005%29.mp4",
    thumb: "https://www.moviemistakes.com/images/titles/social/6624.jpg",
    subtitle: "https://archive.org/download/THE%20MUPPETS%27%20WIZARD%20OF%20OZ%20%282005%29.srt",
    category:  "Family",
  },
  {
    title: "The Bob's Burgers Movie (2022)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn720402.ca.archive.org/0/items/how-to-train-your-dragon-2010_202106/The%20Bob%27s%20Burgers%20Movie%20%282022%29%20%281080p%20BluRay%20x265%2010bit%20Tigole%29.mp4",
    thumb: "https://static1.moviewebimages.com/wordpress/wp-content/uploads/article/lRayfXe6AgDihyHJpoxNv3WKJeP7ip.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category:  "Family",
  },
  {
    title: "Who Framed Roger Rabbit (1988)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn720402.ca.archive.org/0/items/how-to-train-your-dragon-2010_202106/Who%20Framed%20Roger%20Rabbit%20%281988%29%20%20%5B1080p%20x265%2010bit%20FS78%20Joy%5D.mp4",
    thumb: "https://images.squarespace-cdn.com/content/v1/51b3dc8ee4b051b96ceb10de/822cc49c-eefe-44d5-86d1-30e76aabe943/cool-who-framed-roger-rabbit-poster-art-from-artist-thomas-hodge.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category:  "Family",
  },
  {
    title: "Mrs Doubtfire Full Movie Hd",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/c45b4ac33d169f94d53ef02d5a613c4301b476eb47752f4056e9821db6231a2721caae849514723e/MRS....%20DOUBTFIRE..%20FULL%20MOVIE..%20HD.mp4",
    thumb: "https://image.tmdb.org/t/p/original/a4hdifBTny78ObMnMdbMUbo3H1h.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Comedy",
  },
{
    title: "Encino Man (1992)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/encino.-man.-1992.720p.-webrip.x-264.-aac-yts.-mx/Encino.Man.1992.720p.WEBRip.x264.AAC-%5BYTS.MX%5D.mp4",
    thumb: "https://image.tmdb.org/t/p/original/eIWkzF32Zt8IYA2n6OmwAEKq8gK.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Encino.Man.1992.1080p.WEBRip.x264-RARBG.srt",
    category: "Comedy",
    /*https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Encino.Man.1992.720p.HDTV.DD.5.1.x264-DNL.ENG.srt*/
  },
  {
    title: "Encino Woman (1996)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/encino_woman/Encino.Woman.1996.TVRip.AAC.AVC-JDLC83BKNY.mp4",
    thumb: "https://m.media-amazon.com/images/M/MV5BYTZjOTYzZjAtZWYwYS00YzIwLWI4OWQtMWQ0MzJhYmZlZjdjXkEyXkFqcGc@._V1_QL75_UY281_CR0,0,500,281_.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Comedy",
  },
  
  {
    title: "Ernest Goes To Camp (1987)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/ernest.-goes.-to.-camp.-1987.1080p.-blu-ray.x-265-rarbg-x-264/Ernest.Goes.To.Camp.1987.1080p.BluRay.x265-RARBG_x264.mp4",
    thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPFwz5CriYc2t1K0A-LoJ7Xmoi76Ds6So-R84wPxeAFA&s=10",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Family"
  }, 
{
    title: "Legend (1985)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/legend.-1985.-dc.-1080p.-blu-ray.x-264.-yify/Legend.1985.DC.1080p.BluRay.x264.YIFY.mp4",
    thumb: "https://images.squarespace-cdn.com/content/v1/634d99e9685b7a2bf0d1ae2d/3bce2cd2-d632-4682-a8c7-b06f19baeec2/Legend_Movie_Poster.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },

  {
    title: "The Adventures Of Baron Munchausen (1988)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn710008.ca.archive.org/0/items/the.-adventures.of.-baron.-munchausen.-1988.1080p.-blu-ray.x-264.-yify/The.Adventures.of.Baron.Munchausen.1988.1080p.BluRay.x264.YIFY.mp4",
    thumb: "https://www.rarefilmposters.com/wp-content/uploads/ADVENTURES-OF-BARON-MUNCHAUSEN-Quad.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/TheAdventuresofBaronMunchausen(1988)BRD1080pREMASTERED.srt",
    category: "unknown",
  },

  {
    title: "Charlie And The Chocolate Factory (2005)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/charlie-and-the-chocolate-factory-2005-720p-br-rip_202607/Charlie_and_the_Chocolate_Factory_2005_720p_BrRip.mp4",
    thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFWl00uJgT9rzW3Hag6AKVlwdIgmWRN0zWwXw9jwzKmQ&s=10",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Family"
  },
  {
    title: "Honey, I Shrunk The Kids",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    //src: "https://archive.org/download/honey-i-shrunk-the-kids-laserdisc-rf-capture/Honey%2C%20I%20Shrunk%20the%20Kids.mp4",
    src: "https://dn711105.ca.archive.org/0/items/My-Favorite-Movies_202503/Honey%2C%20I%20Shrunk%20The%20Kids%21.mp4",
    thumb: "https://m.media-amazon.com/images/S/pv-target-images/069768fd28111534f17f2c09a975bc4c732ae221b65ab16f1edb2ece47748475.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Family"
  },
  {
    title: "Daddy Day Care (2003)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/daddy-day-care-dvd/Daddy%20Day%20Care%20%282003%29.mkv",
    thumb: "https://s29288.pcdn.co/wp-content/uploads/2010/10/daddy-day-care-750px-750x422.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Comedy",
  },
  {
    title: "Diary Of A Wimpy Kid",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/diary-of-a-wimpy-kid_202512/DIARY_OF_A_WIMPY_KID.mp4",
    thumb: "https://images.citiesbox.com/poster8/diary-of-a-wimpy-kid-2021-0.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Comedy",
  },
  {
    title: "Shallow Hal",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/shallow-hal-dvd/SHALLOW_HAL.mp4",
    thumb: "https://pastposters.com/cdn/shop/files/shallow-hal-cinema-quad-movie-poster-_1.jpg?v=1729992627&width=1445",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Comedy",
  },

   {
      title: "DUMB & DUMBER 1994",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/lord-of-the-rings-two-towers-ext-2002-1080p-blu-ray-qebs-5-aac-51-ps-3-mp-4-fasm/1994%20%E2%80%A2%20Dumb%20and%20Dumber%20%E2%80%A2%20%28EXTENDED%2C%20Farce%2C%20Buddy%20Comedy%2C%20Slapstick%2C%20Comedy%29%20%E2%80%A2%20Jim%20Carrey%2C%20Jeff%20Daniels%2C%20Lauren%20Holly.mp4",
      thumb: "https://shatpod.com/movies/wp-content/uploads/Dumb-and-Dumber-Poster-1994.jpg",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category: "Comedy"
    },
    {
      title: "Mask 1994",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/doctor-dolittle-1967/THE%20MASK%20%281994%29.mp4",
      thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZyri5fIjghGEykuu2-hiIEK0GsNkWRUX_Am8jbkn5SQ&s=10",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category: "Comedy"
    },
    {
      title: "The Gods Must Be Crazy(1980)",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://dn710609.ca.archive.org/0/items/the.-gods.-must.-be.-crazy.-1980.-hdrip.-xvi-d.-b-4-nd-1-t-69/The.Gods.Must.Be.Crazy.1980.HDRip.XviD.B4ND1T69.mp4",
      thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSo8fRfjMCydTBBdFOk8cstgUX-dXed2LjVqRgR8zI9vEuY6XsDAeuF66wt&s=10",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/The.Gods.Must.Be.Crazy.1984.srt",
      category: "Comedy",
      // Blur-panel timecodes. The panel is invisible (opacity 0) by default.
      // Between each "start" and "end" (m:ss or h:mm:ss) it becomes active at the given
      // "opacity" (1 = full blur, lower = more transparent; defaults to 1 if omitted).
      // "end" is optional (omit = until the video ends). Add as many ranges as you like.
      blurTimecodes: [
        { start: "0:30", end: "1:00", opacity: 0.9 },
        { start: "1:45", end: "2:30", opacity: 0.6 },
        { start: "3:30", end: "4:15", opacity: 1.0 },
        { start: "5:45", end: "6:30", opacity: 0.5 },
        { start: "7:00", end: "7:44", opacity: 1.0 }
      ]
    },
    {   
      title: "The Gods Must Be Crazy 2(1989)",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://dn710008.ca.archive.org/0/items/Popcornarchive-theGodsMustBeCrazy21989/Popcornarchive-theGodsMustBeCrazy21989.mp4",
      thumb: "https://californiaherps.com/films/filmimages/godsmustbecrazyII.jpg",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/The%20Gods%20Must%20Be%20Crazy%20II%20(1989).srt",
      category: "Comedy"
    },
    {
      title: "The Gods Must Be Crazy3(1991)",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://dn721605.ca.archive.org/0/items/GodsMustBeCrazy3CrazySafari/Gods%20Must%20Be%20Crazy%203%20-%20Crazy%20Safari.mp4",
      thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrMugptVH1zegCveYbzUmrUjwCsbBq7WONVTls1B0gHkbv5N61zrT-S5k&s=10",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category: "Comedy"
    },
    {
      title: "The Gods Must Be Crazy4(1993)",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://dn710902.ca.archive.org/0/items/GodsMustBeCrazy4CrazyHongKong/Gods%20Must%20Be%20Crazy%204%20-%20Crazy%20Hong%20Kong.mp4",
      thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNvenMPjU-a11MY4NMbFEKL_UKHXxJMvW7w9awMlQqPQ&s=10",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category: "Comedy"
    },
{
    title: "Grown Ups (2010)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/grown-ups-2010-720p-blu-ray-yts.-mx/Grown%20Ups%20%282010%29/Grown.Ups.2010.720p.BrRip.x264.BOKUTOX.YIFY.mp4",
    thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0JBrEauOJbhLJ9elSEtlqB16WrUf4mdjdPwbHsPLbGQ&s=10",
    subtitle: "https://archive.org/download/grown-ups-2010-720p-blu-ray-yts.-mx/Grown%20Ups%20%282010%29/Grown.Ups.2010.720p.BrRip.x264.BOKUTOX.YIFY.srt",
    category: "Comedy",
  },
  {
    title: "Grown Ups 2 (2013)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/grown-ups-2-2013-720p-blu-ray-yts.-mx_20231030/Grown%20Ups%202%20%282013%29/Grown.Ups.2.2013.720p.BluRay.x264.YIFY.mp4",
    thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQeDV1wQPQZLIeL9bR7ytw9CxESgp8aB8yk_XyvmD6Qg&s=10",
    subtitle: "https://archive.org/download/grown-ups-2010-720p-blu-ray-yts.-mx/Grown%20Ups%20%282010%29/Grown.Ups.2010.720p.BrRip.x264.BOKUTOX.YIFY.srt",
    category: "Comedy",
  },
 {
    title: "Bad Teacher (2011)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/bad.-teacher.-2011.1080p.-blu-ray.x-264-yts.-am_202608/Bad.Teacher.2011.1080p.BluRay.x264-%5BYTS.AM%5D.mp4",
    thumb: "https://www.dvd-covers.org/d/275642-2/Copy_of_Bad_Teacher_Blu-Ray_Cover_2011.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Comedy",
  },
  {
    title: "Happy Gilmore (1996)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/big-daddy-1999-1080p-blu-ray-yts.-mx/Happy%20Gilmore%20%281996%29%20%5B1080p%5D%20%5BBluRay%5D%20%5B5.1%5D%20%5BYTS.MX%5D/Happy.Gilmore.1996.1080p.BluRay.x264.AAC5.1-%5BYTS.MX%5D.mp4",
    thumb: "https://m.media-amazon.com/images/I/71XbqC0fGTL._AC_UF894,1000_QL80_.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Big Daddy (1999)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/big-daddy-1999-1080p-blu-ray-yts.-mx/Big%20Daddy%20%281999%29%20%5B1080p%5D%20%5BYTS.AG%5D/Big.Daddy.1999.1080p.BluRay.x264-%5BYTS.AG%5D.mp4",
    thumb: "https://postermemorabilia.com/cdn/shop/products/big_daddy_1_5250x.jpg?v=1594506449",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Comedy",
  },
  {
    title: "Freaky Friday (2003)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/mean.-girls.-2024.720p.-blu-ray.x-264.-aac-yts.-mx/Freaky.Friday.2003.720p.BluRay.x264-%5BYTS.AM%5D.mp4",
    thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0ct5lREobqzXh33U-TTVRiHVAYaehBExsWqqsdd8xjA&s=10",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Comedy",
  },
  {
    title: "Mean Girls (2004)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/mean.-girls.-2024.720p.-blu-ray.x-264.-aac-yts.-mx/Mean.Girls.2004.720p.BrRip.x264.YIFY.mp4",
    thumb: "https://i.etsystatic.com/49204045/r/il/936b93/5932164374/il_fullxfull.5932164374_9sx8.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Comedy",
  },
  {
    title: "Mean Girls 2 (2011)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/mean.-girls.-2024.720p.-blu-ray.x-264.-aac-yts.-mx/Mean.Girls.2.2011.720p.WEBRip.x264.AAC-%5BYTS.MX%5D.mp4",
    thumb: "https://m.media-amazon.com/images/S/pv-target-images/d2ede638147dd29496e046b392620700d4747741ac56ea191ae289c873a7ab87.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Comedy",
  },
  {
    title: "Mean Girls (2024)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/mean.-girls.-2024.720p.-blu-ray.x-264.-aac-yts.-mx/Mean.Girls.2024.720p.BluRay.x264.AAC-%5BYTS.MX%5D.mp4",
    thumb: "https://chssphinx.com/wp-content/uploads/2024/02/estreno-mean-girls-musical-critica-1024x683-1.webp",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Comedy",
  },

  {
    title: "White Chicks (2004)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://ia600801.us.archive.org/31/items/white.-chicks.-2004.-unrated.-1080p.-webrip.x-264-rarbg_202605/White.Chicks.2004.UNRATED.1080p.WEBRip.x264-RARBG.mp4",
    thumb: "https://resizing.flixster.com/LQZxAPtD0re7YXCWW4NdF7kw1wE=/fit-in/352x330/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p34622_v_h8_ad.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Comedy"
  },
   {
    title: "Ronald The Barbarian (2011)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/ronal-barbaren-2011-720p-blu-ray-yts.-mx/Ronal.Barbaren.2011.720p.BluRay.x264.AAC-%5BYTS.MX%5D.mp4",
    thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLsvd-Bcgll9O4prS6pkCHTIO92r5dAF5oQO1p85RROA&s=10",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Comedy"
  },
  {
    title:"The Pursuit Of Happyness (2006)",
    AspectRatio: "squeeze", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn721602.ca.archive.org/0/items/Popcornarchive-thePursuitOfHappyness2006/Popcornarchive-thePursuitOfHappyness2006.mp4",
    thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUMX0GJoM28Iur0o1cFDPcGrMThxW8cm7nHcIv3B2i4A&s",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Drama",
  },
 {
    title: "Badlands (Malas Tierras) (1973)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/badlands-malas-tierras-1973-terrence-malick-spa/Badlands%20%28Malas%20tierras%29%201973%2C%20Terrence%20Malick%20%20SPA.mp4",
    thumb: "http://cartelesmix.es/images/CartelesM/malastierras73004.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Drama",
  },
  
 {
    title: "Enter The Dragon (1973)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/enter-the-dragon-1973_202409/ENTER%20THE%20DRAGON%20%20%281973%29.mp4",
    thumb: "https://filmartgallery.com/cdn/shop/files/Enter-the-Dragon-Vintage-Movie-Poster-Original_c1eb11aa_2000x.jpg?v=1741754058",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action"
  },
{
    title: "Game Of Death (1978)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/game.of.-death.-1978.-criterion.-1080p.-blu-ray.x-265-rarbg/Game.of.Death.1978.CRITERION.1080p.BluRay.x265-RARBG.mp4",
    thumb: "https://cdn.posteritati.com/posters/000/000/001/957/the-game-of-death-md-web.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action"
  },
{
    title: "Bruce Lee The Curse Of The Dragon (1993)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/bruce-lee-the-curse-of-the-dragon-1993/Bruce%20Lee%20The%20Curse%20of%20the%20Dragon%20%281993%29.mp4",
    thumb: "https://thumbs.worthpoint.com/zoom/images2/1/0816/26/dragon-bruce-lee-story-1993-one-sheet_1_729bccf23e005f3cb38d00e2e521525a.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action"
  },
  {
    title: "Operation Condor",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/armour-of-god-operation-condor/3.%20Operation%20Condor.mp4",
    thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyPJPC2o1DMm-bWXyrb11SREqKolcEGXX1Qnu70vWeew&s",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action"
  },
  {
    title: "Armour Of God (1987)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/Armour.Of.God.1987.DVDRiP/Armour.Of.God.1987.DVDRiP.mp4",
    thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMvnsl9dDyd-RyFuAlmeHRelYEeiXSqFO4f2hPg6kvnw&s",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action"
  },
  {
    title: "Jackie Chan Strange Film Show",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/jackie-chan-strange-film-show/Jackie%20Chan%20Strange%20Film%20Show.mp4",
    thumb: "https://vhx.imgix.net/criterionchannelchartersu/assets/249b1b69-a5ea-4a81-864c-94520d112c93-1779f526.jpg?auto=format,compress&fit=crop&h=360&q=70&w=640",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action"
  },
  {
    title: "Drunken Master(1978)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://ia800502.us.archive.org/23/items/drunken-master-1-and-2-geekjuicemedia/1.%20Drunken%20Master%20%E9%86%89%E6%8B%B3%201978%20%28GeekJuiceMedia%29%20%5BENG%20DUB%5D.mp4",
    thumb: "https://pic.bstarstatic.com/ugc/f794a812fe6bf19ab5c3050dcc500920.jpg@320w_180h_1e_1c_90q",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action"
  },
  {
    title: "Drunken Master 2 [cinemascope] (GeekJuiceMedia)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://ia600502.us.archive.org/23/items/drunken-master-1-and-2-geekjuicemedia/3.%20Drunken%20Master%202%20%5Bcinemascope%5D%20%28GeekJuiceMedia%29.mp4",
    thumb: "https://i.ebayimg.com/images/g/Ms8AAMXQxU9R8Bj5/s-l1200.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action"
  },
  {
    title: "Enter The Fat Dragon (1978)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://ia600609.us.archive.org/23/items/Enter-the-fat-dragon-1978-english-dub-and-subtitles/1.%20Enter%20The%20Fat%20Dragon%20%281978%20English%20dub%29.mp4",
    thumb: "https://1.bp.blogspot.com/-VcOZz7ho-vI/Xm_2EIhBlNI/AAAAAAAAZXA/FgnEc6U1sn0A-KngmKwm1jDuIsKH_RcRgCLcBGAsYHQ/w1200-h630-p-k-no-nu/Enter+the+Fat+Dragon+1978.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action"
  },
  {
    title: "Rush Hour (1998)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/My-Favorite-Movies_202503/Rush%20Hour%201.mp4",
    thumb: "https://i.etsystatic.com/61579341/r/il/127d15/7328191846/il_1080xN.7328191846_b7x9.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action"
  },
  {
    title: "Rush Hour 2 (2001)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/My-Favorite-Movies_202503/Rush%20Hour%202.mp4",
    thumb: "https://www.chisholm-poster.com/enlarge/CL85579.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action"
  },
  {
    title: "Rush Hour 3 (2007)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/My-Favorite-Movies_202503/Rush%20Hour%203.mp4",
    thumb: "https://ntvb.tmsimg.com/assets/p166593_v_h8_az.jpg?w=960&h=540",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action"
  },
  {
    title: "New Police Story",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/new-police-story_202409/NEW_POLICE_STORY.mp4",
    thumb: "https://image.airtel.tv/HUNGAMA/HUNGAMA_MOVIE_83850699/LANDSCAPE_169/83850699_1280x720.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action"
  },
  {
    title: "Jackie Chan's Mr Nice Guy (1997)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/JackieChansMr.NiceGuy1997DVDRip/Jackie%20Chan%27s%20Mr.Nice%20Guy%20%5B1997%5D%20-%20DVDRip.mp4",
    thumb: "https://i.ebayimg.com/images/g/6-0AAOSwf51glCEH/s-l1200.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action"
  },
  {
    title: "Rumble In The Bronx (1995)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/rumble-in-the-bronx-1995_202408/Rumble.In.The.Bronx.1995.DUBBED.1080p.BluRay.H264.AAC-RARBG%20-%20800p.mp4",
    thumb: "https://moviepostersaustralia.com/cdn/shop/files/RumbleintheBronx_1995_AusOneSheetVFconditionbottomofposter.webp?v=1759192397&width=720",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "The Medallion (2003)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/never-say-never-again-fan-edit-2026/Never%20Say%20Never%20Again%20%28Final%202026%29%20HB%20.mp4https://archive.org/download/the.-medallion.-2003.1080p.-blu-ray.x-264.-aac-yts.-mx/The.Medallion.2003.1080p.BluRay.x264.AAC-%5BYTS.MX%5D.mp4",
    thumb: "https://i.ytimg.com/vi/59LevcVDmMQ/maxresdefault.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Police Story (1985)",
   AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src:  "https://archive.org/download/police-story-1985-subtitled-and-dubbed-hong-kong-cut/2.%20Police%20Story%20%281985%29%20%5Bdubbed%5D.ia.mp4",
    thumb: "https://alternativemovieposters.com/wp-content/uploads/2024/09/poochamin_policestory.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Hand Of Death [Directed By John Woo] (dubbed)",
   AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src:  "https://archive.org/download/the-hand-of-death-directed-by-john-woo-dubbed/2.%20Hand%20of%20Death%20%5BDirected%20by%20John%20Woo%5D%20%28dubbed%29.mp4",
    thumb: "https://images.plex.tv/photo?size=large-1280&url=https://metadata-static.plex.tv/d/gracenote/d14620e8d1cb8ff6b52ca978160c2417.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Wheels On Meals Aka Spartan X ",
   AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src:  "https://archive.org/download/wheels-on-meals-aka-spartan-x-directed-by-sammo-hung/2.%20Wheels%20on%20Meals%20aka%20Spartan%20X%20%5BDirected%20by%20Sammo%20Hung%5D.mp4",
    thumb: "https://1.bp.blogspot.com/-BtFARZ9pgcE/XrL8xq_vBpI/AAAAAAAAHxg/Dhh2pNEWWKMlNPsx7eplztHYDvbvHe4MACLcBGAsYHQ/w1200-h630-p-k-no-nu/wheelsonmeals_poster.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "The Young Master",
   AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src:  "https://archive.org/download/the-young-master-1980-with-trailers/2.%20The%20Young%20Master%20%28DVDrip%20Dub%29.mp4",
    thumb: "https://i.ebayimg.com/images/g/y08AAOSwyQtVyVKv/s-l400.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "The Protector (1985)",
   AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src:  "https://archive.org/download/the-protector-1985-konplete-american-hong-kong-fusion-version-extra-sally-yeh-subplot/The%20Protector%20%281985%29%20%28Konplete%20American%20%26%20Hong%20Kong%20fusion%20version%29%20%28Extra%20Sally%20Yeh%20Subplot%29.mp4",
    thumb: "https://www.mauvais-genres.com/32896-large_default/the-protector-original-movie-poster-47x63-in-1985-james-glickenhaus-jackie-chan.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Jackie Chan's Police Force [DVDrip]",
   AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src:  "https://archive.org/download/jackie-chans-police-force-aka-police-story-export-cut/01.%20Jackie%20Chan%27s%20Police%20Force%20%5BDVDrip%5D.mp4",
    thumb: "https://m.media-amazon.com/images/I/71-3IAA79DL._AC_SL1500_.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "The Big Brawl Aka Battle Creek Brawl (1980)",
   AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src:  "https://archive.org/download/the-big-brawl-aka-battle-creek-brawl-jackie-chan-mako-jose-ferrer-larry-drake/The%20Big%20Brawl%20aka%20Battle%20Creek%20Brawl%20%5B1980%5D%20Jackie%20Chan%2C%20Mako%2C%20and%20Jos%C3%A9%20Ferrer.mp4",
    thumb: "https://kungfukingdom.com/wp-content/uploads/2024/01/The-Big-Brawl-movie-poster-765x486.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Master With Crack Fingers The Snake Fist Fighter & Cub Tiger",
   AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src:  "https://archive.org/download/master-with-crack-fingers-snake-fist-fighter-cub-tiger-from-kwang-tung/1.%20Master%20With%20Crack%20Fingers%20The%20Snake%20Fist%20Fighter%20%26%20Cub%20Tiger%20From%20Kwang%20Tung%20%282%20different%20cuts%20of%20Jackie%20Chan%27s%20first%20starring%20role%29.mp4",
    thumb: "https://www.theoneswelove.ch/api/v1/og?imageUrl=https://image.tmdb.org/t/p/w780/7nwBfUNyUl5VF4hUQb2eXBlUUgY.jpg&text=The+Cub+Tiger+from+Kwang+Tung&releaseYear=1973",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  }, 
  {													 
    title: "Secret (2007)",
   AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src:  "https://archive.org/download/secret.-2007.1080p.-blu-ray.-h-264.-aac-vxt/Secret.2007.1080p.BluRay.H264.AAC-VXT.mp4",
    thumb: "https://metadata-static.plex.tv/1/gracenote/1ab4e8e2c93beaeb81a736ed9586d502.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Animatrix Final Flight Of The Osiris 1280p",
   AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src:  "https://archive.org/download/final-flight-of-the-osiris-1280p/Animatrix%20Final%20Flight%20of%20the%20Osiris%201280p.mp4",
    thumb: "https://m.media-amazon.com/images/M/MV5BMTU5NDU2MDc4N15BMl5BanBnXkFtZTcwMDMwNjIyNw@@._V1_FMjpg_UX1000_.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Shorts",
  },
  {
    title: "Hey Ram (2000)",
   AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src:  "https://archive.org/download/hey-ram-2000-dv-drip-x-264-aac-5.1...-hon-3y/Hey%20Ram%202000%20DvDRip%20x264%20AAC%205.1...Hon3y.mp4",
    thumb: "https://images.moneycontrol.com/static-mcnews/2020/10/Hey-Ram.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Indian (1996)",												
   AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src:  "https://archive.org/download/indian-1996-tamil-true-web-dl-1080p/Indian%20%281996%29%20Tamil%20TRUE%20WEB-DL%20-%201080p.mp4",
    thumb: "https://m.media-amazon.com/images/M/MV5BZjFhMDUzNjEtYTEyYy00MzUzLTk0M2ItZjVmMjhiOWI2M2VlXkEyXkFqcGc@._V1_.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Dil Se (1998)",
   AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src:  "https://archive.org/download/dil-se-1998-dv-drip-x-264-ac-3-5.1-ddr/Dil%20Se%201998%20%20DvDRip%20x264%20AC3%205.1%20%5BDDR%5D.mp4",
    thumb: "https://m.media-amazon.com/images/M/MV5BNzg2NmQ0ZmUtNGEyNy00MzFjLWFkNzYtN2UyNDhiM2FmMzQ2XkEyXkFqcGc@._V1_.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Drama",
  },
  {
    title: "The Broken Arrow",
   AspectRatio: "fill", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src:  "https://archive.org/download/the-broken-arrow/The%20Broken%20Arrow.mp4",
    thumb: "https://pastposters.com/cdn/shop/files/JamieR___BrokenArrow_2.jpg?v=1746730047&width=1946",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Enemy Of The State (1998)",
   AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src:  "https://archive.org/download/enemy.-of.-the.-state.-1998.1080p.-br-rip.x-264.-bokutox.-yify/Enemy.Of.The.State.1998.1080p.BrRip.x264.BOKUTOX.YIFY.mp4",
    thumb: "https://moviemem.com/wp-content/uploads/2022/01/ENDOFTHEAFFAIRQUAD.jpg",
    subtitle: "https://archive.org/download/enemy.-of.-the.-state.-1998.1080p.-br-rip.x-264.-bokutox.-yify/Enemy.Of.The.State.1998.1080p.BrRip.x264.BOKUTOX.YIFY.srt",
    category: "Action",
  },
  {
    title: "Ben Hur (1959)",
   AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src:  "https://archive.org/download/national-treasure-book-of-secrets-2007-720p/Ben%20Hur%201959.mp4",
    thumb: "https://i5.walmartimages.com/seo/Ben-Hur-1959-11x14-Movie-Poster_90f63c79-3e17-4fbe-a2d0-1a0c479e24cb.5385828ee1731bd0b12312ff04b6f47e.jpeg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "The Adventures Of Robinson Crusoe (1954)",
   AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src:  "https://archive.org/download/doctor-dolittle-1967/The%20Adventures%20of%20Robinson%20Crusoe%20%281954%29.mp4",
    thumb: "https://img.moviepostershop.com/adventures-of-robinson-crusoe-movie-poster-1954-1020379481.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "National Treasure (2004)",
   AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src:  "https://archive.org/download/national-treasure-book-of-secrets-2007-720p/National%20Treasure%202004.mp4",
    thumb: "http://www.impawards.com/2004/posters/national_treasure_ver2.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "The Lone Ranger (2013)",
   AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src:  "https://dn720403.ca.archive.org/0/items/doctor-dolittle-1967/The%20Lone%20Ranger%202013.mp4",
    thumb: "https://i.pinimg.com/originals/58/cc/13/58cc13ecffc908afe2431819d336c8cf.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "The Bible In The Beginning (1966)",
   AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src:  "https://archive.org/download/doctor-dolittle-1967/The%20Bible%20-%20In%20The%20Beginning%201966.mp4",
    thumb: "https://img.hghlnd.com/imgix/https://detroitcatholic.nyc3.digitaloceanspaces.com/The-Bible-poster.jpg?w=2400&h=1350&fit=crop&crop=faces",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Drama",
  },
  {
    title: "The Iron Giant (1999)",
   AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src:  "https://archive.org/download/doctor-dolittle-1967/THE%20IRON%20GIANT%20%281999%29.mp4",
    thumb: "https://www.vintagemovieposters.co.uk/wp-content/uploads/2020/11/IMG_0668-scaled.jpeg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Constantine (2005)",
   AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src:  "https://archive.org/download/doctor-dolittle-1967/Constantine%20%282005%29.mp4",
    thumb: "https://images.kinorium.com/movie/poster/282447/h280_50513732.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Close Encounter Of The Third Kind (1977)",
   AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src:  "https://archive.org/download/doctor-dolittle-1967/CLOSE%20ENCOUNTER%20OF%20THE%20THIRD%20KIND%20%281977%29.mp4",
    thumb: "https://cdn.posteritati.com/posters/000/000/043/496/close-encounters-of-the-third-kind-md-web.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Jonah A VeggieTales Movie (2002)",
   AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src:  "https://dn720403.ca.archive.org/0/items/doctor-dolittle-1967/Jonah%20A%20VeggieTales%20Movie%20%282002%29.mp4",
    thumb: "https://i.ytimg.com/vi/lovD_tLxiog/maxresdefault.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Family",
  },
  {
    title: "Dracula Dead And Loving It (1995)",
   AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src:  "https://archive.org/download/dracula.-dead.-and.-loving.-it.-1995.1080p.-blu-ray.x-264.-aac-yts.-mx/Dracula.Dead.And.Loving.It.1995.1080p.BluRay.x264.AAC-%5BYTS.MX%5D.mp4",
    thumb: "https://images.fanart.tv/fanart/dracula-dead-and-loving-it-5123dfcd35549.png",
    subtitle: "https://archive.org/download/dracula.-dead.-and.-loving.-it.-1995.1080p.-blu-ray.x-264.-aac-yts.-mx/Dracula.Dead.And.Loving.It.1995.1080p.BluRay.x264.AAC-%5BYTS.MX%5D.srt",
    category: "Comedy",
  },
  {
    title: "What Lies Beneath",
   AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src:  "https://dn721802.ca.archive.org/0/items/what-lies-beneath_202210/What%20Lies%20Beneath.mp4",
    thumb: "https://www.cinemaclock.com/images/posters/1000x1500/40/what-lies-beneath-2000-us-poster.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Thriller",
  },
  {
    title: "Gate",
   AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src:  "https://archive.org/download/gate_20221003/Gate.mp4",
    thumb: "https://goauctionexcalibur.blob.core.windows.net/stock/37564-0-medium.jpg?v=63847927001433",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Thriller",
  },
  {
    title: "Drive (1997)",
   AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src:  "https://archive.org/download/drive-1997-mark-dacascos-kadeem-hardison-brittany-murphy/Drive%20%281997%29%20Mark%20Dacascos_.mp4",
    thumb: "https://dessineart.com/cdn/shop/products/Movie-Poster-White-Frame-Drive-Movie-Posters-Art.jpg?v=1642612860",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "(1997) The Saint Movie (1997)",
   AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src:  "https://archive.org/download/2017-the-saint-movie-1080p-spanish-or-english/%281997%29%20--------%20The%20Saint%20--%20movie.mp4",
    thumb: "https://www.historyforsale.com/productimages/large/275563.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Fists & Guts Widescreen",
   AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src:  "https://ia801804.us.archive.org/28/items/fists-and-guts-the-monk-outwits-every-trap-widescreen/FISTS%20%26%20GUTS%20%E4%B8%80%E8%86%BD%E4%BA%8C%E5%8A%9B%E4%B8%89%E5%8A%9F%E5%A4%AB%20%28The%20Monk%20Outwits%20Every%20Trap%29%20widescreen_.mp4",
    thumb: "https://m.media-amazon.com/images/S/pv-target-images/0eb7a21f8777f0e376b97ab55ae146f21ee8f0300398d77f2aab75b54a06b0ee._SX1080_FMjpg_.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Drunken Master (1978)",
   AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src:  "https://archive.org/download/drunken-master-1978-uncut-cantonese-subtitled-and-dubbed-in-english/2.%20Drunken%20Master%201978%20%5BDubbed%5D.mp4",
    thumb: "https://www.hirescovers.net/gallery/albums/userpics/55652/normal_Drunken_Master__1978__Blu-ray_RB.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Ghostbusters (1984)",
   AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src:  "https://archive.org/download/ghostbusters.-1984.-unrated.-mega.-720p.-blu-ray.x-264.-dual-lat.-yify/Ghostbusters.1984.UNRATED.MEGA.720p.BluRay.x264.Dual-lat.YIFY.mp4",
    thumb: "https://originalvintagemovieposters.com/wp-content/uploads/2019/09/Ghostbusters-3438LB.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "The Big Boss (English)",
   AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src:  "https://archive.org/download/the-big-boss-english-export-versions-with-2-different-dubs/The%20Big%20Boss%20%28English%20export%20versions%20with%202%20different%20Dubs%29.mp4",
    thumb: "https://easternheroes.com/wp-content/uploads/2018/03/s-l1600-4.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Wild Things (1998)",
   AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src:  "https://archive.org/download/wild.-things.-1998.720p.-blu-ray.x-264.-yify/Wild%20Things%20%281998%29/Wild.Things.1998.720p.BluRay.x264.YIFY.mp4",
    thumb: "https://i.etsystatic.com/35531575/r/il/2accc0/6673007504/il_340x270.6673007504_3kzv.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Dragonheart (1996)",
   AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src:  "https://archive.org/download/dragonheart.-1996.1080p.-br-rip.x-264.-bokutox.-yify/Dragonheart.1996.1080p.BrRip.x264.BOKUTOX.YIFY.mp4",
    thumb: "https://moviemem.com/wp-content/uploads/2023/02/DRAGONHEARTLC4.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Run Lola Run (1998)",
   AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src:  "https://archive.org/download/run.-lola.-run.-1998.1080p/Run.Lola.Run.1998.1080p.BluRay.x264-%5BYTS.AM%5D.mp4",
    thumb: "https://i.etsystatic.com/20994966/r/il/3e14b5/6984537900/il_1080xN.6984537900_di5s.jpg",
    subtitle: "https://archive.org/download/run.-lola.-run.-1998.1080p/Run.Lola.Run.1998.1080p.BluRay.HEVC.EAC3-SARTRE_eng-sdh.srt",
    category: "Action",
  },
  {
    title: "Wheels On Meals ",
   AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src:  "https://archive.org/download/wheels-on-meals-geekjuicemedia/Wheels%20On%20Meals%20%28GeekJuiceMedia%29.mp4",
    thumb: "https://www.filmvandaag.nl/api/og-image/movie/9156-wheels-on-meals.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "The Michael Wong Co Starring With Both Of Bruce Lee's Childern Double Feature! With Legacy Of Rage And Enter The Eagles (aka & Now You're Dead) [GeekJuiceMedia]",
   AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src:  "https://ia801005.us.archive.org/27/items/the-michael-wong-co-starring-with-both-of-bruce-lees-childern/The%20Michael%20Wong%20Co-Starring%20With%20Both%20of%20Bruce%20Lee%27s%20Childern%20Double%20Feature%21%20with%20Legacy%20Of%20Rage%20and%20Enter%20The%20Eagles%20%28AKA%20%26%20Now%20You%27re%20Dead%29%20%5BGeekJuiceMedia%5D.mp4",
    thumb: "https://alchetron.com/cdn/enter-the-eagles-a61ec86d-1f18-4ba3-b30c-f4ef020fee7-resize-750.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Big (1988)",
   AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src:  "https://archive.org/download/tom-hanks-in-big-rated-pg-extended-cut-movie-1988-familycomedy/4.Tom%20Hanks%20In%20Big%20%281988%29%20Extended%20Cut%20Edition.mp4",
    thumb: "https://i.etsystatic.com/17183553/r/il/1b0615/5722960079/il_1080xN.5722960079_4sdb.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Ninth Gate, The Roman Polanski (1999)",
   AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src:  "https://archive.org/download/ninth-gate-the-roman-polanski-1999/Ninth%20Gate%2C%20The%20-Roman%20Polanski%20%281999%29.mp4",
    thumb: "https://i.etsystatic.com/7356246/r/il/bcd7df/5010450594/il_1080xN.5010450594_b36r.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Song Of The South 1080 (2023)",
   AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src:  "https://archive.org/download/song-of-the-south-1080-2023-restoration-v-29-cc-h-264/_Song%20of%20the%20South%201080%202023%20RESTORATION%20v29%20CC%20h264.mp4",
    thumb: "https://image.tmdb.org/t/p/w1280/wysrMWOVdVHvewD1zDLRULcFKBA.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Little Big Man (1970)",
   AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src:  "https://archive.org/download/little-big-man-1970_202511/Little%20Big%20Man%20%281970%29/Little%20Big%20Man%20-%201970.mp4",
    thumb: "https://cine-images.com/wp-content/uploads/2020/12/little-big-man-belgeok.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Carry On Camping",
   AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src:  "https://archive.org/download/carry-on-camping/Carry%20On%20Camping.mp4",
    thumb: "https://media-cache.cinematerial.com/p/500x/ppken3bn/carry-on-camping-british-movie-poster.jpg?v=1622997201",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Comedy",
  },
  {
    title: "Carry On Behind",
   AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src:  "https://archive.org/download/carry-on-behind/Carry%20On%20Behind.mp4",
    thumb: "https://c8.alamy.com/comp/KGT479/carry-on-regardless-1961-film-poster-KGT479.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Comedy",
  },
  {
    title: "Carry On And Don't Lose Your Head",
   AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src:  "https://archive.org/download/carry-on-and-dont-lose-your-head/Carry%20On%20and%20Don%27t%20Lose%20Your%20Head.mp4",
    thumb: "https://goauctionexcalibur.blob.core.windows.net/stock/19298-0-medium.jpg?v=63794961450293",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Comedy",
  },
  {
    title: "Carry On At Your Convenience",
   AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src:  "https://archive.org/download/carry-on-at-your-convenience/Carry%20On%20at%20Your%20Convenience.mp4",
    thumb: "https://auctions.goldingyoung.com/images/lot/1025/1025037_xl.jpg?1678352645",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Comedy",
  },
  {
    title: "Carry On Cabby",
   AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src:  "https://archive.org/download/carry-on-cabby/Carry%20On%20Cabby.mp4",
    thumb: "https://c8.alamy.com/comp/2K094JX/advertising-poster-for-the-1963-film-carry-on-cabby-starring-sid-james-hattie-jacques-kenneth-connor-and-charles-hawtrey-2K094JX.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Carry On Cruising",
   AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src:  "https://archive.org/download/carry-on-cruising/Carry%20On%20Cruising.mp4",
    thumb: "https://4.bp.blogspot.com/-9j82ZTEtFCw/VeMj5UQEqpI/AAAAAAAAFLg/ca912z0r9w8/s1600/23a40378e7f44c0ccb3ed2a065da47b7.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Carry On Again Doctor",
   AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src:  "https://archive.org/download/carry-on-again-doctor/Carry%20On%20Again%20Doctor.mp4",
    thumb: "https://metadata-static.plex.tv/1/gracenote/1a9baac5c2e763a2b1f71e967b9aa6f4.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Carry On Constable",
   AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src:  "https://archive.org/download/carry-on-constable/Carry%20On%20Constable.mp4",
    thumb: "https://i.ebayimg.com/images/g/RfoAAeSwnbtpI36g/s-l500.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Comedy",
  },
  {
    title: "Carry On Cowboy",
   AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src:  "https://archive.org/download/carry-on-cowboy/Carry%20On%20Cowboy.mp4",
    thumb: "https://content.propstore.com/auction/posterauction2018/listings/85933/img02.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Comedy",
  },
  {
    title: "Carry On Cleo",
   AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src:  "https://archive.org/download/carry-on-cleo/Carry%20On%20Cleo.mp4",
    thumb: "https://limelightmovieart.com/wp-content/uploads/2021/12/Carry-On-Cleo-US-Lobby-Card-2-11-ins-x-14-ins-1965-scaled-500x388.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Comedy",
  },
  {
    title: "Carry On Wiseguy",
   AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src:  "https://archive.org/download/warrior-from-shaolin-aka-carry-on-wise-guy-trailer-1980/2.%20%E7%A0%B4%E6%88%92%E5%A4%A7%E5%B8%88%20Carry%20On%20Wiseguy.mp4",
    thumb: "https://preview.redd.it/carry-on-movie-poster-by-falcon-1000pc-v0-9qkjtc6x55oc1.jpg?width=1080&crop=smart&auto=webp&s=8a565d6fd02355394edf482a3c9c4d6bd82e99d2",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Comedy",
  },
  {
    title: "007: Dr No (1962)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/1962-007-dr.-no_202503/%5B1962%5D%20007%20-%20DR.%20NO.mp4",
    thumb: "https://4.bp.blogspot.com/_7J_WGI7Jygw/S736i4XxnHI/AAAAAAAAFD4/krSo7h66ez4/s1600/Dr.+No+Lobby+Set+01+004.jpeg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: ["Action", "007"]
  }, 
  {
    title: "007:From Russia With Love (1963)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/from.-russia.-with.-love.-1963.720p.-blu-ray.x-264.-ac-3-ozlem/007%20%282%29%20-%20From%20Russia%20With%20Love%20%5B1963%5D%20%28720p%29/From.Russia.With.Love.1963.720p.BluRay.x264.AC3-Ozlem.mp4",
    thumb: "https://www.originalfilmart.com/cdn/shop/products/from_russia_with_love_1963_italian_linen_original_film_art_f_1800x.jpg?v=1633635742",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: ["Action", "007"]
  },
  {
    title: "007:Goldfinger (1964)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/goldfinger-1964-720p-blu-ray-yts.-mx/Goldfinger%20%281964%29%20%5BBluRay%5D%20%5B720p%5D%20%5BYTS.AM%5D/Goldfinger.1964.720p.BluRay.x264-%5BYTS.AM%5D.mp4",
    thumb: "https://i.pinimg.com/originals/01/d0/90/01d0904389c1e03bbf2532959b3b3df3.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: ["Action", "007"],
  },
  {
    title: "007:Thunderball(1965)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/thunderball_202501/Thunderball.mp4",
    thumb: "https://www.filmposters.com/images/posters/22809.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: ["Action", "007"]
  },
  {
    title: "007: Contra A Chantagem Atmica Thunderball (1965)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/thunderball-1965-official-trailer-sean-connery-james-bond-movie-hd/1965%20-%20007%20CONTRA%20A%20CHANTAGEM%20AT%C3%94MICA%20-%20%20Thunderball.mp4",
    thumb: "https://m.media-amazon.com/images/M/MV5BMjhkYWE0ZjMtODQzNi00Y2YyLTkyYzQtNzA0ZTg0ZThkOGYwXkEyXkFqcGc@._V1_.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: ["Action", "007"],
  },
  {
    title: "007:You Only Live Twice (1967)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/you-only-live-twice-1967/You_Only_Live_Twice_%281967%29.mp4",
    thumb: "https://bleedingcool.com/wp-content/uploads/2020/07/you-only-live-twice-poster-1200x900.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: ["Action", "007"]
  },
{
    title: "From Russia with Love",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://ia801008.us.archive.org/26/items/james-bond-collection/James%20Bond%201-3.mp4",
    thumb: "https://thumbs.worthpoint.com/zoom/images1/1/0715/22/james-bond-movie-posters-poster-1962_1_40644b06d5bc3891e9696ec7d3c776de.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: ["Action","007"],
  },
  {
    title: "007:James Bond On Her Majesty's Secret Service (1969)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/007.-james.-bond.-on.-her.-majestys.-secret.-service.-1969.1080p.-blu-ray.x-264.-ac-3-ozlem/007.James.Bond.On.Her.Majesty%27s.Secret.Service.1969.1080p.BluRay.x264.AC3-Ozlem.mp4",
    thumb: "https://www.vintagemovieposters.co.uk/wp-content/uploads/2025/02/IMG_9426-2048x1527.jpeg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: ["Action", "007"]
  },
  {
    title: "James Bond GoldenEye (1995)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/james.-bond.-golden-eye.-1995.1080p.-brrip.x-264.-yify_202603/James.Bond.GoldenEye.1995.1080p.BRrip.x264.YIFY.mp4",
    thumb: "https://www.007.com/wp-content/uploads/2020/08/GE-1.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: ["Action", "007"]
  },

  {
    title: "Watch Tomorrow Never Dies (james Bond 007)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/watch-tomorrow-never-dies-james-bond-007/Watch%20Tomorrow%20Never%20Dies%20%28james%20Bond%20007%29.mp4",
    thumb: "https://thumbs.worthpoint.com/zoom/images1/360/0313/15/tomorrow-never-dies-quad-poster-007_360_03a48cc3771be6a797fd6de88b4bd53e.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: ["Action","007"],
  },
  {
    title: "James Bond Tomorrow Never Dies (1997)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/noah.-2014.720p.-blu-ray.x-264.-yify/James.Bond.Tomorrow.Never.Dies.1997.720p.BRrip.x264.YIFY.mp4",
    thumb: "https://www.vintagemovieposters.co.uk/wp-content/uploads/2015/07/tomorrowneverdies1-482x359.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: ["Action","007"],
  },
  {
    title: "Bond Die Another Day",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/die-another-day.-720p/World4ufree1.bond_DieAnotherDay.720pDual.mp4",
    thumb: "https://bondscenes.com/wp-content/uploads/2023/03/Die-Another-Day.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: ["Action","007"],
  },
  {
    title: "DieAnotherDay 720pDual",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://dn720300.ca.archive.org/0/items/die-another-day.-720p/World4ufree1.bond_DieAnotherDay.720pDual.mp4",
    thumb: "https://pic-bstarstatic.akamaized.net/ugc/75d8fa1dae0ce0a17fb65a1b690bcae0cf350471.png@320w_180h_1e_1c_90q",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: ["Action","007"],
  },
  {
    title: "Skyfall (2012)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/skyfall.-2012.720p.-br-rip.x-264.-yify/Skyfall.2012.720p.BrRip.x264.YIFY.mp4",
    thumb: "https://m.media-amazon.com/images/M/MV5BMTk4NTQ1Mzc1NV5BMl5BanBnXkFtZTgwODQ2NzA0NDE@._V1_.jpg",
    subtitle: "https://archive.org/download/skyfall.-2012.720p.-br-rip.x-264.-yify/Skyfall.2012.720p.BrRip.x264.YIFY.srt",
    category: ["Action", "007"]
  },
  {
      title: "Where Eagles Dare 1968",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/1968-where-eagles-dare/1968%20Where%20Eagles%20Dare.mp4",
      thumb: "https://upload.wikimedia.org/wikipedia/en/thumb/8/8e/Where_Eagles_Dare_poster.jpg/250px-Where_Eagles_Dare_poster.jpg",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/whereEaglesDare.srt",
      category: "Action"
    },
    {
      title: "The Bridge on the River Kwai (1957)",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/the-bridge-on-the-river-kwai-1957_202511/The%20Bridge%20on%20the%20River%20Kwai%20%281957%29/The%20Bridge%20on%20the%20River%20Kwai%20-%201957.mp4",
      thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgQ-1fJjQ3nLMORW5Ek8NG08zyzqdxPLUwh7PM30eBkgDk1E6nF3y1LYOj&s=10",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category: "Action"
    },
    {
      title: "Guns of Neverone(1961)",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://ia801704.us.archive.org/34/items/the-guns-of-navarone-1961_202511/The%20Guns%20of%20Navarone%20%281961%29/mp4/The%20Guns%20of%20Navarone%20-%201961.mp4",
      thumb: "https://i.etsystatic.com/55580460/r/il/647ba1/7051860689/il_794xN.7051860689_8lvv.jpg",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category: "Action"
    },
    {
      title: "Lawrence of Arabia (1962)",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://ia600902.us.archive.org/35/items/some-of-the-best-movies-ever-produced/Lawrence%20of%20Arabia%2C%20by%20David%20Lean%20%281962%29.mp4",
      thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKiI7DHI4TxS-Fmr577LQTwJ5qrC7ZXG8KAAEJyDxofA&s=10",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category: "Action"
    },
      {
    title: "Journey To The Center Of The Earth (1959)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/journey.to.the.-center.of.the.-earth.-1959/Journey%20to%20the%20Center%20of%20the%20Earth%20%281959%29/Journey.to.the.Center.of.the.Earth.1959.mp4",
    thumb: "https://dyn1.heritagestatic.com/lf?set=path[2/9/6/7/8/29678850]&call=url[file:product.chain]",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
    {
      title: "King Solomons Mines 1985",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://ia801700.us.archive.org/23/items/alan-quatermain-films-1985-1986/Allan%20Quatermain%20-%2001%20-%20King%20Solomons%20Mines.mp4",
      thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHzX_3cDkY_m9eXrzjd1EKGNoIwPqByUzcLcdrRaJKcA&s=10",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/King.Solomons.Mines.1985.en.srt",
      category: "Action"
    },
    {
      title: "Allan Quatermain The Lost City of Gold 1986",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://ia801700.us.archive.org/23/items/alan-quatermain-films-1985-1986/Allan%20Quatermain%20-%2002%20-%20The%20Lost%20City%20of%20Gold.mp4",
      thumb: "https://shatpod.com/movies/wp-content/uploads/Lost-City-Of-Gold-Movie-Poster-1987.jpg",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/AllanQuatermainAndtheLostCityofGold1986.srt",
      category: "Action"
    },
    {
      title: "Romancing the stone 1984",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/romancing-the-stone-1984-directed-by-robert-zemeckis/asa-%F0%9F%8E%A5%F0%9F%93%BD%F0%9F%8E%AC-romancing-the-stone-1984-directed-by-robert-zemeckis-with-michael-douglas-kathleen-turner-danny-devito-alfonso-arau-givefastlink.mp4",
      thumb: "https://m.media-amazon.com/images/S/pv-target-images/d0daf9f102b78e731fb2c1f6444fc15fdf09fe37b3ec806745d87be5e5918f2a.jpg",
	    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/RomancingtheStone(1984).srt",
      category: "Action"
    },
    {
      title: "The. Jewel Of The Nile 1985",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/s-the.-jewel.-of.-the.-nile.-1985/S-The.Jewel.Of.The.Nile.1985.mp4",
      thumb: "https://image.tmdb.org/t/p/original/og5qj3KTctBLer1oktVbyIN5zrt.jpg",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/TheJewelof%20theNile(1985).srt",
      category: "Action"
    },
 {
    title: "Mad Max (1979)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/mad.-max.-1979.1080p.-blu-ray.x-265-rarbg/Mad.Max.1979.1080p.BluRay.x265-RARBG.mp4",
    thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_kv0brmWhS5VrwRGHvnZ-WLhQnE6AY7qF2srmGWwrYw&s=10",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action"
  },
    {
      title: "The Pink Panther 1963",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/ThePink.Panther1963/The%20Pink.%20Panther%201963.mp4",
      thumb: "https://i.ytimg.com/vi/R4amWTwO1GM/maxresdefault.jpg",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category: "Action"
    },    
    {
      title: "Jason and the Argonauts",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/jason-and-the-argonauts-1963/Jason%20and%20the%20Argonauts%20%281963%29.m4v",
      thumb: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/62/Jason_and_the_argounauts.jpg/250px-Jason_and_the_argounauts.jpg",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category:  "Myth"
    },
    {
      title: "Captain Sindbad (1963)",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/Captain.Sindbad.1963.DVDRip/Captain.Sindbad.1963.DVDRip.mp4",
      thumb: "https://m.media-amazon.com/images/S/pv-target-images/069507013f9eab7830db9174291bdcfb32555b009f1858566aec1f60ec734b90.jpg",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category:  "Myth"
    },
    {
      title: "The Golden Voyage Of Sinbad 1973",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/1973-the.-golden.-voyage.-of.-sinbad.-1973.i-nternal.-bdrip.x-264-li-brari-ans.mkv/1973%20The.Golden.Voyage.Of.Sinbad.1973.iNTERNAL.BDRip.x264-LiBRARiANS.mkv.mp4",
      thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3BZYvTwk4ygu7J_jqcDi6MiYo7shKNz2xkOAXCtSIjg&s=10",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category:  "Myth"
    },
    {
      title: "Sinbad And The Eye Of The Tiger 1977",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/sinbad-and-the-eye-of-the-tiger-1977/Sinbad%20and%20the%20Eye%20of%20the%20Tiger%20%281977%29.mp4",
      thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQD7DY2_q1XxdJzbQS7M3lOIDmVhtQRY-_ciMZqPbDX5w&s=10",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category:  "Myth"
    },
    {
      title: "The 7th Voyage Of Sinbad 1958",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/the.-7th.-voyage.-of.-sinbad.-1958.-remastered.-1080p.-blu-ray.-h-264.-aac-rarbg/The.7th.Voyage.Of.Sinbad.1958.REMASTERED.1080p.BluRay.H264.AAC-RARBG.mp4",
      thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRT0yvGKLe9vYUf9gDs4ujHmyUy0wg-1wCuocd_1LzJuA&s=10",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category:  "Myth"
    },
    {
       title: "Adventures Of Sinbad",
       AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
       src:  "https://dn720002.ca.archive.org/0/items/arabian-nights-1974/Adventures%20of%20Sinbad.mp4",
       thumb: "https://13thdimension.com/wp-content/uploads/2016/02/poster-1.png",
       subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
       category: "Action",
    },
    {
      title: "Sandokan The Great 1963",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/a-long-ride-from-hell-1968-english.-dv-drip.-720p.x-264.-aac..-esubs.-by-juleyano/Sandokan%20the%20Great%20%281963%29%20English.NTSC.DvDRip.576p.%20x264.AAC.Arabic.ESubs.Chapters.BY.juleyano.mkv",
      thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjGJ9LGPZNpDtQ9mSdP431ZNO17mqsz-uQQkvqWhd59w&s=10",
      subtitle: "https://archive.org/download/a-long-ride-from-hell-1968-english.-dv-drip.-720p.x-264.-aac..-esubs.-by-juleyano/Sandokan%20the%20Great%20%281963%29%20English.NTSC.DvDRip.576p.%20x264.AAC.Arabic.ESubs.Chapters.BY.juleyano.srt",
      category:  "Myth"
    },
    {
      title: "Cleopatra 1963",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://dn760104.eu.archive.org/0/items/cleopatra-1963_202511/Cleopatra%20%281963%29/Cleopatra%20-%201963.mp4",
      thumb: "https://m.media-amazon.com/images/S/pv-target-images/fcc2c0af3158e86db884a6921b8420b113d14f24e701ac071ab44ef1578caba4.jpg",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category:  "Myth"
    },
    {
      title: "5 Men Army 1969",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/1969-un-esercito-di-5-uomini-ext/%5B1969%5D%20Un%20Esercito%20di%205%20Uomini%20%28ext%29.mp4",
      thumb: "https://tobrien10.wordpress.com/wp-content/uploads/2018/10/the-five-man-army.jpg",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category: "Action"
    },
    {
      title: "Mackenna's Gold 1969",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/mackennas-gold-1969-bg-sub/Mackenna%27s%20Gold%281969%29%20bg%20sub.mp4",
      thumb: "https://i.ytimg.com/vi/vRnzCQLZJoM/mqdefault.jpg",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category: "Action"
    },
    {
      title: "The Poseidon Adventure 1972",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/the-poseidon-adventure-1972_202511/The%20Poseidon%20Adventure%20%281972%29/The%20Poseidon%20Adventure%20-%201972.mp4",
      thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTas0u5_16tiHCGxNWFYXeQzu7oHKqkbmou0We62WzRmw&s=10",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category: "Action"
    },
    {
      title: "Soylent Green 1973",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/soylent-green-1973_202512/Soylent%20Green%20%281973%29.mp4",
      thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7pNBZJqwHDhz2E8RJ0RSi8tSepgKfnUgXvcO5O32ufQ&s=10",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category: "Action"
    },
   {
      title: "Planet of the Apes",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/planet.-of.-the.-apes.-1080p/Planet.Of.The.Apes.1080p.mp4",
      thumb: "https://www.filmsite.org/featured/movie-fr-planetofapes.jpg",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category: "Sci-Fi"
    },
    {
      title: "Logan's Run 1976",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/logan.is.-run.-1976.720p.-blu-ray.-h-264.-aac-rarbg/Logan.is.Run.1976.720p.BluRay.H264.AAC-RARBG.mp4",
      thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpSgShhZ3lxwki8d4orFHucGiH3Fu3uAPEzuYh7LGuCl-M1fir8IU7lDM&s=10",
      subtitle: "https://archive.org/download/logan.is.-run.-1976.720p.-blu-ray.-h-264.-aac-rarbg/Logan.is.Run.1976.720p.BluRay.H264.AAC-RARBG.en.srt",
      category: "Sci-Fi",
      // Blur-panel timecodes. The panel is invisible (opacity 0) by default.
      // Between each "start" and "end" (m:ss or h:mm:ss) it becomes active at the given
      blurTimecodes: [
        { start: "15:00", end: "15:36", opacity: 0.6},
        { start: "16:02", end: "16:06", opacity: 0.6},
        { start: "16:10", end: "16:14", opacity: 0.6},
        { start: "16:32", end: "16:37", opacity: 0.6},
        { start: "17:19", end: "17:28", opacity: 0.6},
        { start: "18:03", end: "18:18", opacity: 0.6},
        { start: "18:55", end: "19:09", opacity: 0.6},
        { start: "66:20", end: "66:32", opacity: 0.7},
        { start: "75:36", end: "76:06", opacity: 0.7}
      ]
    },
    {
      title: "Maya 1966",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/maya-1966-o-vale-dos-tigres-cover-dvd/1966%20-%20Maya%20-%20O%20Vale%20dos%20Tigres.mp4",
      thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtl1eKMehM2IRQ8kIwoRovg805lGdqY9IpG0GhWWivlQ&s=10",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category: "Family"

    },
    {
      title: "Breakfast At Tiffanys 1961",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/breakfast-at-tiffanys-1961_202508/Breakfast%20at%20Tiffany%27s%20%281961%29.mp4",
      thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROx7IwqAiW_GcnMuQgEI2et-dZP_KGBxk0hIxPY5zPrA&s=10",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category: "Drama"
    },
    {
      title: "Doctor Zhivago 1965",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "archive.org/download/some-of-the-best-movies-ever-produced/Doctor%20Zhivago%2C%20by%20David%20Lean%20%281965%29.mp4",
      thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyLcuwOWoeW8cpysKVMk8_254MtVjanP7OjuGcM2EWvQ&s=10",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category: "Drama"
    },
    {
      title: "Edward Scissorhands 1990",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/edward.-scissorhands.-1990.1080p.-br-rip.x-264.-yify/Edward.Scissorhands.1990.1080p.BrRip.x264.YIFY.mp4",
      thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJOqMv9Q5bqv5AV1PUkkNhBUuEJiMy8pRWbGEMNHe_vA&s=10",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category: "Drama"
    },

    {
      title: "Big Trouble In Little China 1986",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/big-trouble-little-china/Big%20Trouble%20In%20Little%20China%20720p.mp4",
      thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1iz342MTgd5TQyD2aqky8eTQ8zYmbynsJveD6rd2ht0aXjnSwC4Z6Ybal&s=10",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category:  "Myth"
    },
 
    {
      title: "TrueLies 1994",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/true.-lies.-1994.-bootleg.-repack.-1080p.-blu-ray.x-264.-aac-5.1-yts.-mx_202401/True.Lies.1994.BOOTLEG.REPACK.1080p.BluRay.x264.AAC5.1-%5BYTS.MX%5D.mp4",
      thumb: "https://m.media-amazon.com/images/S/pv-target-images/7f1febf752aba2f8e392247717048c68eb8d64f5a05ddcae893f039d6383c164.png",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category: "Action"
    },
 {
      title: "TrueLies 1994",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/true-lies-1994-d-theater/True%20Lies%20%281994%29%20%5BD-Theater%5D.mp4",
      thumb: "https://m.media-amazon.com/images/S/pv-target-images/7f1febf752aba2f8e392247717048c68eb8d64f5a05ddcae893f039d6383c164.png",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category: "Action"
    },
{
    title: "Terminator(1984) Tuhoaja (vhs)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/terminator-tuhoaja/Terminator%20-%20tuhoaja%20%28VHS%29.mp4",
    thumb: "https://i.pinimg.com/originals/0c/53/16/0c5316ff572dcac441f7f685f403d7b5.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Sci-Fi",
  },
    {
      title: "Terminator2 1991",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/terminator.-2.-judgement.-day.-1991.-extended.-remastered.-720p.-blu-ray.-h-264._202605/Terminator.2.Judgement.Day.1991.Extended.REMASTERED.720p.BluRay.H264.AAC.READ.NFO-RARBG.mp4",
      thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKZwRVi42zinrqJfEsgih_l521p6ZgqbNVW7rGbQDvfw&s=10",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category: "Sci-Fi"
    },
    {
      title: "Total Recall 1990",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://dn600303.us.archive.org/0/items/total.-recall.-mind.-bending.-edition.-1990.720p.-blu-ray.x-264.-yify_202408/Total.Recall.Mind.Bending.Edition.1990.720p.BluRay.x264.YIFY.mp4",
      thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMGtwVe0oRUaHJhJvgC9ZSFdcJzuiNT18Ml2hWgtetxw&s",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/hiTotal Recall 1990 1080p Bluray x265 10Bit AAC 5.1 - GetSchwifty.srt",
      category: "Sci-Fi"
    },
    {
      title: "Alien 1979",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/alien-1979._202103/Alien%281979%29..mp4",
      thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQFaNa0VmxRzl5rU0EK6GRaROOIQxZDsG9JUWD-TvKPJA&s=10",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category: "Sci-Fi"
    },
    {
      title: "Aliens 1986",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/alien-1979._202103/Aliens%201986.mp4",
      thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgpNj1H1KT1AzNzo04dcrz06oIELg5eFKNSsuJVajPd-dCP2fxYGdGsnU&s=10",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category: "Sci-Fi"
    },
    {
      title: "Aliens3 1992",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/alien-1979._202103/Alien%C2%B3%281992%29..mp4",
      thumb: "https://i.ytimg.com/vi/KUTaNMJJBa8/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLAFGK6kdPTr83J9OaATf_viyJTxZw",
       category: "Sci-Fi"
    },
    {
      title: "Aliens Resurrection 1997",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/alien-1979._202103/Alien%20Resurrection%281997%29.mp4",
      thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdBp7Pvn17MpovhTz8H0fmvVQ039_nAOaAMHWKjooUcsUkgtOt5Lq2Tsp1&s=10",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
       category: "Sci-Fi"
    },
    {
      title: "Abyss 1989",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/the.-abyss.-1989.1080p.-webrip.x-264.-aac-5.1-yts.-mx/The.Abyss.1989.1080p.WEBRip.x264.AAC5.1-%5BYTS.MX%5D.mp4",
      thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgsI4iWy-i3Tc_SWawnvcpQWlxwj7qHfvNGINr46UU6g&s=10",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category: "Sci-Fi"
    },
 {
      title: "RoboCop 1987",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/robocop-1987_202311/Robocop%201987.mp4",
      thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFDFdIHUzXVRa2O9CaLGWXKIjYdyi18eLz0GzRv2NS0ASq0inlJZmCpSF-&s=10",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category: "Sci-Fi"
    },
    {
      title: "RoboCop2 1990",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/robocop-1987_202311/Robocop%202.mp4",
      thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRYKrF2GUw134lA1prcgpdU0qkyDG9vkllmMovY-4xy633O87KztwYzKOe8&s=10",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category: "Sci-Fi"
    },
    {
      title: "RoboCop3 1993",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/robocop-1987_202311/Robocop%203.mp4",
      thumb: "https://m.media-amazon.com/images/S/pv-target-images/0ed3f3c58d1c129e564760b4cf0cfd44daf5bdf66f72b25fb323f7fbe37a9580.jpg",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category: "Sci-Fi"
    },
    {
      title: "Robocop 2014",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/robocop-1987_202311/Robocop%202014.mp4",
      thumb: "https://i.ytimg.com/vi/XRMh0V8DBv0/mqdefault.jpg",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category: "Sci-Fi"
    },
{
    title: "Short Circuit (1986)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/short.-circuit.-1986.1080p.-br-rip.x-264.-yify/Short.Circuit.1986.1080p.BrRip.x264.YIFY.mp4",
    thumb: "https://www.simondwyer.com/files/short-circuit-15093.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Sci-Fi",
  },
 {
    title: "Short Circuit 2 (1988)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/short.-circuit.-2.1988.1080p.-blu-ray.x-264.-aac-yts.-mx/Short.Circuit.2.1988.1080p.BluRay.x264.AAC-%5BYTS.MX%5D.mp4",
    thumb: "https://m.media-amazon.com/images/S/pv-target-images/14202ca5fc3243bba44a864c98c58c23afd7bfb81209bdd7432b381a786d4124.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Sci-Fi",
  },
{
    title: "Real Steel (2011)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/real.-steel.-2011.1080p.-blu-ray.x-264.-yify/Real.Steel.2011.1080p.BluRay.x264.YIFY.mp4",
    thumb: "https://m.media-amazon.com/images/M/MV5BMTMzMDIwNDc3Nl5BMl5BanBnXkFtZTcwNjgxNTcxNw@@._V1_FMjpg_UX1000_.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Sci-Fi",
  },
  {
    title: "Extreme Ops",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn721405.ca.archive.org/0/items/EXTREMEOPS/EXTREMEOPS.mp4",
    thumb: "https://pastposters.com/cdn/shop/files/extreme-ops-cinema-quad-movie-poster-_1.jpg?v=1730178119&width=1445",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action"
  },
  {
    title: "Gooby",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/Gooby/Gooby.mp4",
    thumb: "https://www.filmvandaag.nl/api/og-image/movie/8823-gooby.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Reptilicus (1961)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/reptilicus.-1961.1080p.-blu-ray.-h-264.-aac-rarbg/Reptilicus.1961.1080p.BluRay.H264.AAC-RARBG.mp4",
    thumb: "https://m.media-amazon.com/images/M/MV5BZWRlM2QwN2UtODQyMi00Yjk0LWIxYmQtMGI5NTFjNjBkMmUwXkEyXkFqcGc@._V1_.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action"
  },
  {
    title: "Jurassic Park(1993)Low",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/jurassic-park_202405/JURASSIC_PARK.mp4",
    thumb: "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/7ccefbec-c048-49be-b9e6-e6b55bc6861d/ddpzrf8-bb905cfb-71f9-41ef-8828-e1c7beb83ae8.jpg/v1/fill/w_1920,h_2560,q_75,strp/jurassic_park_1993_poster_in_retro_style_by_deepthinker121_ddpzrf8-fullview.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiJcL2ZcLzdjY2VmYmVjLWMwNDgtNDliZS1iOWU2LWU2YjU1YmM2ODYxZFwvZGRwenJmOC1iYjkwNWNmYi03MWY5LTQxZWYtODgyOC1lMWM3YmViODNhZTguanBnIiwiaGVpZ2h0IjoiPD0yNTYwIiwid2lkdGgiOiI8PTE5MjAifV1dLCJhdWQiOlsidXJuOnNlcnZpY2U6aW1hZ2Uud2F0ZXJtYXJrIl0sIndtayI6eyJwYXRoIjoiXC93bVwvN2NjZWZiZWMtYzA0OC00OWJlLWI5ZTYtZTZiNTViYzY4NjFkXC9kZWVwdGhpbmtlcjEyMS00LnBuZyIsIm9wYWNpdHkiOjk1LCJwcm9wb3J0aW9ucyI6MC40NSwiZ3Jhdml0eSI6ImNlbnRlciJ9fQ.pGylvZOOgrsWGaOWza7eXX1gPVU--Nr6mnpO5yVp9yE",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action"
  },
 {
    title: "Jurassic Park (1993)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/big-daddy-1999-1080p-blu-ray-yts.-mx/Jurassic%20Park%20%281993%29%20%5B1080p%5D/Jurassic.Park.1993.1080p.BRrip.x264.YIFY.mp4",
    thumb: "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/7ccefbec-c048-49be-b9e6-e6b55bc6861d/ddpzrf8-bb905cfb-71f9-41ef-8828-e1c7beb83ae8.jpg/v1/fill/w_1920,h_2560,q_75,strp/jurassic_park_1993_poster_in_retro_style_by_deepthinker121_ddpzrf8-fullview.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiJcL2ZcLzdjY2VmYmVjLWMwNDgtNDliZS1iOWU2LWU2YjU1YmM2ODYxZFwvZGRwenJmOC1iYjkwNWNmYi03MWY5LTQxZWYtODgyOC1lMWM3YmViODNhZTguanBnIiwiaGVpZ2h0IjoiPD0yNTYwIiwid2lkdGgiOiI8PTE5MjAifV1dLCJhdWQiOlsidXJuOnNlcnZpY2U6aW1hZ2Uud2F0ZXJtYXJrIl0sIndtayI6eyJwYXRoIjoiXC93bVwvN2NjZWZiZWMtYzA0OC00OWJlLWI5ZTYtZTZiNTViYzY4NjFkXC9kZWVwdGhpbmtlcjEyMS00LnBuZyIsIm9wYWNpdHkiOjk1LCJwcm9wb3J0aW9ucyI6MC40NSwiZ3Jhdml0eSI6ImNlbnRlciJ9fQ.pGylvZOOgrsWGaOWza7eXX1gPVU--Nr6mnpO5yVp9yE",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Jurassic.Park.1993.1080p.BRrip.x264.YIFY.srt",
    category: "Action",
  },
  {
    title: "Jurassic Park Ii The Lost World (1997)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/big-daddy-1999-1080p-blu-ray-yts.-mx/Jurassic%20Park%20The%20Lost%20World%20%281997%29%20%5B1080p%5D/Jurassic.Park.II.The.Lost.World.1997.1080p.BRrip.x264.YIFY.mp4",
    thumb: "https://i.ebayimg.com/images/g/-zMAAOSwGqtjxsym/s-l1200.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Jurassic.Park.II.The.Lost.World.1997.1080p.BRrip.x264.YIFY.srt",
    category: "Action",
  },
  {
    title: "Jurassic Park III (2001)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/big-daddy-1999-1080p-blu-ray-yts.-mx/Jurassic%20Park%20III%20%282001%29%20%5B1080p%5D/Jurassic.Park.III.2001.1080p.BRrip.x264.YIFY.mp4",
    thumb: "https://image.tmdb.org/t/p/original/6pCF09FuXaDCZ8SNdYahgmN7to6.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Jurassic.Park.III.2001.1080p.BRrip.x264.YIFY.srt",
    category: "Action",
  },
  {
    title: "Komodo (1999)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/komodo-1999_202607/Komodo%20%281999%29.mp4",
    thumb: "https://i.servimg.com/u/f33/13/13/61/11/komodo10.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Doom (2005)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/doom_20260117_202601/DOOM.mp4",
    thumb: "https://ntvb.tmsimg.com/assets/p89656_v_h10_aj.jpg?w=1280&h=720",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
   {
      title: "The Punisher 2004",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/the.-punisher.-2004.-extended.-cut.-1080p.-blu-ray.-h-264.-aac-rarbg/The.Punisher.2004.EXTENDED.CUT.1080p.BluRay.H264.AAC-RARBG.mp4",
      thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZcDRKpGzFzVP-79kJ3qXxTY2YrSE8qVj6zuMd9gPwag&s=10",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category: "Action"
    },
  {
    title: "Kingsman The Secret Service (2014)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/kingsman.-the.-secret.-service.-2014.720p.-blu-ray.x-264.-yify/Kingsman.The.Secret.Service.2014.720p.BluRay.x264.YIFY.mp4",
    thumb: "https://wallpapers.com/images/hd/kingsman-the-secret-service-action-movie-poster-tmwjxqo98z5j1cqx.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action"
  },
{
    title: "Rambo I (1982)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/rambo-iii-1988_202507/rambo-l%20%281982%29.mp4",
    thumb: "https://www.goposter.it/409-thickbox_default/original-poster-rambo-sylvester-stallone-140x200-cm.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action"
  },
  {
    title: "Rambo II (1985)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/rambo-iii-1988_202507/Rambo-ll%20%281985%29.mp4",
    thumb: "https://www.simondwyer.com/files/rambo-first-blood-ii-12202.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action"
  },
  {
    title: "Rambo III (1988)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/rambo-iii-1988_202507/Rambo%20III%20%281988%29.mp4",
    thumb: "https://www.mauvais-genres.com/41839-thickbox_default/rambo-iii-movie-poster-adv-47x63-in-1988-sylvester-stallone-richard-crenna.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action"
  },
  {
    title: "Rambo Iv (2008)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/rambo-iii-1988_202507/Rambo%20IV-4%20%20%282008%29.mp4",
    thumb: "http://pastposters.com/cdn/shop/files/rambo-cinema-quad-movie-poster-_1.jpg?v=1729993413",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action"
  },
  {
    title: "Rambo III (1988)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/Popcornarchive-ramboIii1988/Popcornarchive-ramboIii1988.mp4",
    thumb: "https://media.senscritique.com/media/000011572053/0/popcorn.png",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action"
  },
  {
    title: "Rambo 4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn720409.ca.archive.org/0/items/rambo-4LOL/Rambo_4.mp4",
    thumb: "https://w0.peakpx.com/wallpaper/530/899/HD-wallpaper-rambo-4-stallone-rambo-movie.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action"
  },
  {
    title: "Cliffhanger (1993)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/cliffhanger-1993_202309/Cliffhanger%20%281993%29.mp4",
    thumb: "https://images.citiesbox.com/poster5/cliffhanger-1993-ds05-1.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action"
  },
  {
    title: "The Specialist (1994)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/the.-specialist.-1994.720p.-brrip.x-264.-yify/The.Specialist.1994.720p.BRrip.x264.YIFY.mp4",
    thumb: "https://www.picclickimg.com/zqUAAOSwk4Rc8peF/The-Specialist-Original-VHS-Movie-A3-Poster-Sylvester.webp",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
      blurTimecodes: [
        { start: "1:45", end: "1:47", opacity: 0.2 },
        { start: "74:04", end: "77:27", opacity: 0.9 }
      ]
  },
  {
    title: "Judge Dredd (1995)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/judge-dredd-1995_202601/Judge%20Dredd%20%281995%29.mp4",
    thumb: "https://www.mauvais-genres.com/23575-thickbox_default/judge-dredd-original-movie-poster-13x30-in-1995-danny-cannon-sylvester-stallone.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action"
  },
  {
    title: "Demolition Man (1993)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/demolition.-man.-1993.720p.-brrip.x-264.-yify/Demolition.Man.1993.720p.BRrip.x264.YIFY.mp4",
    thumb: "https://lostislandtc.com/cdn/shop/files/DemolitionMan1993_SMUWall.jpg?v=1742195575&width=1200",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action"
  },
  
    {
      title: "Air Force One 1997",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/air.-force.-one.-1997.720p.-brrip.x-264.-yify/Air.Force.One.1997.720p.BRrip.x264.YIFY.mp4",
      thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYqTijnfaAm0eGP7nM-IJaPE4TEZsA2Otg51pzvVdBlw&s=10",
      subtitle:"https://archive.org/download/air.-force.-one.-1997.720p.-brrip.x-264.-yify/Air.Force.One.1997.720p.BRrip.x264.YIFY.srt",
      category: "Action"
    },
  {
    title: "Executive Decession 1996",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/06FD4ACB2A8146F0C668A58FCD6315A4408/06FD4ACB2A8146F0C668A58FCD6315A4408.mp4",
    thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzV9jB1c1QCiLceyp1pWIjd5rxqBsMltYB52MDduj2Kw&s=10",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "The Siege (1998)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/the.-siege.-1998.1080p.-blu-ray.x-264.-yify/The.Siege.1998.1080p.BluRay.x264.YIFY.mp4",
    thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT88tUPqT4s-vQAqMckd5v7VaKjgprBxmFvSYP8Ohnu6A&s",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action"
  },
  {
    title: "Bloodsport (1988)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/bloodsport.-1988.1080p.-br-rip.x-264.-yify_202606/Bloodsport.1988.1080p.BrRip.x264.YIFY.mp4",
    thumb: "https://cover.box3.net/newsimg/dvdmov/max1582524306-front-cover.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action"
  },
  {
    title: "Lionheart (1990)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/lionheart.-1990.720p.-blu-ray.x-264.-yify-english/Lionheart.1990.720p.BluRay.x264.YIFY.mp4",
    thumb: "https://i.ebayimg.com/thumbs/images/g/Y5cAAOSwPFhgSrdr/s-l500.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action"
  },
  {
    title: "Mortal Kombat (1995)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/mortal-kombat-1995-film/Mortal%20Kombat%20%281995%29.mp4",
    thumb: "https://thumbs.worthpoint.com/zoom/images3/1/0123/11/1995-mortal-kombat-one-sheet-movie_1_880fdc37005f9cfce7f8e4877321652a.jpg",
    subtitle: "https://archive.org/download/mortal-kombat-1995-film/Mortal%20Kombat%20%281995%29.srt",
    category: "Action"
  },
 {
    title: "Mortal Kombat 2 Annihilation (1997)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/mortal.-kombat.-2.-annihilation.-1997.720p.-farsi.-golden-fox/Mortal.Kombat.2.Annihilation.1997.720p.Farsi.GoldenFox.mp4",
    thumb: "https://m.media-amazon.com/images/I/41pxbgdzZ6L.jpg_BO30,255,255,255_UF900,850_SR1910,1000,0,C_QL100_.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action"
  },
  {
    title: "Blade",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/blade_202210/BLADE.mp4",
    thumb: "https://flex-designs.com/cdn/shop/files/FLXPOS00832_01_624afdcd-81c3-435d-b698-b667971a0088.jpg?v=1745473782&width=1206",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action"
  },
  {
    title: "Blade2",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/blade-2_202210/BLADE2.mp4",
    thumb: "https://www.vintagemovieposters.co.uk/wp-content/uploads/2024/01/IMG_7531-scaled.jpeg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action"
  },
  {
    title: "Gremlins",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/gremlins_360_202608/gremlins_360.mp4",
    thumb: "https://wallup.net/wp-content/uploads/2017/11/23/506944-Gremlins-digital_art-movies-movie_poster.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action"
  },
  {
    title: "Robin and Marian 1976",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/youtube-sKn_TMOMsY4/sKn_TMOMsY4.webm",
    thumb: "https://static.skillshare.com/uploads/discussion/tmp/1b75ee46.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action"
  },
  {
    title: "Fright Night (1985)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/fright.-night.-1985.1080p.-blu-ray.x-264-yts.-ag/Fright.Night.1985.1080p.BluRay.x264-%5BYTS.AG%5D.mp4",
    thumb: "https://a.1stdibscdn.com/fright-night-british-uk-film-poster-1985-peter-mueller-rolled-for-sale/366869/f_170441511574869012889/Fright_Night_1985_UK_Quad_Film_Poster_org_master.jpg?disable=upscale&auto=webp&quality=60&width=1400",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Thriller"
   },
    {
      title: "Silver Bullet 1985",
      AspectRatio: "squeeze", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://dn721809.ca.archive.org/0/items/Popcornarchive-silverBullet1985/Popcornarchive-silverBullet1985.mp4",
      thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-uXoBqfpdH3qWpsDQrWPWlCMm4W5uhiHm9fOJsyPDfw&s=10",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category: "Thriller"
    },
    {
      title: "The Fog 1980",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/the.-fog.-1980.720p.-blu-ray.x-264.-yify/The%20Fog%20%281980%29/The.Fog.1980.720p.BluRay.x264.YIFY.mp4",
      thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5xZ4zS9iYXH_ISbucq4nm20WOQ8S1m93bw67sHlkt0g&s=10",
      subtitle: "https://archive.org/download/the.-fog.-1980.720p.-blu-ray.x-264.-yify/The%20Fog%20%281980%29/The.Fog.1980.720p.BluRay.x264.YIFY.srt",
      category: "Thriller"
    },
    {
      title: "Shinning 1980",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://dn721904.ca.archive.org/0/items/PopcornArchive-._u7eat/PopcornArchive-._u7eat.mp4",
      thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQFh404dm8ntHtFAylPdGhOV-CO7M2yBhG44Tvm0NRHPWA73LvKD-BuHGI&s=10",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category: "Thriller"
    },
{
      title: "Poltergeist 1982",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://ia803104.us.archive.org/13/items/poltergeist.-1982/Poltergeist.1982.mp4",
      thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnvNzxHX9XWVTk5tnxyIAa30-Q0JFSwsDQxueLWZHJXw&s=10",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category: "Thriller"
    },
  {
    title: "Carrie (1976)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/Carrie.1976.720p.BluRay.x264.YIFY_201808/Carrie.1976.720p.BluRay.x264.YIFY.mp4",
    thumb: "https://i.etsystatic.com/31615078/r/il/28588d/3342086237/il_fullxfull.3342086237_9bom.jpg",
    subtitle: "https://archive.org/download/Carrie.1976.720p.BluRay.x264.YIFY_201808/Carrie%20%7B1976%7D.srt",
    category: "Thriller"
  },
  {
    title: "Ghost Ship",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://ia600505.us.archive.org/29/items/ghost.-ship.-2002.1080p.-br-rip.x-264.-yify/Ghost.Ship.2002.1080p.BrRip.x264.YIFY.mp4",
    thumb: "https://img.wallpapic.com/i7565-945-339/medium/ghost-ship-poster-movie-ocean-wallpaper.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Thriller"
  },
{
    title: "Halloween Iii Season Of The Witch (1996)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/halloween-iii-season-of-the-witch-1996-vhs-rip-4-x-3/HALLOWEEN%20III%20SEASON%20OF%20THE%20WITCH%201996%20VHS%20RIP%204X3.mp4",
    thumb: "https://filmartgallery.com/cdn/shop/files/Halloween-III-3-Season-of-the-Witch-Vintage-Movie-Poster-Original-2.jpg?v=1738914904",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Thriller"
  },
  {
    title: "01 Halloween Horror (1978)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/01halloweenhorror1978donaldpleasenceengsubs720ph264mp4/01_Halloween___Horror_1978_Donald_Pleasence_Eng_Subs_720p_H264_mp4.mp4",
    thumb: "https://images.citiesbox.com/poster-dan/halloween-1978-movie-poster-halloween-1978-classic-horror-movie-poster-full-size-poster-ready-to-hang-0.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Thriller"
  },
 
  {
    title: "Dracula Prince Of Darkness (1966)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/dracula-prince-of-darkness-1966_20240606/Dracula%20Prince%20Of%20Darkness%201966.mp4",
    thumb: "https://thumbs.worthpoint.com/zoom/images1/1/0415/23/dracula-prince-darkness-original-half_1_c35554c3196b4e423a6cc028d96cc085.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Thriller"
  },
  {
    title: "Dead Alive (1993)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/dead-alive-1993-unrated-vhs-rip/DEAD%20ALIVE%201993%20UNRATED%20VHS%20RIP.mp4",
    thumb: "https://ntvb.tmsimg.com/assets/p14017_v_h10_ab.jpg?w=1280&h=720",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Thriller"
  },
  {
    title: "The Evil Dead Disc 1",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn600300.us.archive.org/0/items/the-evil-dead-ultimate-edition-DVD/THE_EVIL_DEAD_DISC_1.mp4",
    thumb: "https://thumbs.worthpoint.com/zoom/images4/1/0715/26/evil-dead-1981-original-american-one_1_9a8d3435d81ca47c8ab8fe917bac2ac5.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Thriller"
  },
  {
    title: "Evil Dead Ii",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/evil-dead-ii_202602/Evil%20Dead%20II.mp4",
    thumb: "https://media.posterlounge.com/img/products/350000/344624/344624_poster.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Thriller"
  },
  {
    title: "EvilDead2",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/evil-dead-2-1987/EvilDead2.mp4",
    thumb: "https://www.teahub.io/photos/full/364-3649092_evil-dead-2-movie-poster.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Thriller"
  },
  {
    title: "Army Of Darkness",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn720304.ca.archive.org/0/items/dogma.-1999.1080p.-br-rip.x-264.-bokutox.-yify_202204/Army%20of%20Darkness%20%28Director%27s%20Cut%29.mp4",
    thumb: "https://get.wallhere.com/photo/movie-poster-Army-of-Darkness-Ashley-J-Williams-deadite-Deadite-Sheila-necronomicon-Oldsmobile-Delta-88-1877157.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Thriller"
  },
  {
    title: "Army Of Darkness (1992)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn720304.ca.archive.org/0/items/dogma.-1999.1080p.-br-rip.x-264.-bokutox.-yify_202204/Army_Of_Darkness_-_Primitive_Screwhead_Edition%20supermarket%20alternative%20end.mp4",
    thumb: "https://www.armytimes.com/resizer/My_NhC1dDpuYK6KzHRhr3pcV9Zw=/1024x0/filters:format(jpg):quality(70)/cloudfront-us-east-1.images.arcpublishing.com/archetype/VLUJGM6BA5GIBNBOGUEM66RP3A.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Thriller"
  },
{
    title: "Friday The 13th (1980)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/Popcornarchive-fridayThe13th1980/Popcornarchive-fridayThe13th1980.mp4",
    thumb: "https://archive.org/download/Popcornarchive-myMovie_w8wh7/Popcornarchive-myMovie_w8wh7.thumbs/Popcornarchive-myMovie_w8wh7_000118.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Thriller",
  },
  {
    title: "The Thirteenth Floor (1999)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/the.-thirteenth.-floor.-1999.1080p.-blu-ray.x-264.-yify/The.Thirteenth.Floor.1999.1080p.BluRay.x264.YIFY.mp4",
    thumb: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjuhhxQS_49ssR18jHyisR14vDnAR0vQOsv7lJbOxEGkxOXlz7xSf46-K-NJSUMFeVe0tgK4pN-IM6giKvjz6-t8zM8HbuDoq_UQkm6zM2HrLGn6WZVzydNw3IAKanQBZRWx2ktyis_5Fk/s640/thirteenth-floor-wide.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Thriller"
  },
  {
    title: "The Notebook (2004)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/the-notebook-2004-1080p-blu-rayx-264-aac-ozlem.-179150/The%2BNotebook%2B2004%2B1080p%2BBluRay%2Bx264%2BAAC%2B-%2BOzlem.179150.mp4",
    thumb: "https://dvdcover.com/wp-content/uploads/2017/03/2017-03-30_58dd4841559f2_Notebook-BDCoverScan-700x388.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Drama"
  },
  {
    title: "Fargo (1996)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/fargo-1996_202605/Fargo%20%281996%29.mp4",
    thumb: "http://4.bp.blogspot.com/-_mw3pnFJCEY/Tq8mA0dy1JI/AAAAAAAADMA/zZIB61lHyMk/s716/Fargo-Poster-9.jpg",
    subtitle: "https://archive.org/download/Carrie.1976.720p.BluRay.x264.YIFY_201808/Carrie%20%7B1976%7D.srt",
    category: "Drama",
  },
  {
    title: "Dirty Dozen",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/dd_20260705/DD.mp4",
    thumb: "https://i.ytimg.com/vi/RllpOnKHdfY/maxresdefault.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "2001 A Space Odyssey (1968)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/2001-a-space-odyssey-1968_202407/2001%20A%20Space%20Odyssey%20%281968%29.mp4",
    thumb: "https://c8.alamy.com/comp/C0X0DP/2001-a-space-odyssey-poster-for-1968-mgm-film-directed-by-stanley-C0X0DP.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Sci-Fi",
  },
  {
    title: "The Perfect Storm (2000)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/the-perfect-storm-2000-720p-cm/The%20Perfect%20Storm%20%282000%29%20720p%20%7BCM%7D.mp4",
    thumb: "https://www.vsaauctions.com/ItemImages/000022/22223c_med.jpeg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "True Romance",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn720407.ca.archive.org/0/items/true-romance-quentin-tarantino-cut/True%20Romance.mp4",
    thumb: "https://blackheartprints.com/cdn/shop/files/TrueRomance1993MoviePosterFramed.jpg?v=1689169547",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Sinister Recut",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/sinister-recut-copia/Sinister%20Recut.mp4",
    thumb: "https://m.media-amazon.com/images/I/51NUoqDPg9L.jpg_BO30,255,255,255_UF750,750_SR1910,1000,0,C_QL100_.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Sisters (1972)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn720003.ca.archive.org/0/items/sisters.-1972.720p.-blu-ray.x-264-838479055489/Sisters.1972.720p.BluRay.x264-838479055489.mp4",
    thumb: "https://i.ebayimg.com/00/s/MTU2MlgxNjAw/z/E20AAOSwnDZT1ARJ/$_1.JPG?set_id=880000500F",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Battle Royale (2000)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn720402.ca.archive.org/0/items/Battle_Royale_2000/Battle%20Royale%202000.mp4",
    thumb: "https://www.mauvais-genres.com/37623-thickbox_default/battle-royale-movie-poster-15x23-in-2000-kinji-fukasaku-takeshi-kitano.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Foreign",
  },
  {
    title: "Tv Recut Copia",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/tv-recut/TV%20Recut%20720p%20-%20Copia.mp4",
    thumb: "https://pastposters.com/cdn/shop/files/recruit-cinema-quad-movie-poster-_4.jpg?v=1746785734",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Foreign",
  },
  {
    title: "A Brilliant Young Mind (2014)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/a.-brilliant.-young.-mind.-2014.1080p.-blu-ray.x-264.-yify/A.Brilliant.Young.Mind.2014.1080p.BluRay.x264.YIFY.mp4",
    thumb: "https://ntvb.tmsimg.com/assets/p11520744_v_h10_ae.jpg?w=1280&h=720",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action"
  },

  {
    title: "Gamer (2009)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/gamer.-2009.720p.-br-rip.x-264.-yify/Gamer.2009.720p.BrRip.x264.YIFY.mp4",
    thumb: "https://s.movieinsider.com/images/p/11326_m1252059678.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action"
  },
  
    {
      title: "They Call Me Trinity 1971",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/theycallmetrinity1971/They_Call_Me_Trinity_1971.mp4",
      thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRD11bQw6GfW5LjCS3XLAK9NaLRPhHaUSmu2DiRlj5nuQ&s=10",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category: "Action"
    },

    {
      title: "El Mariachi 1993",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/el-mariachi-vhs-1993/El%20Mariachi%20VHS%201993.mp4",
      thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcoCO67_SIpuM7z6XREMUJ9Kx4r84P2AlMqo_wDglWfw&s=10",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category: "Action"
    },
    {
      title: "Desperado 1995",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/desperado.-1995.1080p.-blu-ray.x-264.-yify/Desperado.1995.1080p.BluRay.x264.YIFY.mp4",
      thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRuIFNICeUrZrjxefMDe8kiDGnLz3Y_VDSp_g1XDlxxkw&s=10",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category: "Action"
    },
    {
      title: "Once upon a time in mexico 2004 VHS",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/once-upon-a-time-in-mexico-vhs-2004/Once%20Upon%20A%20Time%20In%20Mexico%20VHS%202004.mp4",
      thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAtztD04hLERUK0Zz3K8h4XR19u4vdbb-6sghSTMiGUQ&s=10",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category: "Action"
    },
    {
      title: "The Mummy 1999",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://dn710003.ca.archive.org/0/items/live.-free.or.-die.-hard.-2007.-h-265.1080p.-dvdrip.-ezz-rips/The.Mummy.%281999%29.H265.1080p.DVDRip.EzzRips/The.Mummy.%281999%29.H265.1080P.Dvdrip.Ezzrips.mp4",
      thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBSZeNzlP2G8HKxVmI2EcDHIAYB5fmNO7o4oxIwmmynQ&s=10",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category:  "Myth"
    },
   
    {
      title: "National Treasure Book of Secrets 2007",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/National.Treasure.Book.of.Secrets.2007.720p.BrRip.x264.YIFY/National.Treasure.Book.of.Secrets.2007.720p.BrRip.x264.YIFY.mp4",
      thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTiys5p8VSIyvqJgIkxbkH8AdQ_o005sT9sNjmj_f6nhtenXDdgCFceX8w&s=10",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category: "Action"
    },
    {
      title: "Vertical Limit 2000",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://dn710003.ca.archive.org/0/items/live.-free.or.-die.-hard.-2007.-h-265.1080p.-dvdrip.-ezz-rips/Vertical.Limit.%282000%29.H265.1080p.DVDRip.EzzRips/Vertical.Limit.%282000%29.H265.1080P.Dvdrip.Ezzrips.mp4",
      thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTfaradMxoriUb63yKZA2wQlmnuTaycy0IbYZdo0oIy_g&s=10",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category: "Action"
    },
  
    {
      title: "Aeroplanes! 1980",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://dn710003.ca.archive.org/0/items/live.-free.or.-die.-hard.-2007.-h-265.1080p.-dvdrip.-ezz-rips/Airplane%21.%281980%29.H265.1080p.DVDRip.EzzRips/Airplane%21.%281980%29.H265.1080P.Dvdrip.Ezzrips.mp4",
      thumb: "https://i.ytimg.com/vi/n9MK9F2RZww/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLDuXLIBhe1YCyG46EyG-aoctMje9A",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category: "Comedy"
    },
    {
      title: "UHF 1989",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/uhf.-1989/UHF%20%281989%29/mp4/UHF.1989.mp4",
      thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSX3ABbHBA9pJeyqDeMdrKNQmSi9vhkQnUJfDyvSz-hUYB0pGDf-fbGDb0&s=10",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category: "Comedy"
    },
    {
      title: "Spaceballs 1987",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/dogma.-1999.1080p.-br-rip.x-264.-bokutox.-yify_202204/Spaceballs+(1987).mp4",
      thumb: "https://ccapp.osu.edu/sites/default/files/styles/news_and_events_image/public/2022-11/event_spaceballs_0.jpg?h=d1cb525d&itok=6elScADy",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt", 
      category: "Comedy"
    },
     {
      title: "Memanto 2000",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/memento.-2000.1080p.-blu-ray.x-264.-yify/Memento.2000.1080p.BluRay.x264.YIFY.mp4",
      thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCgOKJ7zFEgobWrvaGE2b7Ft3EouVuEODXmIrUTDGxxQ&s=10",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category: "Action"
    },
    {
      title: "Fight Club 1999",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/fight.club.10th.anniversary.edition.1999.1080p.brrip.x264.yify_201908/Fight.Club.10th.Anniversary.Edition.1999.1080p.BrRip.x264.YIFY.mp4",
      thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjQ8mkKoJe2HsPyvU-T4qcPqotA3ydCx3QaHqgUe4LkvEX7iRYNJVo4lw&s=10",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category: "Action"
    },
    {
      title: "3000 Miles To Graceland 2001",
      AspectRatio: "16:9", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/3000-miles-to-graceland-2001/3000%20Miles%20to%20Graceland%20%282001%29.mp4",
      thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRYSujRLI-i15bBspW9ZiLENq1YpzKB0oeJG9NEdgXlZg&s",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category: "Action"
    },
    {
      title: "Flatliners 1990",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/flatliners-1990/Flatliners%20%281990%29/Flatliners%20-%201990.mp4",
      thumb: "https://miro.medium.com/1*8ETieBYfLrbJ38EiuDuNqQ.jpeg",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      category: "Action"
    },
{
    title: "The Crusades (2005)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/TheCrusades2005/The%20Crusades%20%282005%29.mp4",
    thumb: "https://ilarge.lisimg.com/image/7609399/740full-the-crusades-poster.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Children Of Heaven (1997)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/children-of-heaven-1997_202510/Children%20of%20Heaven%20%281997%29.mp4",
    thumb: "https://www.probinism.com/wp-content/uploads/2022/07/children-of-heaven-1997-1024x536.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "The Color Of Paradise (1999)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/the-color-of-paradise-1999-majid-majidi/The%20Color%20of%20Paradise%20%281999%29.mp4",
    thumb: "https://toirantour.com/blog/wp-content/uploads/2023/08/ToIranTour-The-Color-of-Paradise.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Ninth Gate, The Roman Polanski (1999)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/ninth-gate-the-roman-polanski-1999/Ninth%20Gate%2C%20The%20-Roman%20Polanski%20%281999%29.mp4",
    thumb: "https://c8.alamy.com/comp/2JKBDRY/johnny-depp-film-the-ninth-gate-freusa-1999-characters-dean-corso-director-roman-polanski-25-august-1999-warning-this-photograph-is-for-editorial-use-only-and-is-the-copyright-of-artisan-entertainment-andor-the-photographer-assigned-by-the-film-or-production-company-and-can-only-be-reproduced-by-publications-in-conjunction-with-the-promotion-of-the-above-film-a-mandatory-credit-to-artisan-entertainment-is-required-the-photographer-should-also-be-credited-when-known-no-commercial-use-can-be-granted-without-written-authority-from-the-film-company-2JKBDRY.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Monty Python And The Holy Grail (1975)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/monty.-python.and.the.-holy.-grail.-1975.1080p.-blu-ray.-h-264.-aac-rarbg/Monty.Python.and.the.Holy.Grail.1975.1080p.BluRay.H264.AAC-RARBG.mp4",
    thumb: "https://movieposterframes.com/cdn/shop/files/Generic_1_Black_66eca7bb-be8d-47f3-85ea-0bb7510fe89e_1445x.jpg?v=1713380998",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Holy Grail Hd",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/holy-grail-hd/holy-grail-hd.mp4",
    thumb: "https://images.savoysystems.co.uk/KIW/33843173.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Asterix And The Big Fight Uk English Dub",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/asterix-big-fight-720p-uk/Asterix%20and%20the%20Big%20Fight%20-%20720p%20UK%20English%20Dub.mp4",
    thumb: "https://cdn.mos.cms.futurecdn.net/qjJuHuT9frPDTGJHR7c7Tf.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Mad Monster Party ",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/mad-monster-party-hb-remastered-3bps/Mad%20Monster%20Party%20%28Hb%20Remastered%20%40%203bps%29.mp4",
    thumb: "http://www.limitedruns.com/media/cache/a9/98/a9981dd0855b92edfe2165957713109d.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "The Basketball Diaries (1995)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/the-basketball-diaries/The.Basketball.Diaries.1995.1080p.BluRay.x264.YIFY.mp4",
    thumb: "https://images.citiesbox.com/poster6/the-basketball-diaries-1995-ds06-2.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Brazil",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/brazil_20240527/BRAZIL.mp4",
    thumb: "http://xahlee.org/xa/movie/i/Brazil_movie_poster_463cd-2.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Thief (1981)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/1981-thief/1981%20Thief.mp4",
    thumb: "https://i.ytimg.com/vi/3XtHWtc_J1E/maxresdefault.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Gummo (1997)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn721702.ca.archive.org/0/items/gummo.-1997.-dvdrip.x-264/Gummo.1997.DVDRip.x264.mp4",
    thumb: "https://i.etsystatic.com/41119370/r/il/b77e5d/4766568191/il_1080xN.4766568191_bwac.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "City Of Lost Children, The Jean Pierre Jeunet & Marc Caro (1995)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/city-of-lost-children-the-jean-pierre-jeunet-marc-caro-1995/City%20of%20Lost%20Children%2C%20The%20-Jean-Pierre%20Jeunet%20%26%20Marc%20Caro%20%281995%29.mp4",
    thumb: "https://pbs.twimg.com/media/HHO81xrWMAAi7Z-.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Amelie (2001)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/amelie-full-movie-2001/Amelie%20%282001%29.mp4",
    thumb: "https://www.mauvais-genres.com/46613-thickbox_default/amelie-french-movie-poster-47x63-in-2001-r2024-jean-pierre-jeunet-audrey-tautou.jpg",
    subtitle: "https://archive.org/download/ritual.-2000.1080p.-blu-ray.x-264-yts.-lt/Ritual.2000.1080p.BluRay.eng.srt",
    category: "unknown",
  },
  {
    title: "Drowning Love (2016)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/drowning-love-2016-1080p-blu-ray/Drowning%20Love%20%282016%29%20%5B1080p%5D%20%5BBluRay%5D.mp4",
    thumb: "https://image.tmdb.org/t/p/original/ggSLuYr6h4wSaNETgsQVoEXlCDo.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "F1 The Movie (2025)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/sony-tamizh-f-1-the-movie-2025-hq-hdrip-720p-x-264/%40SonyTamizh%20-%20F1%20The%20Movie%20%282025%29%20HQ%20HDRip%20-%20720p%20-%20x264%20-%20%5B.mp4",
    thumb: "https://image.tmdb.org/t/p/original/jj5YT83OMzZeW5iHF2QyKpiMzWn.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Thug Life (2025)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/www.-1-tamil-mv.boo-thug-life-2025-tamil-hq-web-dl-1080p-avc-untouched-aac-2.0-3.8-gb-hc-esub/www.1TamilMV.boo%20-%20Thug%20Life%20%282025%29%20Tamil%20HQ%20WEB-DL%20-%201080p%20-%20AVC%20-%20UNTOUCHED%20-%20%28AAC%202.0%29%20-%203.8GB%20-%20HC-ESub.mp4",
    thumb: "https://m.media-amazon.com/images/M/MV5BN2I2M2Q1NTktN2M4OC00OGM5LTk1NDgtZWZlZDA4ZWM3NjMxXkEyXkFqcGc@._V1_.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Vc The 100 (2025)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/www.-1-tamil-mv.vc-the-100-2025-tamil-hq-hdrip-x-264-aac-400-mb-esub/www.1TamilMV.vc%20-%20The%20100%20%282025%29%20Tamil%20HQ%20HDRip%20-%20x264%20-%20AAC%20-%20400MB%20-%20ESub.mp4",
    thumb: "https://static.10tv.in/wp-content/uploads/2025/07/the-100-movie-review.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Vaaranam Aayiram (2008)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/fc-vaaranam-aayiram-2008-tamil-uncut-1080p-webrip/%5BFC%5D%20Vaaranam%20Aayiram%20%5B2008%5DTamil%20UNCUT%201080p%20WEBRip.mp4",
    thumb: "https://m.media-amazon.com/images/M/MV5BOTFhY2Q4MGItMWYwNC00NjcwLTg1MTUtYWUyYjcyNDU2ZDc0XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Drama",
  },
  {
    title: "AceVenturaPetDetective (1994)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn710005.ca.archive.org/0/items/Popcornarchive-aceVenturaPetDetective1994/Popcornarchive-aceVenturaPetDetective1994.mp4",
    thumb: "https://archive.org/download/Popcornarchive-myMovie_w8wh7/Popcornarchive-myMovie_w8wh7.thumbs/Popcornarchive-myMovie_w8wh7_000118.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Titanic ExtendedCut",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/Popcornarchive-titanicExtendedCut/Popcornarchive-titanicExtendedCut.mp4",
    thumb: "https://i.etsystatic.com/44808259/r/il/e81dfe/5215560876/il_fullxfull.5215560876_f183.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Drama",
      // Blur panel is invisible by default; active only in these ranges.
      blurTimecodes: [
        { start: "97:38", end: "97:51", opacity: 0.9 },
        { start: "98:01", end: "98:03", opacity: 0.9 },
        { start: "98:04", end: "98:15", opacity: 0.9 },
        { start: "98:22", end: "98:29", opacity: 0.9 },
        { start: "99:37", end: "99:41", opacity: 0.9 },
        { start: "105:34", end: "105:51", opacity: 0.9 },
        { start: "107:31", end: "107:43", opacity: 0.9 }
      ]
  },
  {
    title: "The Matrix  (1999)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/Popcornarchive-theMatrix1999/Popcornarchive-theMatrix1999.mp4",
    thumb: "https://archive.org/download/Popcornarchive-myMovie_iazh8/Popcornarchive-myMovie_iazh8_itemimage.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Popcornarchive (2007)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/Popcornarchive-beeMovie2007_5no3y/Popcornarchive-beeMovie2007_5no3y.mp4",
    thumb: "https://archive.org/download/Popcornarchive-myMovie_w8wh7/Popcornarchive-myMovie_w8wh7.thumbs/Popcornarchive-myMovie_w8wh7_000118.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  
  {
    title: "Alice (1988)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/Popcornarchive-alice1988/Popcornarchive-alice1988.mp4",
    thumb: "https://archive.org/download/Popcornarchive-myMovie_w8wh7/Popcornarchive-myMovie_w8wh7.thumbs/Popcornarchive-myMovie_w8wh7_000118.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Popcornarchive (1941)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/Popcornarchive-citizenKane1941_6o23s/Popcornarchive-citizenKane1941_6o23s.mp4",
    thumb: "https://i5.walmartimages.com/seo/Pop-Culture-Graphics-MOVCD3840-1941-Movie-Poster-11-x-17_c7cd7734-5db0-40a8-9868-e4976b27b39d.b06a6de12d756fcf7e0e6926c9766097.jpeg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },

  {
    title: "CorpseBrideVideo 1080p AudioAc3",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/Popcornarchive-corpseBrideVideo1080pAudioAc3/Popcornarchive-corpseBrideVideo1080pAudioAc3.mp4",
    thumb: "https://m.media-amazon.com/images/I/41UaBaMghOL.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Babel (2006)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/Popcornarchive-babel2006/Popcornarchive-babel2006.mp4",
    thumb: "https://i.ytimg.com/vi/R4CSLAxTA4Q/maxresdefault.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "RogueAgent(2022)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/Popcornarchive-rogueAgent2022/Popcornarchive-rogueAgent2022.mp4",
    thumb: "https://image-1.uhdpaper.com/wallpaper/black-adam-with-justice-society-of-america-2022-poster-4k-wallpaper-uhdpaper.com-508@1@i.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Ran (1985)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/ran-1985_202309/Ran.1985.mp4",
    thumb: "http://www.impawards.com/1985/posters/ran_ver2.jpg",
    subtitle: "https://archive.org/download/ran-1985_202309/Ran.1985.eng.srt",
    category: "unknown",
  },
  {
    title: "A Separation (2011)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/a-separation-2011/A.Separation.2011.mp4",
    thumb: "https://i.pinimg.com/736x/5b/41/71/5b41718e3002ae5a8e1b4317919d01d9.jpg",
    subtitle: "https://archive.org/download/a-separation-2011/A.Separation.2011.eng.srt",
    category: "unknown",
  },
  {
    title: "About Elly (2009)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/about-elly-2009-720p/about-elly-2009-720p.mp4",
    thumb: "https://writersblocpresents.com/main/wp-content/uploads/2015/05/aboutellyposter-700x523.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "A Hero (2021)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn721808.ca.archive.org/0/items/a-hero-2021-net-naija.com/A%20Hero%20%282021%29%20%28NetNaija.com%29.ia.mp4",
    thumb: "https://keithandthemovies.com/wp-content/uploads/2021/10/heroposter.jpg",
    subtitle: "https://archive.org/download/a-separation-2011/A.Separation.2011.eng.srt",
    category: "unknown",
  },
  {
    title: "Ritual (2000)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/ritual.-2000.1080p.-blu-ray.x-264-yts.-lt/Ritual.2000.1080p.BluRay.x264-%5BYTS.LT%5D.mp4",
    thumb: "https://i.pinimg.com/736x/67/6f/ec/676fec160e9ef77950e2adf100648d06.jpg",
    subtitle: "https://archive.org/download/ritual.-2000.1080p.-blu-ray.x-264-yts.-lt/Ritual.2000.1080p.BluRay.eng.srt",
    category: "unknown",
  },
  {
    title: "The Ballad Of Narayama (1983)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/the-ballad-of-narayama-1983/The.Ballad.of.Narayama.1983.1080p.BluRay.H264.AAC-VXT.mp4",
    thumb: "https://pastposters.com/cdn/shop/files/ballad-of-nara-yama-cinema-quad-movie-poster-_2.jpg?v=1746701995&width=1946",
    subtitle: "https://archive.org/download/the-ballad-of-narayama-1983/The.Ballad.of.Narayama.1983.eng.srt",
    category: "unknown",
  },
  {
    title: "Peppermint Candy (1999)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/peppermint-candy-1999/Peppermint.Candy.1999.1080p.BluRay.x264.AAC5.1-%5BYTS.MX%5D.mp4",
    thumb: "https://www.filmvandaag.nl/api/og-image/movie/22142-peppermint-candy.jpg",
    subtitle: "https://archive.org/download/peppermint-candy-1999/Peppermint.Candy.1999.eng.srt",
    category: "unknown",
  },
  {
    title: "Magadheera (2009)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/Magadheera_2009_BD_RIP_DD-5.1_ShantX-DVD/Magadheera%20%282009%29%20Telugu%20Bluray%20-%201080p%20-%20AVC%20-%20%5BDTS%2BDD_5.1%20-%20448kbps%5D%20-%20Esubs.mp4",
    thumb: "https://venkatarangan.com/wp-content/uploads/2016/03/Magadheera-featured.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "AnimePahe Kotonoha No Niwa 01 Bd Coalgirls",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/anime-pahe-kotonoha-no-niwa-01-bd-1080p-coalgirls/AnimePahe_Kotonoha_no_Niwa_-_01_BD_1080p_Coalgirls.mp4",
    thumb: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjoKfMtmUGnOy0l-d1RwX2nTz3newG1UMKmOSUNsItJQohElW6ZO78HZcYHveZ-pRBtTZfm875ZhBJgNQ2fHyAl5oWwIXo-CFal0oA732p3a5BJHRtaYZwlHMcdinFJt5WFxqiwIimqD_a6/s1600/kotonohanoniwall.png",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Through The Olive Trees (1994)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/through-the-olive-trees-fa/Through%20the%20Olive%20Trees%20%281994%29%20USA%20Criterion%20Bluray.mp4",
    thumb: "https://asianfilmarchive.org/wp-content/uploads/2021/06/Retro_AK39.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Taste Of Cherry (1997)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/taste.of.cherry.1997/taste.of.cherry.1997.internal.bdrip.x264-manic.mp4",
    thumb: "https://i5.walmartimages.com/seo/Taste-of-Cherry-Movie-Poster-11-x-17-in_f3a4ea5e-77e1-402e-9df3-f3188d21fd3b.07f5c137c4da0bf7698ba39bf92c8108.jpeg",
    subtitle: "https://archive.org/download/taste.of.cherry.1997/taste.of.cherry.1997.internal.bdrip.x264-manic.srt",
    category: "unknown",
  },
  {
    title: "Close Up (1990)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/close-up_1990/Close-Up.1990.1080p.BluRay.x264-CiNEFiLE.mp4",
    thumb: "https://ih1.redbubble.net/image.5891088677.7758/fposter,small,wall_texture,square_product,600x600.u1.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "The Last Emperor Recorded (1990)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/The_Last_Emperor_Recorded_1990_off_VHS/The_Last_Emperor_Recorded_1990_off_VHS.mp4",
    thumb: "https://play-lh.googleusercontent.com/1_nJriLV7MzNvtOGt_fmkaMHQt6kUk8Kli1FLhWrR_Dy5QfdPiU16HwgUo7Nls7jPmbL_Y6aDHAYWD-DT00=w600-h300-pc0xffffff-pd",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },

  {
    title: "Goodfellas (1990)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/goodfellas.-1990.1080p.-blu-ray.x-264-yts.-am_202608/Goodfellas.1990.1080p.BluRay.x264-%5BYTS.AM%5D.mp4",
    thumb: "https://i.etsystatic.com/49878930/r/il/a0ecb3/6488760382/il_1080xN.6488760382_476m.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Cell (2016)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/cell.-2016.720p.-blu-ray.x-264-yts.-ag/Cell.2016.720p.BluRay.x264-%5BYTS.AG%5D.mp4",
    thumb: "https://thefancarpet.com/wp-content/uploads/2016/07/cellposter.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Michael (2026)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/michael.-2026.1080p.-webrip.x-264.-aac-5.1-yts.-bz_202606/Michael.2026.1080p.WEBRip.x264.AAC5.1-%5BYTS.BZ%5D.mp4",
    thumb: "https://michaeljacksonmarket.com/wp-content/uploads/2026/04/img_5302.jpeg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Roar (1981)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/1981-roar.-1981.1080p.-blu-ray.x-264.-yts.-ag/1981%20Roar.1981.1080p.BluRay.x264.%5BYTS.AG%5D.mp4",
    thumb: "https://i.pinimg.com/originals/e6/9c/e2/e69ce2fccd44a1fdb9d8e3d5fa12a964.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Coma (2019)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/coma.-2019.720p.-blu-ray.x-264.-aac-yts.-mx_202607/Coma.2019.720p.BluRay.x264.AAC-%5BYTS.MX%5D.mp4",
    thumb: "https://images.fanart.tv/fanart/coma-61a9e7b433131.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Sci-Fi",
  }, 
  {
    title: "Troll (2022)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/troll.-2022.1080p.-webrip.x-264.-aac-5.1-yts.-mx/Troll.2022.1080p.WEBRip.x264.AAC5.1-%5BYTS.MX%5D.mp4",
    thumb: "https://i.ytimg.com/vi/nNrOlMu4xd4/maxresdefault.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Midnight Express (1978)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/midnight.-express.-1978.720p.-blu-ray.x-264-yts.-ag/Midnight%20Express%20%281978%29%20%5BYTS.AG%5D/Midnight.Express.1978.720p.BluRay.x264-%5BYTS.AG%5D.mp4",
    thumb: "https://www.vintagemovieposters.co.uk/wp-content/uploads/2015/07/midnightexpressquadlarge1.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Oppenheimer (2023)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/oppenheimer.-2023.1080p.-blu-ray.x-264.-aac-5.1-yts.-mx_202509/Oppenheimer.2023.1080p.BluRay.x264.AAC5.1-%5BYTS.MX%5D.mp4",
    thumb: "https://images.wallpapersden.com/image/download/oppenheimer-2023-movie-poster_bmVpamqUmZqaraWkpJRnaWplrWZpaWU.jpg",
    subtitle: "https://archive.org/download/oppenheimer.-2023.1080p.-blu-ray.x-264.-aac-5.1-yts.-mx_202509/Oppenheimer.2023.1080p.BluRay.x264.AAC5.1-%5BYTS.MX%5D.srt",
    category: "Bio",
  }, 
  {
    title: "The Time Traveler's Wife (2009)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/the.-time.-travelers.-wife.-2009.720p.-blu-ray.x-264-yts.-ag/The.Time.Traveler%27s.Wife.2009.720p.BluRay.x264-%5BYTS.AG%5D.mp4",
    thumb: "https://image.tmdb.org/t/p/original/1IXxWN99959OCslOwgC8yqJ7cs.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Assassin's Creed Lineage (2009)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/assassins.-creed.-lineage.-2009.1080p.-blu-ray.x-264.-aac-yts.-mx/Assassin%27s.Creed.Lineage.2009.1080p.BluRay.x264.AAC-%5BYTS.MX%5D.mp4",
    thumb: "https://og.simkl.in/image/details/?poster=https://simkl.in/posters/15/15136539597f7bf973_m.webp&year=2009&type=TV+Shows&title=Assassin's+Creed+Lineage&rating=6.79&avatar=&w=1200&h=630",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Sisu Road To Revenge (2025)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/sisu.-road.-to.-revenge.-2025.720p.-webrip.x-264.-aac-yts.-lt/Sisu.Road.To.Revenge.2025.720p.WEBRip.x264.AAC-%5BYTS.LT%5D.mp4",
    thumb: "https://www.shmoti.com/ImageFiles/Image_555x271/20251115_Banner_SisuSE20251115.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
 
  {
    title: "The Inglorious Bastards (1978)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/the.-inglorious.-bastards.-1978.720p.-blu-ray.x-264.-aac-yts.-mx/The.Inglorious.Bastards.1978.720p.BluRay.x264.AAC-%5BYTS.MX%5D.mp4",
    thumb: "https://metadata-static.plex.tv/f/gracenote/f698ce4843f5b85db77a438da4fd2a0e.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "My Boss, My Hero (2001)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/my.-boss.-my.-hero.-2001.1080p.-blu-ray.x-264-yts.-lt/My.Boss%2C.My.Hero.2001.1080p.BluRay.x264-%5BYTS.LT%5D.mp4",
    thumb: "https://is5-ssl.mzstatic.com/image/thumb/vxV35fIWpynh1wlXjEfOlA/1200x630mw.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Foreign",
  },
  {
    title: "Eye In The Sky (2007)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/eye-in-the-sky-2007-1080p-blu-ray-5.1-yts.-mx/Eye%20In%20The%20Sky%20%282007%29%20%5BCHINESE%5D%20%5B1080p%5D%20%5BBluRay%5D%20%5B5.1%5D%20%5BYTS.MX%5D/Eye.In.The.Sky.2007.CHINESE.1080p.BluRay.x264.AAC5.1-%5BYTS.MX%5D.mp4",
    thumb: "https://cdn.craft.cloud/5598c3e0-8138-448a-b047-9113ed130c47/assets/films/eyeinthesky/EyeinTheSky-HomePageMobile-750x414.jpg",
    subtitle: "https://archive.org/download/eye-in-the-sky-2007-1080p-blu-ray-5.1-yts.-mx/Eye%20In%20The%20Sky%20%282007%29%20%5BCHINESE%5D%20%5B1080p%5D%20%5BBluRay%5D%20%5B5.1%5D%20%5BYTS.MX%5D/Eye.In.The.Sky.2007.CHINESE.1080p.BluRay.x264.AAC5.1-%5BYTS.MX%5D.srt",
    category: "Foreign",
  },
  {
    title: "Superbad (2007)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/superbad.-2007.-unrated.-1080p.-blu-ray.x-264.-aac-5.1-yts.-mx/Superbad.2007.UNRATED.1080p.BluRay.x264.AAC5.1-%5BYTS.MX%5D.mp4",
    thumb: "https://i.etsystatic.com/35681979/r/il/2febb9/3914893314/il_1080xN.3914893314_cbqy.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "1994 Kurt Russel Stargate (1994)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/1994-kurt-russel-stargate/1994%20-%20Kurt%20Russel%20-%20Stargate.mp4",
    thumb: "https://www.sci-fimovieposters.co.uk/images/posters-s/S-0014_Stargate_movie_poster_l.jpg",
    subtitle: "https://archive.org/download/1994-kurt-russel-stargate/1994%20-%20Kurt%20Russel%20-%20Stargate.srt",
    category: "unknown",
  },
  {
    title: "Stargate (1994)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/stargate-1994_202510/Stargate%20%281994%29.mp4",
    thumb: "https://www.sci-fimovieposters.co.uk/images/posters-s/S-0014_Stargate_movie_poster_l.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Warlock (1989)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/warlock.-1989.720p.-brrip.-xvi-d.-ac-3-rarbg/Warlock.1989.720p.BRRip.XviD.AC3-RARBG.mp4",
    thumb: "https://www.rarovhs.com/wp-content/uploads/2019/09/warlock-1989-poster.jpg",
    subtitle: "https://archive.org/download/warlock.-1989.720p.-brrip.-xvi-d.-ac-3-rarbg/Warlock.1989.720p.BRRip.XviD.AC3-RARBG-eng.srt",
    category: "unknown",
  },
  {
    title: "The Mist (2007)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/the.-mist.-2007.1080p.-blu-ray.-h-264.-aac-rarbg/The.Mist.2007.1080p.BluRay.H264.AAC-RARBG.mp4",
    thumb: "https://www.themoviedb.org/t/p/original/wfS0cq5JXtelUjRMG3iUvRGBcML.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Thriller",
  },
  {
    title: "Swordsmen (2011)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/swordsmen.-2011.-subbed.-1080p.-blu-ray.-h-264.-aac-rarbg_202407/Swordsmen.2011.SUBBED.1080p.BluRay.H264.AAC-RARBG/Swordsmen.2011.SUBBED.1080p.BluRay.H264.AAC-RARBG.mp4",
    thumb: "https://www.filmvandaag.nl/api/og-image/movie/73472-swordsmen.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Shaun Of The Dead (2004)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/shaun.-of.-the.-dead.-2004.1080p.-blu-ray.-h-264.-aac-rarbg/Shaun.Of.The.Dead.2004.1080p.BluRay.H264.AAC-RARBG.mp4",
    thumb: "https://vice-press.com/cdn/shop/articles/Shaun-of-the-dead-Matt-Ferguson-Alternative-Movie-Poster-Quad.jpg?v=1581009873&width=1100",
    subtitle: "https://archive.org/download/the.-passion.of.the.-christ.-2004.720p.-br-rip.x-264.-yify/The.Passion.of.the.Christ.2004.720p.BrRip.x264.YIFY.srt",
    category: "unknown",
  },
  {
    title: "No Country For Old Men (2007)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/no.-country.-for.-old.-men.-2007.1080p.-br-rip.x-264.-yify/No.Country.For.Old.Men.2007.1080p.BrRip.x264.YIFY.mp4",
    thumb: "https://static.vecteezy.com/system/resources/previews/067/607/357/non_2x/no-smoking-no-drinking-no-eating-no-littering-no-littering-no-smoking-vector.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Tenebrae (1982)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/Tenebrae.1982.1080p.BluRay.H264.AACRARBG/Tenebrae.1982.1080p.BluRay.H264.AAC-RARBG.mp4",
    thumb: "https://cdn.abcotvs.com/dip/images/16855005_anna-wintour-clean-TN-img.jpg?w=1600",
    subtitle: "https://archive.org/download/a-long-ride-from-hell-1968-english.-dv-drip.-720p.x-264.-aac..-esubs.-by-juleyano/The%20Slave%20%281962%29%20English.NTSC.DvDRip.720p.%20x264.AAC..ESubs.Chapters.BY.juleyano.srt",
    category: "unknown",
  },
  {
    title: "Unforgiven (1992)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/unforgiven.-1992.1080p.-br-rip.x-264.-yify_202305/Unforgiven.1992.1080p.BrRip.x264.YIFY.mp4",
    thumb: "https://shatpod.com/movies/wp-content/uploads/unforgiven-movie-poster-1992.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Elektra (2005)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/elektra-directors-cut-2005/Elektra.2005.DC.1080p.BluRay.x265-RARBG/Elektra.2005.DC.1080p.BluRay.x265-RARBG.mp4",
    thumb: "https://pic.bstarstatic.com/ugc/151856c262088f0fc26af95f772b257dcc9da09b.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "The Passion Of The Christ (2004)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/the.-passion.of.the.-christ.-2004.720p.-br-rip.x-264.-yify/The.Passion.of.the.Christ.2004.720p.BrRip.x264.YIFY.mp4",
    thumb: "https://www.simondwyer.com/files/passion-of-the-christ-15354.jpg",
    subtitle: "https://archive.org/download/the.-passion.of.the.-christ.-2004.720p.-br-rip.x-264.-yify/The.Passion.of.the.Christ.2004.720p.BrRip.x264.YIFY.srt",
    category: "Bio",
  },
  {
    title: "Diary Of A Wimpy Kid Rodrick Rules (2011)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/diary.-of.-a.-wimpy.-kid.-rodrick.-rules.-2011.1080p.-blu-ray.-h-264.-aac-rarbg/Diary.Of.A.Wimpy.Kid.Rodrick.Rules.2011.1080p.BluRay.H264.AAC-RARBG.mp4",
    thumb: "https://i.ytimg.com/vi/XplwhBFB8t0/maxresdefault.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Bullet Train (2022)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/carnivalkanyewest/Bullet.Train.2022.1080p.BluRay.x264.AAC5.1-%5BYTS.MX%5D.mp4",
    thumb: "https://i.etsystatic.com/43906454/r/il/c8bf80/5703865504/il_1080xN.5703865504_12v1.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Scary MoVie (2013)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/carnivalkanyewest/Scary.MoVie.2013.1080p.BluRay.x264.YIFY.mp4",
    thumb: "https://image.tmdb.org/t/p/original/mYFFk3H8AO3A5e2zU7yqMXQQrDv.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Con Air (1997)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/con-air-1997_202603/Con%20Air%201997.mp4",
    thumb: "https://image.tmdb.org/t/p/original/tyLrITGcqnqw8H6pcAwVScUhqot.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Raising Arizona (1987)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/raising.-arizona.-1987.720p.-blu-ray.x-264-yts.-am/Raising.Arizona.1987.720p.BluRay.x264-%5BYTS.AM%5D.mp4",
    thumb: "https://shatpod.com/movies/wp-content/uploads/Raising-Arizona-1987-Movie-Poster.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Final Fantasy The Spirits Within (2001)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/final.-fantasy.-the.-spirits.-within.-2001.720p.-blu-ray.-dts.x-264-esi-r.-proper/Final.Fantasy.The.Spirits.Within.2001.720p.BluRay.DTS.x264-ESiR.PROPER.mp4",
    thumb: "https://image.tmdb.org/t/p/original/jWNFpL7NLlDRcOJXGRwJkWbeexo.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "The Da Vinci Code (2006)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/the.-da.-vinci.-code.-2006.1080p.-blu-ray.-h-264.-aac-rarbg_202605/The.Da.Vinci.Code.2006.1080p.BluRay.H264.AAC-RARBG.mp4",
    thumb: "https://i.etsystatic.com/47325174/r/il/ae4a67/5612803928/il_1080xN.5612803928_zw94.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "The Prestige (2006)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/the-prestige-2006-1080p-blu-ray-x-264-ac-3-ozlem/The%20Prestige%202006%201080p%20BluRay%20x264%20AC3%20-%20Ozlem.mp4",
    thumb: "https://levycreative.com/wp-content/uploads/2023/05/kevinmcgivern_prestige.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Dead Poets Society (1989)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/dead-poets-society-1989-1080p-blu-ray-x-264-aac-ozlem_202402/Dead%20Poets%20Society%201989%201080p%20BluRay%20x264%20AAC%20-%20Ozlem.mp4",
    thumb: "https://images.citiesbox.com/poster8/dead-poets-society-1989-ds04-1.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "The Message (1977)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/themessage.1977.1080p.bluray.x264.aac.ozlem.dual.eng.urdu/The%20Message%201977%201080p%20BluRay%20x264%20AAC%20-%20Ozlem%20Dual%20Eng%20Urdu.mp4",
    thumb: "https://www.themoviedb.org/t/p/original/58TegriMzKWKp2fDrykbRsx9APM.jpg",
    subtitle: "https://archive.org/download/a-long-ride-from-hell-1968-english.-dv-drip.-720p.x-264.-aac..-esubs.-by-juleyano/The%20Slave%20%281962%29%20English.NTSC.DvDRip.720p.%20x264.AAC..ESubs.Chapters.BY.juleyano.srt",
    category: "unknown",
  },
  {
    title: "Casablanca(1942)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://ia800902.us.archive.org/35/items/some-of-the-best-movies-ever-produced/Casablanca%2C%20by%20Michael%20Curtiz%20%281942%29%20Remastered%20%26%20Colorized.mp4",
    thumb: "https://i.etsystatic.com/63076112/r/il/f720ec/7392405156/il_1080xN.7392405156_iv6t.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Gone With The Wind(1939)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn711003.ca.archive.org/0/items/TheScarlettOharaStory/WatchGoneWithTheWind1939.mp4",
    thumb: "https://c8.alamy.com/comp/R00CB0/gone-with-the-wind-year-1939-usa-director-victor-fleming-clark-gable-vivien-leigh-movie-poster-fr-R00CB0.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Sholay (Hindustani, Trans Embers), By Ramesh Sippy (1975)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/some-of-the-best-movies-ever-produced/Sholay%20%28Hindustani%2C%20trans.%20Embers%29%2C%20by%20Ramesh%20Sippy%20%281975%29%20Indian%20epic%20action-adventure%20-%20Director%27s%20Cut%20contains%20the%20original%20ending.mp4",
    thumb: "https://filmheritagefoundation.co.in/wp-content/uploads/2025/06/Sholay-1975-Poster-2-Credit-Film-Heritage-Foundation-1024x684.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Foreign",
  },
  {
    title: "12 Angry Men (1957)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/12.Angry.Men.1957.720p.BRrip.x264.YIFY_201902/12.Angry.Men.1957.720p.BRrip.x264.YIFY.mp4",
    thumb: "https://c8.alamy.com/comp/A14P1H/twelve-angry-men-1957-sidney-lumet-movie-poster-A14P1H.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "The Magnificent Seven (1960)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/the.-magnificent.-seven.-1960.720p.-blu-ray.x-264.-yify/The.Magnificent.Seven.1960.720p.BluRay.x264.YIFY.mp4",
    thumb: "https://c8.alamy.com/comp/2K0ADC2/the-magnificent-seven-is-a-1960-american-western-film-directed-by-john-sturges-the-screenplay-by-william-roberts-is-a-remake-in-an-old-west-style-of-akira-kurosawas-1954-japanese-film-seven-samurai-the-ensemble-cast-includes-yul-brynner-steve-mcqueen-charles-bronson-robert-vaughn-brad-dexter-james-coburn-and-horst-buchholz-as-a-group-of-seven-gunfighters-and-eli-wallach-as-their-main-antagonist-poster-for-film-2K0ADC2.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "The Undefeated (1969)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/the-undefeated-1969-post-civil-war-western-john-wayne-rock-hudson/The%20Undefeated%20%281969%20Post%20Civil%20War%20Western%20John%20Wayne%20Rock%20Hudson%29.mp4",
    thumb: "https://images.fineartamerica.com/images/artworkimages/mediumlarge/2/the-undefeated-1969--album.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Krull (1983)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/krull.-1983.1080p.-blu-ray.x-264.-yify_202408/Krull.1983.1080p.BluRay.x264.YIFY.mp4",
    thumb: "https://www.mauvais-genres.com/48727-thickbox_default/krull-french-movie-poster-15x21-in-1983-peter-yates-ken-marsall.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Warm Bodies (2013)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/Popcornarchive-warmBodies2013/Popcornarchive-warmBodies2013.mp4",
    thumb: "https://ca-times.brightspotcdn.com/dims4/default/fe4040e/2147483647/strip/true/crop/600x315+0+43/resize/1200x630!/quality/75/?url=https://california-times-brightspot.s3.amazonaws.com/14/28/03c456d2606105e54fb6f32a835e/la-et-mn-fall-movie-sneaks-list-20130901-001",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "IceAge 2001",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/Popcornarchive-iceAge_w65mv/Popcornarchive-iceAge_w65mv.mp4",
    thumb: "https://i.pinimg.com/originals/63/df/b2/63dfb2e2b31e71de317a1847976ffa93.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "They Live (1988)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/they.-live.-1988.-remastered.-1080p.-blu-ray.-h-264.-aac-rarbg_202605/They.Live.1988.REMASTERED.1080p.BluRay.H264.AAC-RARBG.mp4",
    thumb: "https://i.pinimg.com/originals/24/f6/c1/24f6c146e577ec88e46204372d8b78a9.jpg",
    subtitle: "https://archive.org/download/a-long-ride-from-hell-1968-english.-dv-drip.-720p.x-264.-aac..-esubs.-by-juleyano/The%20Slave%20%281962%29%20English.NTSC.DvDRip.720p.%20x264.AAC..ESubs.Chapters.BY.juleyano.srt",
    category: "unknown",
  },
  {
    title: "Swiss Family Robinson (1960)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/swiss.-family.-robinson.-1960.1080p.-blu-ray.-h-264.-aac-rarbg/Swiss.Family.Robinson.1960.1080p.BluRay.H264.AAC-RARBG.mp4",
    thumb: "https://www.build-electronic-circuits.com/wp-content/uploads/2022/10/fullAdder2-1024x520.png",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "The Fall Of The Roman Empire (1964)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/the.-fall.of.the.-roman.-empire.-1964.1080p.-blu-ray.x-265-rarbg/The.Fall.of.the.Roman.Empire.1964.1080p.BluRay.x265-RARBG.mp4",
    thumb: "https://www.rarefilmposters.com/wp-content/uploads/FALL-OF-THE-ROMAN-EMPIRE-Quad-C-1.jpg",
    subtitle: "https://archive.org/download/a-long-ride-from-hell-1968-english.-dv-drip.-720p.x-264.-aac..-esubs.-by-juleyano/The%20Trojan%20Horse%20%281961%29%20Italian.NTSC.DvDRip.480p.%20x264.AAC.5.1.ESubs.Chapters.BY.juleyano.srt",
    category: "unknown",
  },
  {
    title: "Seven Brides For Seven Brothers (1954)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/seven.-brides.for.-seven.-brothers.-1954.1080p.-blu-ray.-h-264.-aac-rarbg/Seven.Brides.for.Seven.Brothers.1954.1080p.BluRay.H264.AAC-RARBG.mp4",
    thumb: "https://img.moviepostershop.com/seven-brides-for-seven-brothers-movie-poster-1954-1020208245.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Virus (1999)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/virus.-1999.1080p.-blu-ray.-h-264.-aac-rarbg/Virus.1999.1080p.BluRay.H264.AAC-RARBG.mp4",
    thumb: "https://image.tmdb.org/t/p/original/dYK0hJC9oHmstcBZF6wyTVLNzsl.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Scanners (1981)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/scanners-1981-1080p/Scanners%20%281981%29%20-%201080p.mp4",
    thumb: "http://galerezo.com/cdn/shop/files/Horror_1_Black_00854d05-e018-4489-a0c8-7674abfd7be5.jpg?v=1718362362",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Jeremiah Johnson (1972)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/jeremiah.-johnson.-1972.1080p.-blu-ray.-h-264.-aac-rarbg/Jeremiah.Johnson.1972.1080p.BluRay.H264.AAC-RARBG.mp4",
    thumb: "https://www.originalfilmart.com/cdn/shop/products/jeremiah_johnson_1972_half_original_film_art_1800x.jpg?v=1551890813",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Rosemary's Baby",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/rosemarys-baby_202105/Rosemary%27s%20Baby.mp4",
    thumb: "https://www.originalfilmart.com/cdn/shop/products/rosemarys_baby_1968_lc7_original_film_art_f_2500x.jpg?v=1565861172",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Oceans Eleven (1960)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/oceans.-eleven.-1960.1080p.-blu-ray.-h-264.-aac-rarbg/Oceans.Eleven.1960.1080p.BluRay.H264.AAC-RARBG.mp4",
    thumb: "https://cdn.posteritati.com/posters/000/000/014/680/oceans-eleven-md-web.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
 /* {
    title: "Monty Python And The Holy Grail (1975)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/monty.-python.and.the.-holy.-grail.-1975.1080p.-blu-ray.-h-264.-aac-rarbg/Monty.Python.and.the.Holy.Grail.1975.1080p.BluRay.H264.AAC-RARBG.mp4",
    thumb: "https://movieposterframes.com/cdn/shop/files/Generic_1_Black_66eca7bb-be8d-47f3-85ea-0bb7510fe89e_1445x.jpg?v=1713380998",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },*/
  {
    title: "Reservoir Dogs (1992)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/reservoir-dogs.-1992.-blu-ray.-1080p.x-264.-yify_202307/Reservoir%20Dogs.1992.BluRay.1080p.x264.YIFY.mp4",
    thumb: "https://atthemovies.uk/cdn/shop/products/P1051-Reservoir-Dogs.jpg?v=1621380935",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Dracula (1992)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/dracula.-1992.1080p.-blu-ray.x-264.-yify_202507/dracula.-1992.1080p.-blu-ray.x-264.-yify.ia.mp4",
    thumb: "https://alternativemovieposters.com/wp-content/uploads/2022/09/YVANQUINET_DRACULA.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Queen Of The Damned (2002)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://ia600708.us.archive.org/18/items/queen.of.the.-damned.-2002.720p.-br-rip.x-264.-bokutox.-yify_202605/Queen.of.the.Damned.2002.720p.BrRip.x264.BOKUTOX.YIFY.mp4",
    thumb: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhtyNlFqEw2fwYuQkt7EV4jqZPgTLOVFVnDQ1ZYEgPRsQ8iCxLFVVWohIj_dLPt5jzlFvVML2BgRZidq2oMyHUUyNgi8RIgn8OIqz5hRMgmp00jZa1Dhflf9RDf7XlLZp9CqC_vYNVrdCRX38YB_wAKUT_UxjpJkaLpFQlt97xPojymrKwkp41kQhZPtQ/s5000/2002+Queen+Of+The+Damned.+Music+From+And+Inspired+By+The+Motion+Picture+(CD)+(5).jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Michael Jackson This Is It (2009)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/MichaelJacksonThisIsIt2009DVDRipXviDMAXSPEEDWww.torentz.3xforum.ro/Michael%20Jackson%20This%20Is%20It%20%282009%29%20DVDRip%20XviD-MAXSPEED%20www.torentz.3xforum.ro.mp4",
    thumb: "https://i.ebayimg.com/images/g/uXwAAOSwfyVmAYJg/s-l1600.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Back To The Future (1985)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/back.to.the.-future.-1985.1080p.-brrip.x-264.-deceit.-yify_202605/Back.to.the.Future.1985.1080p.Brrip.x264.Deceit.YIFY.mp4",
    thumb: "https://www.cinemapostergallery.co.uk/wp-content/uploads/2023/01/Back-to-the-Future-Original-US-One-Sheet-Poster-Framed-1200x1200.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Back To The Future Part Ii (1989)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/back.to.the.-future.-part.-ii.-1989.-remastered.-1080p.-blu-ray.x-265-rbg/Back.to.the.Future.Part.II.1989.REMASTERED.1080p.BluRay.x265-RBG.ia.mp4",
    thumb: "https://www.vintagemovieposters.co.uk/wp-content/uploads/2022/04/IMG_6095-scaled.jpeg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Back To The Future Part 3 (1990)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/back.to.the.-future.-part.-3.1990.1080p.-brrip.x-264.-deceit.-yify/Back.to.the.Future.Part.3.1990.1080p.Brrip.x264.Deceit.YIFY.mp4",
    thumb: "https://shatpod.com/movies/wp-content/uploads/Back-To-The-Future-III-Movie-Poster-1990.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "The Trojan Horse (1961)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/a-long-ride-from-hell-1968-english.-dv-drip.-720p.x-264.-aac..-esubs.-by-juleyano/The%20Trojan%20Horse%20%281961%29%20Italian.NTSC.DvDRip.480p.%20x264.AAC.5.1.ESubs.Chapters.BY.juleyano.mkv",
    thumb: "https://shefali.dev/wp-content/uploads/2025/01/Screenshot-2025-01-06-174155-1024x507.png",
    subtitle: "https://archive.org/download/a-long-ride-from-hell-1968-english.-dv-drip.-720p.x-264.-aac..-esubs.-by-juleyano/The%20Trojan%20Horse%20%281961%29%20Italian.NTSC.DvDRip.480p.%20x264.AAC.5.1.ESubs.Chapters.BY.juleyano.srt",
    category: "unknown",
  },
  {
    title: "Morgan, The Pirate (1960)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/a-long-ride-from-hell-1968-english.-dv-drip.-720p.x-264.-aac..-esubs.-by-juleyano/Morgan%2C%20the%20Pirate%20%281960%29%20English.DvDRip.720p.x264.AAC.5.1.Esubbs.BY.juleyano.mp4",
    thumb: "https://lp-cms-production.imgix.net/2024-09/00-quebec-lp-com-final.jpg?auto=format,compress&q=72&fit=crop",
    subtitle: "https://archive.org/download/a-long-ride-from-hell-1968-english.-dv-drip.-720p.x-264.-aac..-esubs.-by-juleyano/Morgan%2C%20the%20Pirate%20%281960%29%20English.DvDRip.720p.x264.AAC.5.1.Esubbs.BY.juleyano.srt",
    category: "unknown",
  },
 
  {
    title: "The Merchant Of Four Seasons (1972)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/y-2-mate.is-the-merchant-of-four-seasons-original-title-handler-der-vier-jahresz/Y2Mate.is%20-%20The%20Merchant%20of%20Four%20Seasons%20%20Original%20title%20H%C3%A4ndler%20der%20vier%20Jahreszeiten%20%201972%20%20RW.%20Fassbinder-PM6pTpBGIuI-1080p-1629949863508.mp4",
    thumb: "https://cinema-talk.com/wp-content/uploads/2020/05/3-4.jpg?w=510&h=372",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Journey Back To Oz (1972)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/journey-back-to-oz-1972-full-1983-family-home-entertainment-vhs/Journey%20Back%20to%20Oz%20%281972%29%20%28full%201983%20Family%20Home%20Entertainment%20VHS%29.mp4",
    thumb: "https://i.ebayimg.com/images/g/HQsAAOSwIO9ci6tW/s-l1600.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Blue Movies (1988)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/blue-movies-1988-vhs-rip/BLUE%20MOVIES%201988%20VHS%20RIP.mp4",
    thumb: "https://m.media-amazon.com/images/M/MV5BYzI1YjAwOTUtOTJiZS00MDRmLTk0NjAtMmVhYmRlNWQzMTkxXkEyXkFqcGc@._V1_FMjpg_UX1024_.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "The Silence Of The Lambs (1991)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/the-silence-of-the-lambs-1991_202405/The%20Silence%20of%20the%20Lambs%201991.mp4",
    thumb: "https://c8.alamy.com/comp/BKPER2/the-silence-of-the-lambs-1991-poster-sol-001-05-os-BKPER2.jpg",
    subtitle: "https://archive.org/download/the.-passion.of.the.-christ.-2004.720p.-br-rip.x-264.-yify/The.Passion.of.the.Christ.2004.720p.BrRip.x264.YIFY.srt",
    category: "unknown",
  },
  {
    title: "The Slave (1962)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/a-long-ride-from-hell-1968-english.-dv-drip.-720p.x-264.-aac..-esubs.-by-juleyano/The%20Slave%20%281962%29%20English.NTSC.DvDRip.720p.%20x264.AAC..ESubs.Chapters.BY.juleyano.mkv",
    thumb: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgyj1ZeNISitkCf-mQElC9PG-BeowFh-3uKRkZbRH7GUb-zc5zMAiaVv_9JLmyqCay7UJt9CesP_a3_o2JSPiIcyP1Kbx8W5P6Otku3LKx9L_I7lTDVCTxLz-WKPrGWW2ExSVraURVS/w1200-h630-p-k-no-nu/slave.jpg",
    subtitle: "https://archive.org/download/a-long-ride-from-hell-1968-english.-dv-drip.-720p.x-264.-aac..-esubs.-by-juleyano/The%20Slave%20%281962%29%20English.NTSC.DvDRip.720p.%20x264.AAC..ESubs.Chapters.BY.juleyano.srt",
    category: "unknown",
  },
  {
    title: "The Towering Inferno (1974)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/the.-towering.-inferno.-1974/The.Towering.Inferno.1974.mp4",
    thumb: "https://www.mauvais-genres.com/46672-thickbox_default/the-towering-inferno-us-movie-poster-27x41-in-1974-john-guillermin-steve-mcqueen.jpg",
    subtitle: "https://archive.org/download/the.-towering.-inferno.-1974/The.Towering.Inferno.1974.English.srt",
    category: "unknown",
  },

  {
    title: "That Darn Cat (1965)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/that-darn-cat-1965_202205/That%20Darn%20Cat%201965.mp4",
    thumb: "https://1.bp.blogspot.com/-qd-RgqERy2s/Xxsmx2EfdNI/AAAAAAAAMdI/ucQU0IxOPboce8q177HAxd9eTqe2j9nSgCLcBGAsYHQ/s1600/1965_film_that_darn_cat_poster.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Coonskin",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/coonskin_202512/Coonskin.mp4",
    thumb: "https://images-na.ssl-images-amazon.com/images/S/pv-target-images/11d34670d8a5b040412ef7c47bc083af6e9df89acc1a1169a80df0301140d96b._RI_.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "The 9 Lives Of Fritz The Cat",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/the-9-lives-of-fritz-the-cat/The%209%20Lives%20of%20Fritz%20the%20Cat.mp4",
    thumb: "https://i.ebayimg.com/00/s/MTEwOVgxNDA3/z/-0oAAOSwHhNjOkTP/$_57.JPG?set_id=8800005007",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "The Lost World Of Sinbad",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 


    src: "https://archive.org/download/the-lost-world-of-sinbad/The%20Lost%20World%20of%20Sinbad.mp4",
    thumb: "https://m.media-amazon.com/images/I/515TEEAkwkL._AC_.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "The Black Hole 1979 (1979)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/doctor-dolittle-1967/The%20Black%20Hole%201979.mp4",
    thumb: "http://manapop.com/wp-content/uploads/2017/11/The-Black-Hole.png",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Blacula (1972)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 

    src: "https://archive.org/download/blacula-1972_202512/Blacula%20%281972%29.mp4",
    thumb: "https://bmovieenema.com/wp-content/uploads/2016/10/blaculabanner.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Messiah Of Evil (1973)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/messiah.of.-evil.-1973.1080p.-blu-ray.-h-264.-aac-rarbg_202406/Messiah.of.Evil.1973.1080p.BluRay.H264.AAC-RARBG.mp4",
    thumb: "https://metadata-static.plex.tv/8/gracenote/8f6471fd60923de6bc572ce5ce0adb0a.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Frogs (1972)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/frogs.-1972.1080p.-blu-ray.-h-264.-aac-rarbg/Frogs.1972.1080p.BluRay.H264.AAC-RARBG.mp4",
    thumb: "https://www.canvasprintsperth.com.au/wp-content/uploads/2025/04/FROGS-Movie-Poster-Framed-Wall-Art-scaled.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "The Keep (1983)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/the.-keep.-1983.-dvdrip.-xvi-d.-b-4-nd-1-t-69/The.Keep.1983.DVDRip.XviD.B4ND1T69.mp4",
    thumb: "http://static1.squarespace.com/static/54e310f0e4b0f4a6ba3ac899/t/651dd394a77e7a4b93c93190/1696453541055/The Keep UK Quad Poster 650.jpg?format=1500w",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Ride Lonesome (1959)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/ride-lonesome-1959/Ride%20Lonesome%20%281959%29/Ride%20Lonesome%20-%201959.mp4",
    thumb: "https://originalvintagemovieposters.com/wp-content/uploads/2012/06/Ride-Lonesome-LC-6.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Freddy vs Jasson",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/brockie/Freddy%20Vs%20Jason%20(2003)%20%5B1080p%5D/fvj.mp4",
    thumb: "https://mir-s3-cdn-cf.behance.net/project_modules/1400/14fb3049979853.58c3b800e3100.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Gimchi (2006)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/sakuran.2006.1080p.bluray.x264-gimchirarbg/Sakuran.2006.1080p.BluRay.x264-GiMCHi%5Brarbg%5D/gimchi-sakuran2006.1080p.mp4",
    thumb: "https://static.toiimg.com/thumb/msid-67405633,width-1070,height-580,imgsize-91505,resizemode-75,overlay-toi_sw,pt-32,y_pad-40/photo.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "D M C (2021)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/d.-m.-c.-2021.-japanese.-webrip.x-264-vxt/D.M.C.2021.JAPANESE.WEBRip.x264-VXT.mp4",
    thumb: "https://i.etsystatic.com/58127243/r/il/b27f43/6733783080/il_fullxfull.6733783080_jtgc.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Mammal (2016)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/mammal.-2016.1080p.-webrip.x-264-rarbg/Mammal.2016.1080p.WEBRip.x264-RARBG.mp4",
    thumb: "https://flixpatrol.com/title/mammal/ogimage/",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "He Knows My Name (2015) (2015)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/national-treasure-book-of-secrets-2007-720p/He%20Knows%20My%20Name%20(2015).mp4",
    thumb: "https://www.filmvandaag.nl/api/og-image/movie/132627-he-knows-my-name.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Saving Mr Banks(2013)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/national-treasure-book-of-secrets-2007-720p/Saving%20Mr.%20Banks%202013.mp4",
    thumb: "https://gfx.videobuster.de/archive/v/cdvhSLeDikQfjsrBp2Lrf4wcz0lMkawqSUyRqglMkZpbWGZJTJGanBlZyUyRmRiNmE4ZTFh7-q70eA0YvLXN2I0Y7djYi5qcGcmcj1opjAw/saving-mr-banks-wallpaper.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Mad God (2021)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/mad-god-2021-720p/Mad%20God%20%282021%29%20720p.MP4",
    thumb: "https://walkdenentertainment.com/wp-content/uploads/2022/05/MADGOD_KA_HZ-scaled.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Borat (2006)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/Popcornarchive-borat2006/Popcornarchive-borat2006.mp4",
    thumb: "https://res.cloudinary.com/hxn9dbuhd/image/upload/c_fill,g_auto,f_jpg,q_auto,w_1200,h_630/v1777961192/organizations/5/f/a/9/5fa97cad-3e65-446c-a243-4cda833c8d27/01fce18e-3bcb-4339-a2bc-8cdfedf76afe.png",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Borat Subsequent Moviefilm (2020)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/borat.-subsequent.-moviefilm.-2020.1080p.-webrip.x-264-rarbg/Borat.Subsequent.Moviefilm.2020.1080p.WEBRip.x264-RARBG.mp4",
    thumb: "https://venkatarangan.com/wp-content/uploads/2020/11/Borat-2.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "The Basketball Diaries (1995)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/the-basketball-diaries/The.Basketball.Diaries.1995.1080p.BluRay.x264.YIFY.mp4",
    thumb: "https://files.ekmcdn.com/fozzy/images/basketball-diaries-original-uk-quad-poster-leonardo-dicaprio-95-2656-p.jpg?w=1000&h=1000&v=1ac0672f-3744-407c-922f-9658add10951",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "The Hourglass Sanatorium (1973)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/the.-hourglass.-sanatorium.-1973.1080p.-blu-ray.x-264.-aac-5.1-yts.-mx/The.Hourglass.Sanatorium.1973.1080p.BluRay.x264.AAC5.1-%5BYTS.MX%5D.mp4",
    thumb: "https://m.media-amazon.com/images/I/71EzM8GLJFL._AC_SL1500_.jpg",
    subtitle: "https://archive.org/download/the.-hourglass.-sanatorium.-1973.1080p.-blu-ray.x-264.-aac-5.1-yts.-mx/The.Hourglass.Sanatorium.1973.1080p.BluRay.x264.AAC5.1-%5BYTS.MX%5D.srt",
    category: "Action",
  },
  {
    title: "Pineapple Express 2008",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://ia801806.us.archive.org/21/items/pineapple-express_2008/Pineapple%20Express.mp4",
    thumb: "http://2.bp.blogspot.com/__EkGxX8MhOo/SGDCI9EUU-I/AAAAAAAACTQ/RRnT7x760R8/w1200-h630-p-k-no-nu/Pineapple_Express_2008_movie_poster.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Poltergeist Ii The Other Side (1986)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/poltergeist.-ii.-the.-other.-side.-1986.1080p.-blu-ray.x-264.-yify/Poltergeist.II.The.Other.Side.1986.1080p.BluRay.x264.YIFY.mp4",
    thumb: "https://i.pinimg.com/736x/69/ab/e3/69abe3755453e3b56be19714a0e04091.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Vlc Record (2025)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://ia800703.us.archive.org/27/items/vlc-record-2025-08-13-20h52m33s-dvd____D__-/vlc-record-2025-08-13-20h52m33s-dvd____D__-.mp4",
    thumb: "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/5298bac0-b8bf-4c80-af67-725c1272dbb0/djefrva-95ab2a10-3688-4a94-81ce-53095a55d7d5.jpg/v1/fill/w_1192,h_670,q_70,strp/2025_posters__2nd_edition__by_thekingblader995_djefrva-pre.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7ImhlaWdodCI6Ijw9MTA4MCIsInBhdGgiOiJcL2ZcLzUyOThiYWMwLWI4YmYtNGM4MC1hZjY3LTcyNWMxMjcyZGJiMFwvZGplZnJ2YS05NWFiMmExMC0zNjg4LTRhOTQtODFjZS01MzA5NWE1NWQ3ZDUuanBnIiwid2lkdGgiOiI8PTE5MjAifV1dLCJhdWQiOlsidXJuOnNlcnZpY2U6aW1hZ2Uub3BlcmF0aW9ucyJdfQ.r1R9BW19mLrclzB-51of228e7uZaq4kLmVOvAuHCv5o",
    subtitle: "https://archive.org/download/vlc-record-2025-08-13-20h52m33s-dvd____D__-/vlc-record-2025-08-13-20h52m33s-dvd____D__-.disc.srt",
    category: "Action",
  },
  {
    title: "A Witches (2017)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://dn720005.ca.archive.org/0/items/alien-1979._202103/A%20Witches%20Ball%282017%29..mp4",
    thumb: "https://pastposters.com/cdn/shop/files/witches-cinema-quad-movie-poster-_1_TL_e64c8e2e-4f80-4663-95c4-444d36b723d5.jpg?v=1730244413&width=1445",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "George Of The Jungle (1997)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/george-of-the-jungle-1997/George%20Of%20The%20Jungle%201997.mp4",
    thumb: "https://ntvb.tmsimg.com/assets/p19586_v_h10_ah.jpg?w=960&h=540",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "George Of The Jungle (1997)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/george-of-the-jungle-1997_202402/George%20Of%20The%20Jungle%20%201997.mp4",
    thumb: "https://wallpapers.com/images/file/george-of-the-jungle-brendan-fraser-teaser-poster-bd3ygvabqhhtcfgn.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Dinosaur (2001)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/fun-and-fancy-free-1997-vhs/Dinosaur%20(2001%20DVD).mp4",
    thumb: "https://c8.alamy.com/comp/2K8CKNN/film-poster-film-dinosaur-2000-director-eric-leighton-13-may-2000-warning-this-photograph-is-for-editorial-use-only-and-is-the-copyright-of-walt-disney-andor-the-photographer-assigned-by-the-film-or-production-company-and-can-only-be-reproduced-by-publications-in-conjunction-with-the-promotion-of-the-above-film-a-mandatory-credit-to-walt-disney-is-required-the-photographer-should-also-be-credited-when-known-no-commercial-use-can-be-granted-without-written-authority-from-the-film-company-2K8CKNN.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Ice Age (2002)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://dn720401.ca.archive.org/0/items/fun-and-fancy-free-1997-vhs/Ice%20Age%20%282002%20DVD%29%20%28Widescreen%20Version%29.mp4",
    thumb: "https://images.citiesbox.com/poster8/ice-age-2002-ds13-1.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Madagascar Escape 2 Africa (2008)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://dn720401.ca.archive.org/0/items/fun-and-fancy-free-1997-vhs/Madagascar%20Escape%202%20Africa%20%282008%20DVD%29.mp4",
    thumb: "https://image.tmdb.org/t/p/original/oiRbVBUZEgKOcNd09zhnVwnZHoh.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Madagascar 3 Europe's Most Wanted (2018)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://dn720401.ca.archive.org/0/items/fun-and-fancy-free-1997-vhs/Madagascar%203%20Europe%27s%20Most%20Wanted%20%282018%20DVD%29.mp4",
    thumb: "https://images6.alphacoders.com/114/1144476.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Moana (2017)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://dn720401.ca.archive.org/0/items/fun-and-fancy-free-1997-vhs/Moana%20%282017%20DVD%29.mp4",
    thumb: "https://i.etsystatic.com/51254936/r/il/1aadd2/6121791614/il_794xN.6121791614_kwl0.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Ice Age (2002)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://dn720401.ca.archive.org/0/items/fun-and-fancy-free-1997-vhs/Ice%20Age%20%282002%20DVD%29%20%28Widescreen%20Version%29.mp4",
    thumb: "https://images.citiesbox.com/poster8/ice-age-2002-ds13-1.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Mulan (2004)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://dn720401.ca.archive.org/0/items/fun-and-fancy-free-1997-vhs/Mulan%20%282004%20DVD%29.mp4",
    thumb: "https://static.cinemagia.ro/img/db/movie/02/32/05/mulan-ii-407562l.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Shrek 2 (2005)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://dn720401.ca.archive.org/0/items/fun-and-fancy-free-1997-vhs/Shrek%202%20%282005%20DVD%29.mp4",
    thumb: "https://thumbs.worthpoint.com/zoom/images3/1/0620/21/shrek-movie-poster-double-sided_1_29067fcfbe1b6db115a07fba81cd9e8d.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Lightyear (2022)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://dn600207.us.archive.org/0/items/fun-and-fancy-free-1997-vhs/Lightyear%20%282022%20DVD%29.mp4",
    thumb: "https://wallpapercave.com/wp/wp11508524.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Sinbad Beyond The Veil Of Mists (2000)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/sinbad.-beyond.-the.-veil.-of.-mists.-2000.1080p.-webrip.x-264.-aac-yts.-mx/Sinbad.Beyond.The.Veil.Of.Mists.2000.1080p.WEBRip.x264.AAC-%5BYTS.MX%5D.mp4",
    thumb: "https://img.airtel.tv/unsafe/fit-in/1600x0/filters:format(webp)/https://xstreamcp-assets-msp.streamready.in/assets/SHEMAROOME/MOVIE/65534b17fad9a2131662492e/images/LANDSCAPE_169/xl_image_16_9_1676791260.jpg?o=production",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "OrionAndTheDark (2024)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://dn721907.ca.archive.org/0/items/Popcornarchive-orionAndTheDark2024/Popcornarchive-orionAndTheDark2024.mp4",
    thumb: "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/5298bac0-b8bf-4c80-af67-725c1272dbb0/dgpg773-79ffc7eb-9dba-423f-9660-13c58fb83b48.jpg/v1/fill/w_1192,h_670,q_70,strp/2024_movies__and_series__posters__1st_edition__by_thekingblader995_dgpg773-pre.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7ImhlaWdodCI6Ijw9MTA4MCIsInBhdGgiOiJcL2ZcLzUyOThiYWMwLWI4YmYtNGM4MC1hZjY3LTcyNWMxMjcyZGJiMFwvZGdwZzc3My03OWZmYzdlYi05ZGJhLTQyM2YtOTY2MC0xM2M1OGZiODNiNDguanBnIiwid2lkdGgiOiI8PTE5MjAifV1dLCJhdWQiOlsidXJuOnNlcnZpY2U6aW1hZ2Uub3BlcmF0aW9ucyJdfQ.5SwoNteuGWnO_lPcvLCFaJLU-0yfL9mmH6aZdTf0Q-Q",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Hook (1991)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/hook-1991-1080p-blu-ray-yts.-mx/Hook%20%281991%29%20%5B1080p%5D/Hook.1991.1080p.BRrip.x264.YIFY.mp4",
    thumb: "https://images.squarespace-cdn.com/content/v1/5b18735a3917ee20d18a2117/ad488f05-178b-4b85-baec-ee098660ca49/dd8eb9cee9bab2a2f16084c10b574454466589cd13f28e9b885170a86f9b7c87.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Westworld (1973)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/westworld.-1973.720p.-blu-ray.x-264-yts.-ag/Westworld.1973.720p.BluRay.x264-%5BYTS.AG%5D.mp4",
    thumb: "https://atthemovies.uk/cdn/shop/products/30x40_a5770638-65c6-4b19-8ab2-1d8f484df9b9.jpg?v=1676811664&width=1090",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Avatar The Way Of Water",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://dn721608.ca.archive.org/0/items/Popcornarchive-avatarTheWayOfWaternone3d/Popcornarchive-avatarTheWayOfWaternone3d.mp4",
    thumb: "https://i.etsystatic.com/23281959/r/il/2fcf1f/7491896030/il_794xN.7491896030_l24j.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Dragonheart Vengeance (2020)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/dragonheart.-vengeance.-2020.1080p.-blu-ray.x-264.-aac-5.1-yts.-mx/Dragonheart.Vengeance.2020.1080p.BluRay.x264.AAC5.1-%5BYTS.MX%5D.mp4",
    thumb: "https://www.filmvandaag.nl/api/og-image/movie/111713-dragonheart-vengeance.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Disclosure Day (2026)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://ia803207.us.archive.org/13/items/disclosure.-day.-2026.1080p.-webrip.x-264.-aac-5.1-yts.-gg-yts.-bz/Disclosure.Day.2026.1080p.WEBRip.x264.AAC5.1-%5BYTS.GG%20-%20YTS.BZ%5D.mp4",
    thumb: "https://www.4to40.com/wp-content/uploads/2026/03/Disclosure-Day.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Mission Impossible Ii (2000)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://ia801406.us.archive.org/view_archive.php?archive=/20/items/mission-impossible-ii-2000-1080p-bluray-x-264-yts-ag/Mission.Impossible.II.2000.1080p.BluRay.x264-%5BYTS.AG%5D.zip&file=Mission.Impossible.II.2000.1080p.BluRay.x264-%5BYTS.AG%5D.mp4",
    thumb: "https://i.etsystatic.com/47325174/r/il/550f96/5507158321/il_1080xN.5507158321_j3ea.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Diary Of A Wimpy Kid The Long Haul (2017)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/diary.-of.-a.-wimpy.-kid.-the.-long.-haul.-2017.1080p.-blu-ray.x-264-yts.-am/Diary.Of.A.Wimpy.Kid.The.Long.Haul.2017.1080p.BluRay.x264-%5BYTS.AM%5D.mp4",
    thumb: "https://image.tmdb.org/t/p/original/76jls70cB11uqzZBXvNCkew3l2c.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Little Mermaid",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/little-mermaid-1975-dvdiso/LITTLE_MERMAID.mp4",
    thumb: "https://i.etsystatic.com/43981608/r/il/546388/5079232213/il_fullxfull.5079232213_sb9z.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Xxfox 1770560234",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/xxfox_1770560234/xxfox_1770560234.mp4",
    thumb: "https://www.bluehorizonprints.com.au/wp-content/uploads/2022/12/xxx-canvas-print-1.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Kull El CONQUISTADOR",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/kull-el-conquistador/KULL%20EL%20CONQUISTADOR.zip/KULL%20EL%20CONQUISTADOR%28mkv%29.mkv",
    thumb: "https://is1-ssl.mzstatic.com/image/thumb/slOf2YRjBNN6ATerBUByng/1200x675.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "The Fifth Element(1997)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/the.-fifth.-element.-remastered.-1997.1080p.-br-rip/The.Fifth.Element.Remastered.1997.1080p.BrRip.x264.YIFY.mp4",
    thumb: "https://thumbs.worthpoint.com/zoom/images1/1/0321/02/fifth-element-movie-poster-1997_1_01e237c37e4947bf1e928767025e6f1c.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Triangle (2009)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/Triangle.2009.720p.BluRay.x264.YIFY/Triangle.2009.720p.BluRay.x264.YIFY.mp4",
    thumb: "https://m.media-amazon.com/images/M/MV5BMTAzMDcyNjI1NzNeQTJeQWpwZ15BbWU4MDc2ODI3MDMx._V1_.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Speed (1994)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    //src: "https://ia903103.us.archive.org/1/items/speed.-1994.720p.-br-rip.x-264.-bokutox.-yify/Speed.1994.720p.BrRip.x264.BOKUTOX.YIFY.mp4",
    src:"https://archive.org/details/chain.-reaction.-blu-ray.-1080p.x-264.5.1.-judas/Speed+(1994)+1080p-H264-AC+3+(DolbyDigital-5.1)+%26+nickarad.mp4",
    thumb: "https://www.vintagemovieposters.co.uk/wp-content/uploads/2015/01/IMG_7578-scaled.jpeg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
 {
    title: "Chain Reaction (1996)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src:"https://archive.org/details/chain.-reaction.-blu-ray.-1080p.x-264.5.1.-judas/Chain.Reaction.BluRay.1080p.x264.5.1.Judas.mp4",
    thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTy184p_xl3pQpbuQuKtBK1Xep1pmdj5KJrH39xFZTvDm8kdy4Qm5e4b8U&s=10",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Coherence (2013)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/Coherence.2013.1080p.BluRay.x264.YIFY/Coherence.2013.1080p.BluRay.x264.YIFY.mp4",
    thumb: "https://images.squarespace-cdn.com/content/v1/65c5568ee7c0a0155d92045e/c458e58c-60ff-41f2-9f76-654a435ada59/Coherence-DVD-Design-Juan-Luis-Garcia-Movie-Poster-Key-Art-1500px-04.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "The God Send 1980 (1980)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://dn721906.ca.archive.org/0/items/Popcornarchive-theGodsend1980/Popcornarchive-theGodsend1980.mp4",
    thumb: "https://archive.org/download/Popcornarchive-myMovie_iazh8/Popcornarchive-myMovie_iazh8_itemimage.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "London Is Falling",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://dn600206.us.archive.org/0/items/brockie/london.mp4",
    thumb: "https://cdn.posteritati.com/posters/000/000/032/708/london-md-web.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Stealth (2005)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/Popcornarchive-stealth2005/Popcornarchive-stealth2005.mp4",
    thumb: "https://www.metacritic.com/a/img/resize/dafd3e6e66a8d9d5b2544581458dc509e71d4387/catalog/provider/6/12/6-1-930053-52.jpg?auto=webp&fit=contain&height=480&quality=70",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Ghostbusters (1984)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"     
    src: "https://ia903107.us.archive.org/13/items/ghostbusters.-1984.-unrated.-mega.-720p.-blu-ray.x-264.-dual-lat.-yify/Ghostbusters.1984.UNRATED.MEGA.720p.BluRay.x264.Dual-lat.YIFY.mp4",
    thumb: "https://filmartgallery.com/cdn/shop/products/Ghostbusters-Vintage-Movie-Poster-Original.jpg?v=1738904442",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Ghostbusters (1984)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"     
src: "https://ia601901.us.archive.org/29/items/ghostbusters-1984_202510/Ghostbusters%20-%20%5B1984%5D.mp4",
    thumb: "https://www.vintagemovieposters.co.uk/wp-content/uploads/2024/12/IMG_7355-scaled.jpeg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Scars Of Dracula",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"     
    src: "https://archive.org/download/scars-of-dracula_202107/Scars%20of%20Dracula.mp4",
    thumb: "https://www.mauvais-genres.com/42399-large_default/scars-of-dracula-movie-poster-47x63-in-1970-roy-ward-baker-christopher-lee.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Santa Claws (1996)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/santa-claws-1996/Santa%20Claws%201996.mp4",
    thumb: "https://images.plex.tv/photo?size=large-1280&url=https://metadata-static.plex.tv/9/gracenote/97c51cef905515588ed997b3077721b9.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Wyrmwood Road Of The Dead (2014)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/wyrmwood.-road.of.the.-dead.-2014.720p.-blu-ray.x-264.-yify/Wyrmwood.Road.of.the.Dead.2014.720p.BluRay.x264.YIFY.mp4",
    thumb: "https://1.bp.blogspot.com/-z_O62LEsNWA/VaTRMC-WRDI/AAAAAAAAASA/rPYHjVFunGo/s1600/7635812.3.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "How The Grinch Stole Christmas (2000)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/how.the.-grinch.-stole.-christmas.-2000.1080p.-br-rip.x-264.-bokutox.-yify/How.the.Grinch.Stole.Christmas.2000.1080p.BrRip.x264.BOKUTOX.YIFY.mp4",
    thumb: "https://livepkassets.pechakucha.com/slides/5e3f343a-5547-40f1-8edf-316312c51fc7/padblack_noborder_1200x630/slide_1_1638750813300.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Ernest Saves Christmas(1988)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/Popcornarchive-ernestSavesChristmas1988/Popcornarchive-ernestSavesChristmas1988.mp4",
    thumb: "https://archive.org/download/Popcornarchive-myMovie_w8wh7/Popcornarchive-myMovie_w8wh7.thumbs/Popcornarchive-myMovie_w8wh7_000118.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Ms (1981)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/Popcornarchive-ms.451981/Popcornarchive-ms.451981.mp4",
    thumb: "https://galerezo.com/cdn/shop/files/Action_4_Black_83385ad6-6288-4388-bb8f-57d1c4bd9a5a.jpg?v=1718364992&width=1080",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "the Adventures Of ElmoIn Grouchland 1998",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/Popcornarchive-theAdventuresOfElmoInGrouchland_z398y/Popcornarchive-theAdventuresOfElmoInGrouchland_z398y.mp4",
    thumb: "https://media.themoviedb.org/t/p/w1280/bOnPUkSw6RnVEztZhY0iYSGadg5.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Return Of The Ghostbusters",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/rotgbdivx/Return%20of%20the%20Ghostbusters.mp4",
    thumb: "https://images.fanart.tv/bigpreview/return-of-the-ghostbusters-6927ed5c6ac64.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Terror Train (1980)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/terror-train-1980-1080p-blu-ray-5.1-yts.-mx/Terror%20Train%20%281980%29%20%5B1080p%5D%20%5BBluRay%5D%20%5B5.1%5D%20%5BYTS.MX%5D/Terror.Train.1980.1080p.BluRay.x264.AAC5.1-%5BYTS.MX%5D.mp4",
    thumb: "https://img.moviepostershop.com/terror-train-movie-poster-1980-1010682197.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "GulliversTravels",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/GulliversTravels720p_652/GulliversTravels.mp4",
    thumb: "https://images.citiesbox.com/poster6/gullivers-travels-1939-ds05-2.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Noah (2014)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/noah.-2014.720p.-blu-ray.x-264.-yify/Noah.2014.720p.BluRay.x264.YIFY.mp4",
    thumb: "https://wp.thenewdaily.com.au/wp-content/uploads/2024/03/1710735167-top10-films-united-states-5-mar-4-mar-10-2024.jpeg?resize=1000,561?w=1000quality=90",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Ran (1985)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/ran-1985-720p-blu-ray-yts/Ran.1985.720p.BluRay.x264.AAC-%5BYTS.MX%5D.mp4",
    thumb: "http://www.impawards.com/1985/posters/ran_ver2.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Unforgiven (1992)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/unforgiven.-1992.1080p.-br-rip.x-264.-yify_202305/Unforgiven.1992.1080p.BrRip.x264.YIFY.mp4",
    thumb: "https://www.vintagemovieposters.co.uk/wp-content/uploads/2015/07/unforgivenquadlarge1.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Pi (1998)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://ia600902.us.archive.org/13/items/life-changing-movies-rated-r-18-x-rated/Pi%20%281998%29%20BluRay%5Dmp4.mp4",
    thumb: "https://spoilertown.com/wp-content/uploads/2024/09/pi-1998.webp",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Pink Floyd, The Wall (1982)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://ia800902.us.archive.org/13/items/life-changing-movies-rated-r-18-x-rated/Pink%20Floyd%2C%20The%20Wall%20%281982%29%20Bonus%20Original%20Clip%2C%20Hey%20You%20%28%20Remastered%29.mp4",
    thumb: "https://www.mauvais-genres.com/19834-thickbox_default/pink-floyd-the-wall-movie-poster-22x28-in-half-sheet-1982-alan-parker-bob-geldof.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Magnolia (1999)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://ia600902.us.archive.org/13/items/life-changing-movies-rated-r-18-x-rated/Magnolia%20%281999%29%20BluRay.mp4",
    thumb: "https://cdn.posteritati.com/posters/000/000/070/514/magnolia-md-web.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Requiem For A Dream (2000)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://ia600902.us.archive.org/13/items/life-changing-movies-rated-r-18-x-rated/Requiem%20for%20a%20Dream%20%282000%29%20English%2C%20English%20subtitles.mp4",
    thumb: "https://cdn.posteritati.com/posters/000/000/049/643/requiem-for-a-dream-md-web.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Taxidriver (1976)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://ia600902.us.archive.org/13/items/life-changing-movies-rated-r-18-x-rated/Taxidriver%2C%20by%20Martin%20Scorcese%20%281976%29%20BluRay.mp4",
    thumb: "https://i.pinimg.com/736x/db/e3/dd/dbe3dda9ed0af11a05b331073487f2f1.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "The Fountain (2006)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://ia600902.us.archive.org/13/items/life-changing-movies-rated-r-18-x-rated/The%20Fountain%20%282006%29.mp4",
    thumb: "https://i.etsystatic.com/41119370/r/il/0de454/5742140181/il_600x600.5742140181_oyt1.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "The House That Jack Built, By Lars Von Trier (2018)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://ia600902.us.archive.org/13/items/life-changing-movies-rated-r-18-x-rated/The%20House%20That%20Jack%20Built%2C%20by%20Lars%20von%20Trier%20%282018%29.mp4",
    thumb: "https://hips.hearstapps.com/hmg-prod/images/the-house-that-jack-built-posters-1538039152.jpg?crop=1xw:1xh;center,top&resize=2048:*",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "The Holy Mountain (1973)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://ia600902.us.archive.org/13/items/life-changing-movies-rated-r-18-x-rated/The%20Holy%20Mountain%20%281973%29.mp4",
    thumb: "https://i.etsystatic.com/64293152/r/il/4444fe/7941468579/il_1080xN.7941468579_31ck.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "The Killing Of A Sacred Deer (2017)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://ia800902.us.archive.org/13/items/life-changing-movies-rated-r-18-x-rated/The%20Killing%20of%20a%20Sacred%20Deer%20%282017%29.mp4",
    thumb: "https://static.cinemagia.ro/img/db/movie/12/48/129/the-killing-of-a-sacred-deer-373841l.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "The Neon Demon (2016)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://ia800902.us.archive.org/13/items/life-changing-movies-rated-r-18-x-rated/The%20Neon%20Demon%20%282016%29.mp4",
    thumb: "http://www.electric-shadows.com/wp-content/uploads/2016/06/The-Neon-Demon-poster-1.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Valhalla Rising (2009)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://ia600902.us.archive.org/13/items/life-changing-movies-rated-r-18-x-rated/Valhalla%20Rising%20%282009%29.mp4",
    thumb: "https://i.pinimg.com/736x/d6/d2/d1/d6d2d1aaa83ba0afe9345ce732a23fed.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Wake In Fright (Outback) (1971)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://ia800902.us.archive.org/13/items/life-changing-movies-rated-r-18-x-rated/Wake%20in%20Fright%20%28Outback%29%20%281971%29.mp4",
    thumb: "https://i.etsystatic.com/19463182/r/il/8e5179/7603006236/il_1080xN.7603006236_grpf.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Mysterious Skin (2004)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://ia800902.us.archive.org/13/items/life-changing-movies-rated-r-18-x-rated/Mysterious%20Skin%20%282004%29.mp4",
    thumb: "https://i.pinimg.com/originals/4f/91/af/4f91af0eee9bca24fb1e8a41bbf77924.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Eternal Sunshine Of The Spotless Mind (2004)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://ia800902.us.archive.org/13/items/life-changing-movies-rated-r-18-x-rated/Eternal%20Sunshine%20Of%20The%20Spotless%20Mind%20%282004%29.mp4",
    thumb: "https://c8.alamy.com/comp/2K5EF2B/jim-carrey-eternal-sunshine-of-the-spotless-mind-2004-2K5EF2B.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Eternal Sunshine Of The Spotless Mind (2004)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://ia800902.us.archive.org/13/items/life-changing-movies-rated-r-18-x-rated/Eternal%20Sunshine%20Of%20The%20Spotless%20Mind%20%282004%29.mp4",
    thumb: "https://www.mauvais-genres.com/52170-thickbox_default/eternal-sunshine-of-the-spotless-mind-french-movie-poster-23x63-in-2004-jim-carrey-michel-gondry.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Drive (2011)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://ia600902.us.archive.org/13/items/life-changing-movies-rated-r-18-x-rated/Drive%20%282011%29%20DVDRip%20Workprint%20-%20Russian.mp4",
    thumb: "https://i.etsystatic.com/60938320/r/il/8f07e9/7125344594/il_1080xN.7125344594_qg1e.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "A Serbian Film (2010)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://ia600902.us.archive.org/13/items/life-changing-movies-rated-r-18-x-rated/A%20Serbian%20Film%20%282010%29%20Uncut%20-%20BluRay.mp4",
    thumb: "http://karundhel.com/wp-content/uploads/2011/05/A-Serbian-Film.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Antichrist (2009)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://ia600902.us.archive.org/13/items/life-changing-movies-rated-r-18-x-rated/Antichrist%20%282009%29%20foreign%20subtitles.mp4",
    thumb: "http://www.impawards.com/2009/posters/antichrist_ver4_xlg.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Dogville, By Lars Von Trier (2003)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://ia600902.us.archive.org/13/items/life-changing-movies-rated-r-18-x-rated/Dogville%2C%20by%20Lars%20von%20Trier%20%282003%29%20English.mp4",
    thumb: "https://www.mauvais-genres.com/24447-thickbox_default/dogville-original-movie-poster-15x21-in-2003-lars-von-trier-nicole-kidman.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Baraka (1992)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://ia600902.us.archive.org/13/items/life-changing-movies-rated-r-18-x-rated/Baraka%20%281992%29.mp4",
    thumb: "https://pastposters.com/cdn/shop/files/baraka-cinema-quad-movie-poster-_4.jpg?v=1730255566",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Samsara (2011)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://ia600902.us.archive.org/13/items/life-changing-movies-rated-r-18-x-rated/Samsara%20%282011%29.mp4",
    thumb: "https://www.covercentury.com/covers/dvd/s/Samsara-2011-R4-cover.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Terra (2015)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://ia800902.us.archive.org/13/items/life-changing-movies-rated-r-18-x-rated/Terra%20%282015%29.mp4",
    thumb: "https://www.filmvandaag.nl/api/og-image/movie/100318-terra.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Prometheus",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/prometheus_202011/Prometheus.mp4",
    thumb: "http://www.impawards.com/2012/posters/prometheus_ver7.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Popcornarchive (1988)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/Popcornarchive-ernestSavesChristmas1988/Popcornarchive-ernestSavesChristmas1988.mp4",
    thumb: "https://archive.org/download/Popcornarchive-myMovie_w8wh7/Popcornarchive-myMovie_w8wh7.thumbs/Popcornarchive-myMovie_w8wh7_000118.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Dr Cyclops",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/dr.-cyclops/Dr.%20Cyclops.mp4",
    thumb: "https://i.etsystatic.com/9566552/r/il/21c3e7/1578187381/il_1080xN.1578187381_ie2e.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Django (1966)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/django.-1966_202512/Django%20%281966%29/mp4/Django.1966.mp4",
    thumb: "https://keithandthemovies.com/wp-content/uploads/2021/08/djangoposter.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "The 36th Chamber Of Shaolin (1978)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/the-36th-chamber-of-shaolin-1978/The%2036th%20Chamber%20Of%20Shaolin%20%281978%29.mp4",
    thumb: "https://images.citiesbox.com/poster9/the-36th-chamber-of-shaolin-1978-ds17-4.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "The Professionals (1966)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/the-professionals-1966/The%20Professionals%20%281966%29.mp4",
    thumb: "https://www.mauvais-genres.com/16383-thickbox_default/the-professionals-movie-poster-23x32-in-french-1966-r1970-richard-brooks-burt-lancaster.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Bakrid (2019) Tamil",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/90-ml-2019-telugu-true-web-dl-1080p-z-flix-co_202203/07%20-%20South%20Indian%20-%202019/Bakrid%20(2019)%20Tamil%20720p_zFlix%20CO.mkv",
    thumb: "https://static.toiimg.com/thumb/msid-67901745,width-1070,height-580,imgsize-183820,resizemode-75,overlay-toi_sw,pt-32,y_pad-500/photo.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Leo (2023)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/leo.-2023.720p.-webrip.x-264.-aac-yts.-mx/Leo.2023.720p.WEBRip.x264.AAC-%5BYTS.MX%5D.mp4",
    thumb: "http://www.impawards.com/2023/posters/leo_ver2_xlg.jpg",
    subtitle: "https://archive.org/download/vlc-record-2025-08-13-20h52m33s-dvd____D__-/vlc-record-2025-08-13-20h52m33s-dvd____D__-.disc.srt",
    category: "Action",
  },
  {
    title: "Beast (2022)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/beast.-2022.720p.-blu-ray.x-264.-aac-yts.-mx/Beast.2022.720p.BluRay.x264.AAC-%5BYTS.MX%5D.mp4",
    thumb: "https://thebritishblacklist.co.uk/wp-content/uploads/2022/09/beast_2022_universal-1200x628-cropped.png",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "The Lone Ranger 2013 (2013)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/doctor-dolittle-1967/The%20Lone%20Ranger%202013.mp4",
    thumb: "https://boonsartshop.com/wp-content/uploads/imported/6/ORIGINAL-MOVIE-POSTER-THE-LONE-RANGER-2013-DUTCH-UNFOLDED-TEASER-ONESHEET-DISNEY-185003540846.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Mr Nobody (2009)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://dn721608.ca.archive.org/0/items/mr.-nobody.-2009.-extended.-1080p.-blu-ray.-h-264.-aac-rarbg/Mr.Nobody.2009.Extended.1080p.BluRay.H264.AAC-RARBG.mp4",
    thumb: "https://shop.umbrellaent.com.au/cdn/shop/products/4600_MrNobody_Packshot_BD_SLICK_800x.png?v=1646694982",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Ran (1985)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/ran-1985-720p-blu-ray-yts/Ran.1985.720p.BluRay.x264.AAC-%5BYTS.MX%5D.mp4",
    thumb: "https://image.tmdb.org/t/p/original/7wdVJChPhA5CCBVDOffH7LZsGib.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "The Princess Bride (1987)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/the.-princess.-bride.-1987.-remastered.-1080p.-blu-ray.-h-264.-aac-rarbg_202610/The.Princess.Bride.1987.REMASTERED.1080p.BluRay.H264.AAC-RARBG.mp4",
    thumb: "https://3.bp.blogspot.com/-N09XKfUZ7wo/UESugEq7ShI/AAAAAAAAM4U/FC4t2zGgxak/s1600/The Princess Bride (1987) 4.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Fiddler on the Roof 1971 (1971)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/national-treasure-book-of-secrets-2007-720p/Fiddler%20on%20the%20Roof%201971.mp4",
    thumb: "https://www.originalfilmart.com/cdn/shop/products/fiddler_on_the_roof_1971_twenty_four_sheet_original_film_art_2000x.jpg?v=1591654323",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Kingdom Of Heaven (2005)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/kingdom.-of.-heaven.-2005.-directors.-cut.-roadshow.-version.-1080p.-blu-ray.-h-264.-aac-rarbg_202611/Kingdom.Of.Heaven.2005.Directors.Cut.Roadshow.Version.1080p.BluRay.H264.AAC-RARBG.mp4",
    thumb: "https://images.citiesbox.com/poster8/kingdom-of-heaven-2005-ds07-0.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "The Black Hole 1979 (1979)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/doctor-dolittle-1967/The%20Black%20Hole%201979.mp4",
    thumb: "http://manapop.com/wp-content/uploads/2017/11/The-Black-Hole.png",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "What A Way To Go (1964)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/what.a.-way.to.-go.-1964.1080p.-blu-ray.-h-264.-aac-rarbg/What.a.Way.to.Go.1964.1080p.BluRay.H264.AAC-RARBG.mp4",
    thumb: "https://filmartgallery.com/cdn/shop/products/What-a-Way-to-Go-Vintage-Movie-Poster-Original_672f0c31.jpg?v=1771932567&width=1000",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "The War Within 2014 (2014)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/national-treasure-book-of-secrets-2007-720p/The%20War%20Within%202014.mp4",
    thumb: "https://vhx.imgix.net/upfaithfamily/assets/175024c3-1bc2-44ef-9142-c6ab9b8392ee-398cb761.jpg?auto=format,compress&fit=crop&h=720&w=1280",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "The Throne Of Fire English",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://dn710606.ca.archive.org/0/items/IlTronoDiFuoco/The%20Throne%20of%20Fire_-_English_Fandub.mp4",
    thumb: "https://s3.amazonaws.com/s3.timetoast.com/public/uploads/photos/3151338/untitled.png",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "The Big Lebowski (1998)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/the.-big.-lebowski.-1998.-remastered.-1080p.-blu-ray.-h-264.-aac-rarbg_202610/The.Big.Lebowski.1998.REMASTERED.1080p.BluRay.H264.AAC-RARBG.mp4",
    thumb: "https://i.etsystatic.com/47325174/r/il/b564ac/5522320824/il_1080xN.5522320824_sb0f.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Virus (1999)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/virus.-1999.1080p.-blu-ray.-h-264.-aac-rarbg/Virus.1999.1080p.BluRay.H264.AAC-RARBG.mp4",
    thumb: "https://image.tmdb.org/t/p/original/olwoaW7oihWDZufAv9ZUFi5BYOf.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Demon Hunter (2012)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/demon-hunter-2012-bdrip-xvid/Demon%20Hunter%202012%20bdrip-xvid.mp4",
    thumb: "https://i.ytimg.com/vi/vArek0d7HtQ/maxresdefault.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Glorious 39 (2009)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/glorious-39-2009-dvdrip-xvid/Glorious%2039%202009%20dvdrip-xvid.mp4",
    thumb: "https://image.tmdb.org/t/p/original/j8HNMv1BcyFTPgSHtg0OiWniPGb.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Last Kung Fu Monk (2010)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/last.-kung.-fu.-monk.-2010.720p.-blu-ray.x-264.-yify/Last.Kung.Fu.Monk.2010.720p.BluRay.x264.YIFY.mp4",
    thumb: "https://images.plex.tv/photo?size=large-1280&url=https://metadata-static.plex.tv/5/gracenote/5523758f304511f196eafd2e7d9906e5.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "The Hand of Death",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/the-hand-of-death-directed-by-john-woo-dubbed/2.%20Hand%20of%20Death%20%5BDirected%20by%20John%20Woo%5D%20(dubbed).mp4",
    thumb: "https://3.bp.blogspot.com/-Avhy9XqfuAo/XI0sQ1g9ISI/AAAAAAAAKss/Pb3Yw3Np1O8dr2WH9ni_pZy4LUKCIHKlQCLcBGAs/s1600/Hand_Of_Death_La_Mano_De_La_Muerte-Caratula.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Twin Dragons ",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/twin-dragons-film-vf-full-hd-1080p/Twin%20Dragons%20Film%20VF%20Full%20HD%201080p.mp4",
    thumb: "https://images.fanart.tv/fanart/twin-dragons-589cbde225b02.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Enter the Game of Death (1978)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/enter-the-game-of-death-1978-dvdrip-vhsrip/1.%20Enter%20the%20Game%20of%20Death%E2%80%AF(1978)%20DVDrip.mp4",
    thumb: "https://cdn.posteritati.com/posters/000/000/001/958/the-game-of-death-sm-web.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "2  The New Dragon Gate Inn",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/green-snake-flying-dagger-new-dragon-gate-inn/2.%20The%20New%20Dragon%20Gate%20Inn%20%E6%96%B0%E9%BE%8D%E9%96%80%E5%AE%A2%E6%A3%A7.mp4",
    thumb: "https://i.ytimg.com/vi/eCy1YvYGsi0/maxresdefault.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Green Snake",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/green-snake-flying-dagger-new-dragon-gate-inn/1.%20Green%20Snake%20%E9%9D%92%E8%9B%87.mp4",
    thumb: "https://www.scribblinggeek.com/wp-content/uploads/2021/12/green-snake-netflix-movie-review.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "The 8 Diagram Pole Fighter [Subtitled]",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/the-8-diagram-pole-fighter-subtitled-dubbed/1.%20The%208%20Diagram%20Pole%20Fighter%20%5BSubtitled%5D.mp4",
    thumb: "https://images.plex.tv/photo?size=large-1280&url=https://metadata-static.plex.tv/0/gracenote/0ac7d1836df33d15460fe419ccac67c0.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Hard Boiled(1992)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/hard-boiled-and-the-killer-directors-cut-dvdrip-/1.%20Hard%20Boiled%20%E8%BE%A3%E6%89%8B%E7%A5%9E%E6%8E%A2%20%5BDVDrip%201992%5D.mp4",
    thumb: "https://gfx.videobuster.de/archive/v/cHCWt9k2JWwjZdB9fjcFDNAcz0lMkawtCUyRjA3JTJGaW1hmSUyRmpwZWclMkbSZPDeZTlisWRkZmMwMWZiszVh8NEwZtMuanBnJnI9aKYwMA/1992-wallpaper.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Crouching Tiger, Hidden Dragon (2000)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://ia800607.us.archive.org/16/items/cthd-chn/Crouching%20Tiger%2C%20Hidden%20Dragon%20%282000%29%20USA%20Sony%20Pictures%20Bluray.mp4",
    thumb: "https://image.tmdb.org/t/p/w780/uJI7jiMi0Ewbh912qKjeUZfF6si.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Crouching Tiger, Hidden Dragon (2000)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/cthd-chn/Crouching%20Tiger%2C%20Hidden%20Dragon%20%282000%29%20USA%20Sony%20Pictures%20Bluray.mp4",
    thumb: "https://image.tmdb.org/t/p/w780/uJI7jiMi0Ewbh912qKjeUZfF6si.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "City On Fire (DVDrip)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/city-on-fire-laserdiscrip-dvdrip/2.%20City%20On%20Fire%20(DVDrip).mp4",
    thumb: "https://www.critique-film.fr/wp-content/uploads/2026/04/City-on-Fire-BRD4K-Ouvert.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Bullet In The Head ",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/bullet-in-the-head-uk-dvd/Bullet%20in%20the%20Head%20Disc%201.mp4",
    thumb: "https://www.ofdb.de/images/fassung_galerie/499/499936-000.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "A Better Tomorrow",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/a-better-tomorrow-a-better-tomorrow-ii-english-dubbed/1.%20A%20Better%20Tomorrow%20(Full%20Feature%20English%20Dubbed).mp4",
    thumb: "https://cultsploitation.com/wp-content/uploads/2026/05/A-Better-Tomorrow-4K-Blu-ray-menu.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "A Better Tomorrow 2",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/a-better-tomorrow-a-better-tomorrow-ii-english-dubbed/2.%20A%20Better%20Tomorrow%202%20(Full%20Feature%20English%20Dubbed).mp4",
    thumb: "https://cultsploitation.com/wp-content/uploads/2026/05/A-Better-Tomorrow-II-4K-extras-menu-1.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "A Better Tomorrow III",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/a-better-tomorrow-iii-love-death-in-saigon/1.%20A%20Better%20Tomorrow%20III%2C%20Love%20%26%20Death%20in%20Saigon_.mp4",
    thumb: "https://asian-film.com/wp-content/themes/Video/thumb.php?src=https://asian-film.com/wp-content/uploads/2021/12/ying-hung-boon-sik-iii-zik-yeung-ji-gor_tete.jpg&w=630&zc=1&q=80&bid=1",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "The Killer (1989)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://archive.org/download/the-killer-1989-theatrical-and-extended-cut/2.%20The%20Killer%20%E5%96%8B%E8%A1%80%E9%9B%99%E9%9B%84%20(Extended%20cut%201989).mp4",
    thumb: "https://storagegohistorics.blob.core.windows.net/stock/17721-1.jpg?v=63884114583520",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Swordsmen (2011)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze" 
    src: "https://dn800300.us.archive.org/0/items/swordsmen.-2011.-subbed.-1080p.-blu-ray.-h-264.-aac-rarbg_202407/Swordsmen.2011.SUBBED.1080p.BluRay.H264.AAC-RARBG/Swordsmen.2011.SUBBED.1080p.BluRay.H264.AAC-RARBG.mp4",
    thumb: "https://www.filmvandaag.nl/api/og-image/movie/73472-swordsmen.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "El Condor (1970)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/el-condor-1970-720p/El%20Condor%201970%20720p.mp4",
    thumb: "https://assets.catawiki.com/image/cw_ldp_l/plain/assets/catawiki/assets/2025/2/6/1/8/0/180cc3a0-45f0-4ab2-8f8a-069d7b235f99.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Se7en",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/se7en.1995.remastered.720p.bluray.x264.yify_202404/se7en.1995.remastered.720p.bluray.x264.YIFY.mp4",
    thumb: "https://i.etsystatic.com/38735138/r/il/1a27f5/4378232880/il_fullxfull.4378232880_38rx.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "The Magnificent Seven (1960)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/the.-magnificent.-seven.-1960.720p.-blu-ray.x-264.-yify/The.Magnificent.Seven.1960.720p.BluRay.x264.YIFY.mp4",
    thumb: "https://m.media-amazon.com/images/I/817IIlQYE1L.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "The Da Vinci Code (2006)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/the.-da.-vinci.-code.-2006.1080p.-blu-ray.-h-264.-aac-rarbg_202605/The.Da.Vinci.Code.2006.1080p.BluRay.H264.AAC-RARBG.mp4",
    thumb: "https://i.ebayimg.com/images/g/UCgAAOSwuzNkhxb2/s-l1200.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Django Unchained",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/django-unchained_202604/DJANGO_UNCHAINED.mp4",
    thumb: "https://images.citiesbox.com/poster1/django-unchained-movie-poster-django-unchained-classic-vintage-movie-poster-leonardo-dicaprio-classic-movie-canvas-cloth-poster-1-1.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Little Big Man (1970)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/little-big-man-1970_202511/Little%20Big%20Man%20%281970%29/Little%20Big%20Man%20-%201970.mp4",
    thumb: "https://cdn.shopify.com/s/files/1/0238/0813/products/Little-Big-Man-1970-original-vintage-UK-quad-film-movie-poster_large.jpg?v=1571438557",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "A Fistful Of Dollars (1964)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/a.-fistful.of.-dollars.-1964.-remastered.-1080p.-blu-ray.-h-264.-aac-rarbg_202606/A.Fistful.of.Dollars.1964.REMASTERED.1080p.BluRay.H264.AAC-RARBG.mp4",
    thumb: "https://m.media-amazon.com/images/I/61SJfYgrhiL.jpg_BO30,255,255,255_UF900,850_SR1910,1000,0,C_QL100_.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "A Man Called Horse (1970)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/a-man-called-horse-1970/A%20Man%20Called%20Horse%20%281970%29/A%20Man%20Called%20Horse%20-%201970.mp4",
    thumb: "https://classicmovierev.com/wp-content/uploads/2018/03/A-Man-Called-Horse-1970-Poster-SM.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "The 300 Spartans (1962)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/the-300-spartans-1962/The%20300%20Spartans%20%281962%29/mp4/The%20300%20Spartans%20-%201962.mp4",
    thumb: "https://wallpaperaccess.com/full/1435384.jpg",
    subtitle: "https://archive.org/download/a-long-ride-from-hell-1968-english.-dv-drip.-720p.x-264.-aac..-esubs.-by-juleyano/The%20Slave%20%281962%29%20English.NTSC.DvDRip.720p.%20x264.AAC..ESubs.Chapters.BY.juleyano.srt",
    category: "unknown",
  },
  {
    title: "The Vikings (1958)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/the-vikings-1958_202510/The%20Vikings%20-%201958/The%20Vikings%20-%201958.mp4",
    thumb: "https://i.ytimg.com/vi/D0u-_lBS6F4/maxresdefault.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Vlc Record (2025)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/vlc-record-2025-08-13-18h21m45s-dvd____D__-/vlc-record-2025-08-13-15h45m55s-dvd____D__-.mp4",
    thumb: "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/5298bac0-b8bf-4c80-af67-725c1272dbb0/djpeeyw-5647f021-311f-4b31-824c-2280577aa194.jpg/v1/fill/w_1192,h_670,q_70,strp/2025_movie__and_tv__posters_3rd_edition_by_thekingblader995_djpeeyw-pre.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7ImhlaWdodCI6Ijw9MTA4MCIsInBhdGgiOiJcL2ZcLzUyOThiYWMwLWI4YmYtNGM4MC1hZjY3LTcyNWMxMjcyZGJiMFwvZGpwZWV5dy01NjQ3ZjAyMS0zMTFmLTRiMzEtODI0Yy0yMjgwNTc3YWExOTQuanBnIiwid2lkdGgiOiI8PTE5MjAifV1dLCJhdWQiOlsidXJuOnNlcnZpY2U6aW1hZ2Uub3BlcmF0aW9ucyJdfQ.M61E_yCvfE1S36g52sJVtPWkyNxz3ndn6TSwvlGukEE",
    subtitle: "https://archive.org/download/vlc-record-2025-08-13-18h21m45s-dvd____D__-/vlc-record-2025-08-13-18h21m45s-dvd____D__-.disc.srt",
    category: "unknown",
  },
  {
    title: "Enter The Dragon (1973)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/enter-the-dragon-1973_202409/ENTER%20THE%20DRAGON%20%20%281973%29.mp4",
    thumb: "https://moviepostersaustralia.com/cdn/shop/files/EntertheDragon_1973_DaybillVF_conditionbottomofposter.webp?v=1746498916&width=720",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "2001 Space Odyssey (2001)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/2001-space-odyssey-kued-funding-drive-1991-03/2001-space-odyssey-kued-funding-drive-1991-03.mp4",
    thumb: "https://stat.ameba.jp/user_images/20240509/00/prius-v/0f/e6/j/o0840110615436312278.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  }, 
{
    title: "Puss In Boots (2011)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/puss.-in.-boots.-2011.-unrated.-1080p.-blu-ray.-h-264.-aac-rarbg_202604/Puss.In.Boots.2011.UNRATED.1080p.BluRay.H264.AAC-RARBG.mp4",
    thumb: "https://www.mauvais-genres.com/30581-thickbox_default/puss-in-boots-original-movie-poster-15x21-in-2011-chris-miller-antonio-banderas.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Trinity Is Back Again (1975)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/trinity.-is.-back.-again.-1975.-dubbed.-1080p.-blu-ray.x-265-rarbg/Trinity.Is.Back.Again.1975.DUBBED.1080p.BluRay.x265-RARBG.mp4",
    thumb: "https://www.kinoart.net/kinoart2018/bilder/2024/2024NobodyistderGrsste707736_supersize.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "The Adventures Of Barry McKenzie (1972)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/the.-adventures.of.-barry.-mc-kenzie.-1972.1080p.-blu-ray.-h-264.-aac-rarbg/The.Adventures.of.Barry.McKenzie.1972.1080p.BluRay.H264.AAC-RARBG.mp4",
    thumb: "https://www.filmvandaag.nl/api/og-image/movie/3197-the-adventures-of-barry-mckenzie.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Once Upon A Forest (1993)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/once.-upon.-a.-forest.-1993.1080p.-webrip.x-264-rarbg/Once.Upon.A.Forest.1993.1080p.WEBRip.x264-RARBG.mp4",
    thumb: "https://m.media-amazon.com/images/M/MV5BMTI5ODUxMjE4OF5BMl5BanBnXkFtZTcwMjM2MjQyMQ@@._V1_.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "01 Halloween Horror (1978)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/01halloweenhorror1978donaldpleasenceengsubs720ph264mp4/01_Halloween___Horror_1978_Donald_Pleasence_Eng_Subs_720p_H264_mp4.mp4",
    thumb: "https://i.etsystatic.com/15554723/r/il/3047ea/4443798234/il_fullxfull.4443798234_nh74.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Trollhunters Rise Of The Titans (2021)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/trollhunters.-rise.of.the.-titans.-2021.1080p.-webrip.x-264-rarbg/Trollhunters.Rise.of.the.Titans.2021.1080p.WEBRip.x264-RARBG.mp4",
    thumb: "https://asset-2.tstatic.net/tribunnewswiki/foto/bank/images/poster-film-Trollhunters-Rise-of-the-Titans-2021.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
 
  {
    title: "Heat (1995)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/heat.-1995.-br-rip.-720p.x-264.-yify_202408/Heat.1995.BrRip.720p.x264.YIFY.mp4",
    thumb: "https://i.etsystatic.com/8850566/r/il/070d51/5197670895/il_1080xN.5197670895_l2db.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Heat.1995.720p.en.srt",
    category: "unknown",
  },
  {
    title: "The Martian (2015)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/the.-martian.-2015.-extended.-1080p.-brrip.x-264.-aac-etrg/The.Martian.2015.EXTENDED.1080p.BRRip.x264.AAC-ETRG.mp4",
    thumb: "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200/08ce5d30702221.562f8411ef69f.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Speed (1994)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn721607.ca.archive.org/0/items/speed-1994_202410/SPEED%20%20%281994%29.mp4",
    thumb: "https://m.media-amazon.com/images/I/51RoDBpcUWL.jpg_BO30,255,255,255_UF900,850_SR1910,1000,0,C_QL100_.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Speed 2 (1997)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://dn721902.ca.archive.org/0/items/speed-2-1997/Speed%202%20%20%281997%29.mp4",
    thumb: "https://cover.box3.net/newsimg/dvdmov/max1131286498-frontback-cover.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },

  {
    title: "Asoka (2001)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/asoka-2001-xvi-drip/Asoka%202001%20XviDRip.mp4",
    thumb: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhgjvnbLqoJqeDoT_C3SD63L9qqmKWSKt1LjZy-UZi-AmL_Io25I0GSoOHjtdGPBLz0noZ34i5byLVaqPbzhRTzEtqmWXwSm7LS4BT7R-tjizDw0gMFAJ2uHHvqGBRFKyF6-kiivEJRGfI/w1200-h630-p-k-no-nu/94Asoka_2001_movie_poste.jpg",
    subtitle: "https://archive.org/download/9.2009.1080p.-blu-ray.x-264.-yify/9.2009.1080p.BluRay.x264.YIFY.srt",
    category: "Foreign",
  },
  {
    title: "Dawn Of The Dead (1978)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/dawn-of-the-dead-1978_202512/Dawn%20Of%20The%20Dead%201978.mp4",
    thumb: "https://i.ebayimg.com/images/g/cj4AAOSw821kDMGV/s-l1600.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Letters From Iwo Jima (2006)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/letters.-from.-iwo.-jima.-2006_202511/Letters%20From%20Iwo%20Jima%20%282006%29/Letters.From.Iwo.Jima.2006.mp4",
    thumb: "https://beam-images.warnermediacdn.com/BEAM_LWM_DELIVERABLES/6edd3622-8d82-4508-9907-a0eb3e92d5b7/16d7178c-312a-405a-9647-3dd1a2143b3d?host=wbd-images.prod-vod.h264.io&partner=beamcom",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Foreign",
  },
  {
    title: "Flowers In The Attic (1987)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/flowers-in-the-attic-1987_202510/Flowers%20in%20the%20Attic%20-%201987/Flowers%20in%20the%20Attic%20-%201987.mp4",
    thumb: "https://wallpaperaccess.com/full/1238364.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "The Time Travelers (1964)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/the.-time.-travelers.-1964/The%20Time%20Travelers%20%281964%29/mp4/The.Time.Travelers.1964.mp4",
    thumb: "https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p6603_v_h9_aa.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },

  {
    title: "Batman (1966)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/batman-1966_202112/Batman%20%281966%29%20%5BDVDrip%5D.mp4",
    thumb: "https://i.etsystatic.com/35897569/r/il/116723/3983023211/il_fullxfull.3983023211_dgsm.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "The Howling (1981)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/the-howling-1981_202512/The%20Howling%20%281981%29/mp4/The%20Howling%20-%201981.mp4",
    thumb: "https://i.pinimg.com/originals/bf/f4/fb/bff4fb09c1db42a708fa0d45f56a823f.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Slumdog Millionaire (2008)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/slumdog-millionaire-2008-dv-drip-x-264-esubs-ddr/Slumdog%20Millionaire%202008%20DvDRip%20X%20264%20Esubs%20DDR.mp4",
    thumb: "https://media-cache.cinematerial.com/p/500x/s6hpbscc/slumdog-millionaire-indian-movie-poster.jpg?v=1456313984",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Foreign",
  },
  {
    title: "The Big Gundown (1966)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/the-big-gundown-1966_202511/The%20Big%20Gundown%20%281966%29/mp4/The%20Big%20Gundown%20-%201966.mp4",
    thumb: "http://imgc.allpostersimages.com/img/posters/big-gundown-1968_u-L-Q1IWEXO0.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Happiness (1998)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/happiness.-1998.4-k.-ai.-gup-scale/Happiness.1998.4K.AI.GUpScale.mp4",
    thumb: "https://cdn.posteritati.com/posters/000/000/004/241/happiness-md-web.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Samsara 512kb",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/Samsara-PanNalin/Samsara_512kb.mp4",
    thumb: "https://d2alu56i91c6gw.cloudfront.net/curzon/Samsara_UK_final.jpg",
    subtitle: "https://archive.org/download/Samsara-PanNalin/Samsara.srt",
    category: "Foreign",
  },
  {
    title: "Fallen Angels (1995)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/fallen.-angels.-1995.-blu-ray.-720p.x-264.-dts-my-silu.eng/Fallen.Angels.1995.BluRay.720p.x264.DTS-.mp4",
    thumb: "https://cdn.posteritati.com/posters/000/000/047/995/fallen-angels-md-web.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "The Palace (2013)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/the-palace.-2013.1080p.-webrip.x-264.-aac-fgn/The%20Palace.2013.1080p.WEBRip.x264.AAC-FGN.mp4",
    thumb: "https://metadata-static.plex.tv/e/gracenote/e72a55129c60b10310a5a9d9a025a3fe.jpg",
    subtitle: "https://archive.org/download/death.-race.-unrated.-2008.1080p.-br-rip.x-264.-yify/Death%20Race%202%20%282010%29/Death.Race.2.2010.720p.BrRip.x264.YIFY.srt",
    category: "Foreign",
  },
  {
    title: "The Palace (2013)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/the-palace.-2013.1080p.-webrip.x-264.-aac-fgn.-turkce-alltyazili/The%20Palace.2013.1080p.WEBRip.x264.AAC-FGN.T%C3%BCrk%C3%A7e%20Alltyaz%C4%B1l%C4%B1.mp4",
    thumb: "https://metadata-static.plex.tv/e/gracenote/e72a55129c60b10310a5a9d9a025a3fe.jpg",
    subtitle: "https://archive.org/download/death.-race.-unrated.-2008.1080p.-br-rip.x-264.-yify/Death%20Race%202%20%282010%29/Death.Race.2.2010.720p.BrRip.x264.YIFY.srt",
    category: "Foreign",
  },
  
  {
    title: "Kung Fu Master (1988)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/kung-fu-master-1988-agnes-varda-1080p-24fps-h-264-128kbit-aac/Kung-Fu%20Master%20%281988%20Agne%CC%80s%20Varda%29%20%281080p_24fps_H264-128kbit_AAC%29.mp4",
    thumb: "https://og.simkl.in/image/details/?poster=https://simkl.in/posters/10/107562243d7ef1eeb9_m.webp&year=1988&type=Movies&title=Kung-Fu+Master!&rating=7&avatar=&w=1200&h=630",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Foreign",
  },
  {
    title: "Go Brother (2018)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/go-brother-2018-1080p-brrip-aac-x-265-fgn/Go%20Brother%202018%201080p%20BRRip%20AAC%20x265-FGN.mp4",
    thumb: "https://media.fstatic.com/xGzeu4M7HCdB_hLy-ZkTZ8D_nh4=/fit-in/640x480/smart/filters:format(webp)/media/movies/covers/2020/08/Go_Brother_2018_720p_WEB-DL-fanart.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
 
  {
    title: "The Man From Nowhere (2010)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/the.-man.-from.-nowhere.-2010.1080p.-brrip.x-264.-gaz.-yify/The.Man.From.Nowhere.2010.1080p.BRrip.x264.GAZ.YIFY.mp4",
    thumb: "https://i.ytimg.com/vi/-pFmDUnyPNE/maxresdefault.jpg",
    subtitle: "https://archive.org/download/the.-passion.of.the.-christ.-2004.720p.-br-rip.x-264.-yify/The.Passion.of.the.Christ.2004.720p.BrRip.x264.YIFY.srt",
    category: "Foreign",
  },
  {
    title: "Water (2005)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/water-2005-dv-drip-aac-5.1-x-264/Water%202005%20DvDRip%20AAC%205.1%20x264.mp4",
    thumb: "http://www.impawards.com/2006/posters/med_water_ver4.jpg",
    subtitle: "https://archive.org/download/lord.of.-war.-2005.720p.-br-rip.x-264.-yify/Lord%20of%20War%20%282005%29/Lord.of.War.2005.720p.BrRip.x264.YIFY.srt",
    category: "Foreign",
  },
  {
    title: "The Enemy Below (1957)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/TheEnemyBelow19571080pBluRayX264YIFY/The%20Enemy%20Below%201957%201080p%20BluRay%20x264%20YIFY.mp4",
    thumb: "http://lostislandtc.com/cdn/shop/files/TheEnemyBelow1957_MitchumWall2.jpg?v=1738009603&width=1024",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Popcornarchive (2009)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/Popcornarchive-theRoad2009/Popcornarchive-theRoad2009.mp4",
    thumb: "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/5298bac0-b8bf-4c80-af67-725c1272dbb0/dda3o8t-eb4ae48b-cb97-41da-aedb-a79f2a997ded.jpg/v1/fill/w_1192,h_670,q_70,strp/movies_turning_10__2009_movie_posters_by_thekingblader995_dda3o8t-pre.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7ImhlaWdodCI6Ijw9MTA4MCIsInBhdGgiOiJcL2ZcLzUyOThiYWMwLWI4YmYtNGM4MC1hZjY3LTcyNWMxMjcyZGJiMFwvZGRhM284dC1lYjRhZTQ4Yi1jYjk3LTQxZGEtYWVkYi1hNzlmMmE5OTdkZWQuanBnIiwid2lkdGgiOiI8PTE5MjAifV1dLCJhdWQiOlsidXJuOnNlcnZpY2U6aW1hZ2Uub3BlcmF0aW9ucyJdfQ.zEVqyo8VHpqYkbb0jZdG-KPxVHP4zrcnmJLLxdETSFI",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
{
    title: "The Taking Of Pelham 1 2 3 (2009)",
    src: "https://archive.org/download/the.-taking.of.-pelham.-1.2.3.2009.720p.-br-rip.x-264.-yify/The.Taking.of.Pelham.1.2.3.2009.720p.BrRip.x264.YIFY.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://www.comingsoon.net/wp-content/uploads/sites/3/2024/02/Evolve-15-1.jpg?resize=1200,630",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Bring It On (2000)",
    src: "https://archive.org/download/bring.-it.-on.-2000.1080p.-blu-ray.x-264.-yify/Bring.It.On.2000.1080p.BluRay.x264.YIFY.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://inc42.com/wp-content/uploads/2019/04/Ola-EV-feature-1044x783.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "The Old Guard (2020)",
    src: "https://archive.org/download/the-old-guard-2020-web-dl-high-fzmovies.net-f-6c-5ebccd-1699bea-4a-373b-376ddb-3ab-3/The_Old_Guard_%282020%29_WEB-DL_high_%28fzmovies.net%29_f6c5ebccd1699bea4a373b376ddb3ab3.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://www.heavenofhorror.com/wp-content/uploads/2020/07/the-old-guard-netflix.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Men In Black (1997)",
    src: "https://archive.org/download/men.-in.-black.-1997.720p.-blu-ray.x-264.-yify/Men.In.Black.1997.720p.BluRay.x264.YIFY.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://www.mauvais-genres.com/29681-large_default/men-in-black-australian-daybill-movie-poster-1997-will-smith.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Transporter 2 (2005)",
    src: "https://archive.org/download/TRANSPORTERTWO/Transporter%202%20%282005%29/Transporter.2.2005.720p.BrRip.x264.YIFY%2BHI.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://image.tmdb.org/t/p/w780/92QPxrPisennwEdJD8YPOCbfOrE.jpg",
    subtitle: "https://archive.org/download/TRANSPORTERTWO/Transporter%202%20%282005%29/Transporter.2.2005.720p.BrRip.x264.YIFY%2BHI.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Alvin And The Chipmunks (2007)",
    src: "https://archive.org/download/alvin-and-the-chipmunks-2007_202507/Alvin%20and%20the%20Chipmunks%20%282007%29.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://xl.movieposterdb.com/08_10/2007/952640/xl_952640_78848961.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Rob",
    src: "https://archive.org/download/rob_20220815/rob.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://img.freepik.com/premium-photo/oil-extraction-using-sucker-rod-pump-mechanism_695181-9250.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "2000009",
    src: "https://archive.org/download/2000009/2000009.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://www.listchallenges.com/f/lists/23ef7fc0-9ade-45ee-b4e6-b703a36119c3.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Men In Black 3 (2012)",
    src: "https://archive.org/download/men.-in.-black.-3.2012.720p.-blu-ray.x-264.-yify/Men.In.Black.3.2012.720p.BluRay.x264.YIFY.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://spoilertown.com/wp-content/uploads/2025/08/men-in-black-3-2012.webp",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Daredevil (2003)",
    src: "https://archive.org/download/daredevil-2003_202511/Daredevil%20%282003%29.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://cdn.posteritati.com/posters/000/000/044/774/daredevil-md-web.jpg",
    subtitle: "https://archive.org/download/daredevil-2003_202511/Daredevil.2003.Directors.Cut.1080p.CEE.BluRay.AVC.DTS-HD.MA.5.1-FGT.CSDH.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "The Instigators (2024)",
    src: "https://archive.org/download/the.-instigators.-2024.1080p.-webrip.x-264.-aac-5.1-yts.-mx/The.Instigators.2024.1080p.WEBRip.x264.AAC5.1-%5BYTS.MX%5D.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://m.media-amazon.com/images/M/MV5BNDkzZThjZDAtNmYwNy00ZmE2LWIxMzEtNjk2ZWE4OTBiNWIyXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Crank (2006)",
    src: "https://archive.org/download/crank.-2006.720p.-br-rip.x-264.-yify/Crank.2006.720p.BrRip.x264.YIFY.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://3.bp.blogspot.com/_JDiMueJSbuo/TUxVpdLJnkI/AAAAAAAAA1Q/9dVlw99oc1s/s1600/Jason_Statham_in_Crank_Wallpaper_6_800.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Blitz (2011)",
    src: "https://archive.org/download/blitz.-2011.720p.-br-rip.x-264.-yify/Blitz.2011.720p.BrRip.x264.YIFY.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://cdn.cinematerial.com/p/136x/nvjwjqvs/blitz-canadian-blu-ray-movie-cover-sm.jpg?v=1456718009",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Falling Down (1993)",
    src: "https://archive.org/download/falling.-down.-1993/Falling.Down.1993.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://images.citiesbox.com/poster8/falling-down-1993-ds03-0.jpg",
    subtitle: "https://archive.org/download/armageddon-1998-criterion-dvd-rip/Armageddon%20%281998%29%20Criterion%20DVD%20Rip%20%28Cropped%20H264%29.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Indiana Jones And The Temple Of Doom",
    src: "https://archive.org/download/indiana-jones-and-the-temple-of-doom_202310/Indiana%20Jones%20And%20The%20Temple%20Of%20Doom.rar/Indiana%20Jones%20And%20The%20Temple%20Of%20Doom.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://i.etsystatic.com/65125533/r/il/e53cd6/7877170876/il_800x800.7877170876_8fn7.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Hot Shots Part Deux",
    src: "https://archive.org/download/hot-shots-part-deux/Hot%20Shots%20Part%20Deux.zip/Hot%20Shots%20Part%20Deux.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://m.media-amazon.com/images/M/MV5BZmUwMzdhYTgtYzY3ZS00NDRiLWJiZTEtODc5MTgzODQ5ZGVmXkEyXkFqcGc@._V1_.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "4118",
    src: "https://archive.org/download/4118VHS/4118.7z/4118.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://images.unsplash.com/vector-1753082855504-e15bcd556f2f?mark=https://images.unsplash.com/opengraph/logo.png&mark-w=64&mark-align=top,left&mark-pad=50&h=630&w=1200&crop=faces,edges&blend-w=1&blend=000000&blend-mode=normal&blend-alpha=10&auto=format&fit=crop&q=60&ixid=NHwxMjA3fDA&ixlib=rb-4.1.0",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Entrapment Preview Videocassette",
    src: "https://archive.org/download/EntrapmentPreviewVideocassette/4113225.7z/Entrapment%20%28Preview%20Videocassette%29.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://m.media-amazon.com/images/I/A1ycG9grB3L._SL1500_.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Asterix Conquers America (1994)",
    src: "https://archive.org/download/asterix-conquers-america-1994-cyber/Asterix%20Conquers%20America%20%281994%29%20Cyber.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://thumbs.worthpoint.com/zoom/images1/360/0312/24/original-movie-poster-asterix_360_bd69f5a5951898ead6169208857e7303.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Batman Returns",
    src: "https://archive.org/download/batman-returns_202310/Batman%20Returns.rar/Batman%20Returns.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "http://www.impawards.com/1992/posters/batman_returns_ver8_xxlg.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Minions Holiday Special (2020)",
    src: "https://archive.org/download/minions.-holiday.-special.-2020.720p.-blu-ray.x-264.-yify/Minions.Holiday.Special.2020.720p.BluRay.x264.YIFY.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://m.media-amazon.com/images/M/MV5BZDAwMjBkMDQtOWM2Ny00MzNlLTkzOWYtZWI2MjgyZGY1OTBmXkEyXkFqcGc@._V1_QL75_UX388_.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Empire (2002)",
    src: "https://archive.org/download/empire-2002_202405/Empire%202002.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://image.isu.pub/221116103351-4c6d88d0859dbb48cc55a56e19605ddd/jpg/page_1_social_preview.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Champions (2023)",
    src: "https://archive.org/download/champions.-2023.720p.-blu-ray.x-264.-aac-yts.-mx/Champions.2023.720p.BluRay.x264.AAC-%5BYTS.MX%5D.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://keithandthemovies.com/wp-content/uploads/2023/03/champsposter.png",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Bad Boys (1995)",
    src: "https://archive.org/download/bd-bys-1995-brrip-550mb_202407/BdBys_%281995%29_BRRip_550mb.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://thumbs.worthpoint.com/zoom/images2/1/0822/30/bad-boys-1995-original-movie-poster_1_19cdc1817ae95fc1d655a33b22888321.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Bad Boys Ii (2003)",
    src: "https://archive.org/download/bad.-boys.-ii.-2003.720p.-blu-ray.-x-264.-yify_202407/Bad.Boys.II.2003.720p.BluRay.X264.YIFY.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://media-cache.cinematerial.com/p/500x/lsfmfnre/bad-boys-ii-movie-poster.jpg?v=1456321713",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Bad Boys For Life (2020)",
    src: "https://archive.org/download/bad.-boys.-for.-life.-2020.720p.-blu-ray.x-264.-aac-yts.-mx_202407/Bad.Boys.For.Life.2020.720p.BluRay.x264.AAC-%5BYTS.MX%5D.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://www.hdwallpapers.in/download/bad_boys_for_life_2020_movie_4k_8k-5120x2880.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "The Beekeeper Ia",
    src: "https://archive.org/download/the-beekeeper-480-p/The_Beekeeper_480P.ia.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://cdn.printerval.com/unsafe/960x960/asset/11561d0c0b010b0c190c111b561b1715574c4d4b4c4e494a41570a571114574d19494f1c1c574d4e4b404f484e40484c571114271e0d1414001e0d1414564d4e4b404f484e40484c27121e110e5612081f",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Man On Fire (2004)",
    src: "https://archive.org/download/man.on.fire.2004_202408/man.on.fire.2004.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://media.man.eu/is/image/MAN/man-lkw-TGS-navi-16-9-width-2400-height-1350?wid=1600&hei=900&fit=stretch&fmt=webp-alpha",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Jackpot (2024)",
    src: "https://archive.org/download/jackpot.-2024.-repack.-720p.-webrip.x-264.-aac-yts.-mx/Jackpot.2024.REPACK.720p.WEBRip.x264.AAC-%5BYTS.MX%5D.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://www.filmvandaag.nl/api/og-image/movie/138722-jackpot.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Angels Fallen Warriors Of Peace (2024)",
    src: "https://archive.org/download/angels.-fallen.-warriors.-of.-peace.-2024.720p.-webrip.x-264.-aac-yts.-mx/Angels.Fallen.Warriors.Of.Peace.2024.720p.WEBRip.x264.AAC-%5BYTS.MX%5D.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://pophorror.com/wp-content/uploads/2024/07/angelsfallenbanner_optimized_50.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Demolition Man (1993)",
    src: "https://archive.org/download/demolition.-man.-1993.720p.-brrip.x-264.-yify/Demolition.Man.1993.720p.BRrip.x264.YIFY.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://thumbs.worthpoint.com/zoom/images1/1/1219/08/original-movie-poster-demolition-man_1_532b1ed81182a24767f98d2a1b5addab.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Curious Caterer Foiled Plans (2024)",
    src: "https://archive.org/download/curious.-caterer.-foiled.-plans.-2024.720p.-webrip.x-264.-aac-yts.-mx/Curious.Caterer.Foiled.Plans.2024.720p.WEBRip.x264.AAC-%5BYTS.MX%5D.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://www.betaseries.com/film/132192-curious-caterer-foiled-plans/image",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Waiting To Exhale (1995)",
    src: "https://archive.org/download/waiting.-to.-exhale.-1995.720p.-webrip.x-264-yts.-lt/Waiting.To.Exhale.1995.720p.WEBRip.x264-%5BYTS.LT%5D.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://i.ebayimg.com/images/g/POoAAOSwFAtegsHV/s-l1600.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Tyler Perrys Divorce In The Black (2024)",
    src: "https://archive.org/download/tyler.-perrys.-divorce.-in.-the.-black.-2024.720p.-webrip.x-264.-aac-yts.-mx_202407/Tyler.Perrys.Divorce.In.The.Black.2024.720p.WEBRip.x264.AAC-%5BYTS.MX%5D.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://wallpaperaccess.com/full/1416.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "The Shakedown (2024)",
    src: "https://archive.org/download/the.-shakedown.-2024.720p.-webrip.x-264.-aac-yts.-mx/The.Shakedown.2024.720p.WEBRip.x264.AAC-%5BYTS.MX%5D.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://images.plex.tv/photo?size=large-1280&url=https://metadata-static.plex.tv/9/gracenote/98cde9620d71032f4d47f9054302f89d.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Square One Michael Jackson (2019)",
    src: "https://archive.org/download/square.-one.-michael.-jackson.-2019.720p.-webrip.x-264.-aac-yts.-mx/Square.One.Michael.Jackson.2019.720p.WEBRip.x264.AAC-%5BYTS.MX%5D.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://hips.hearstapps.com/hmg-prod/images/square-one-michael-jackson-1571156035.jpg?crop=1.00xw:0.893xh;0,0&resize=1200:*",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Seize Them (2024)",
    src: "https://archive.org/download/seize.-them.-2024.720p.-webrip.x-264.-aac-yts.-mx/Seize.Them.2024.720p.WEBRip.x264.AAC-%5BYTS.MX%5D.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/2cc466d0-5bca-4a9d-854b-a34b418b6322/dflf5ry-4921547f-2e35-4142-a2db-3ed7421974a0.png/v1/fill/w_1280,h_1280,strp/minimal_line_anime_girl_by_souy700_dflf5ry-fullview.png?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7ImhlaWdodCI6Ijw9MTI4MCIsInBhdGgiOiJcL2ZcLzJjYzQ2NmQwLTViY2EtNGE5ZC04NTRiLWEzNGI0MThiNjMyMlwvZGZsZjVyeS00OTIxNTQ3Zi0yZTM1LTQxNDItYTJkYi0zZWQ3NDIxOTc0YTAucG5nIiwid2lkdGgiOiI8PTEyODAifV1dLCJhdWQiOlsidXJuOnNlcnZpY2U6aW1hZ2Uub3BlcmF0aW9ucyJdfQ.u-tvUXsiTazzhWeIs47-H9hGgpnBurd92Y4H-TEQmjo",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Safe (2012)",
    src: "https://archive.org/download/safe.-2012.720p.-blu-ray.x-264.-yify/Safe.2012.720p.BluRay.x264.YIFY.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://xstreamcp-assets-msp.streamready.in/assets/HOTSTAR_DTH/MOVIE/68bebb493014d5743953a0f2/images/LANDSCAPE_169/1738735664008-h",
    subtitle: "https://archive.org/download/logan_202409/Logan.2017.720p.BRRip.X264.AC3-EVO%5B1%5D.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "My Spy The Eternal City (2024)",
    src: "https://archive.org/download/my.-spy.-the.-eternal.-city.-2024.720p.-webrip.x-264.-aac-yts.-mx/My.Spy.The.Eternal.City.2024.720p.WEBRip.x264.AAC-%5BYTS.MX%5D.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/c636ee2f-aa75-4a99-8257-07b6bbbe9375/dhslqsr-0201e753-e61e-4e90-8c10-ada87971bc50.jpg/v1/fill/w_720,h_400,q_75,strp/my_spy__the_eternal_city__2024__by_ace_by_acecoverdesign_dhslqsr-fullview.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7ImhlaWdodCI6Ijw9NDAwIiwicGF0aCI6IlwvZlwvYzYzNmVlMmYtYWE3NS00YTk5LTgyNTctMDdiNmJiYmU5Mzc1XC9kaHNscXNyLTAyMDFlNzUzLWU2MWUtNGU5MC04YzEwLWFkYTg3OTcxYmM1MC5qcGciLCJ3aWR0aCI6Ijw9NzIwIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmltYWdlLm9wZXJhdGlvbnMiXX0.HoOzxyH6fiUTp744L6bvNMy4aSeQw2QUoodzwo-9muw",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Spider Man Into The Spider Verse (2018)",
    src: "https://archive.org/download/spider-man.-into.the.-spider-verse.-2018.720p.-blu-ray.x-264.-yify/Spider-Man.Into.the.Spider-Verse.2018.720p.BluRay.x264.YIFY.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://www.vintagemovieposters.co.uk/wp-content/uploads/2021/12/IMG_4467-scaled.jpeg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Minority Report (2002)",
    src: "https://archive.org/download/minority.-report.-2002.720p.-blu-ray.x-264.-yify/Minority.Report.2002.720p.BluRay.x264.YIFY.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://www.mauvais-genres.com/50111-thickbox_default/minority-report-french-movie-poster-47x63-in-2002-steven-spielberg-tom-cruise.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Senior Year (2022)",
    src: "https://archive.org/download/senior.-year.-2022.720p.-webrip.x-264.-aac-yts.-mx/Senior.Year.2022.720p.WEBRip.x264.AAC-%5BYTS.MX%5D.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://www.buddytv.com/wp-content/uploads/2022/05/senior-year-movie.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "The Finest Hours",
    src: "https://archive.org/download/the-finest-hours-480-p/The_Finest_Hours_480P.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://images.plex.tv/photo?size=large-1280&url=https://metadata-static.plex.tv/5/gracenote/5ab62dea6129a98fc4aa819fb15e177f.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Its Whats Inside (2024)",
    src: "https://archive.org/download/its.-whats.-inside.-2024.720p.-webrip.x-264.-aac-yts.-mx/Its.Whats.Inside.2024.720p.WEBRip.x264.AAC-%5BYTS.MX%5D.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://static0.cbrimages.com/wordpress/wp-content/uploads/2024/10/it-s-what-s-inside2.jpg?w=1600&h=900&fit=crop",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Chaos (2005)",
    src: "https://archive.org/download/chaos.-2005.720p.-blu-ray.x-264.-yify/Chaos.2005.720p.BluRay.x264.YIFY.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://images.plex.tv/photo?size=large-1280&url=https://metadata-static.plex.tv/4/gracenote/44eab80e00ced5a5d827194f2a88491c.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Girlfight (2000)",
    src: "https://archive.org/download/girlfight.-2000.720p.-blu-ray.x-264.-aac-yts.-mx/Girlfight.2000.720p.BluRay.x264.AAC-%5BYTS.MX%5D.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://i5.walmartimages.com/seo/Ali-2001-Girlfight-2000-DVD_953443e2-74bc-495d-bea6-020638a427eb.ba384501dbf05fb4d8f95d579a28cd1d.jpeg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Greedy People (2024)",
    src: "https://archive.org/download/greedy.-people.-2024.720p.-webrip.x-264.-aac-yts.-mx/Greedy.People.2024.720p.WEBRip.x264.AAC-%5BYTS.MX%5D.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://www.thefancarpet.com/wp-content/uploads/2024/08/greedypeopleposter.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Dungeons Dragons Honor Among Thieves",
    src: "https://archive.org/download/dungeons-dragons-honor-among-thieves-480-p/Dungeons__Dragons_Honor_Among_Thieves_480P.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://cdn.printerval.com/unsafe/960x960/assets.printerval.com/2024/01/17/65a772e7d4dc70.41783948.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "XXx (2002)",
    src: "https://archive.org/download/xxx.-2002.15-th.-anniversary.-edition.-repack.-720p.-blu-ray.x-264.-aac-yts.-mx/XXx.2002.15TH.ANNIVERSARY.EDITION.REPACK.720p.BluRay.x264.AAC-%5BYTS.MX%5D.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://m.media-amazon.com/images/I/41I1i2zdtyL._AC_.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "xXx State Of The Union (2005)",
    src: "https://archive.org/download/xXx.State.of.The.Union.2005.720p.BRrip.x264.GAZ.YIFY/xXx.State.of.The.Union.2005.720p.BRrip.x264.GAZ.YIFY.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://www.themoviedb.org/t/p/original/hluxPTPRFuhXEfW0IdkMskO22wH.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Ricochet (1991)",
    src: "https://archive.org/download/ricochet.-1991.720p.-webrip.x-264.-aac-yts.-mx/Ricochet.1991.720p.WEBRip.x264.AAC-%5BYTS.MX%5D.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://m.media-amazon.com/images/M/MV5BODdmMWZkYWUtNWJjMS00NjRiLTk1ZDItZjYyYWVjYzFhZDE0XkEyXkFqcGc@._V1_.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Money Talks Ia",
    src: "https://archive.org/download/money-talks-480-p/Money_Talks_480P.ia.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://c8.alamy.com/comp/2JKA3NN/chris-tucker-charlie-sheen-poster-film-money-talks-1997-characters-franklin-hatchett-director-brett-ratner-22-august-1997-warning-this-photograph-is-for-editorial-use-only-and-is-the-copyright-of-new-line-andor-the-photographer-assigned-by-the-film-or-production-company-and-can-only-be-reproduced-by-publications-in-conjunction-with-the-promotion-of-the-above-film-a-mandatory-credit-to-new-line-is-required-the-photographer-should-also-be-credited-when-known-no-commercial-use-can-be-granted-without-written-authority-from-the-film-company-2JKA3NN.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "The Union (2024)",
    src: "https://archive.org/download/the.-union.-2024.720p.-webrip.x-264.-aac-yts.-mx/The.Union.2024.720p.WEBRip.x264.AAC-%5BYTS.MX%5D.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://cinecelluloid.com/wp-content/uploads/2024/08/The_Union_Netflix_Film.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Babylon A D (2008)",
    src: "https://archive.org/download/babylon.-a.-d.-2008.720p.-br-rip.x-264.-yify/Babylon.A.D.2008.720p.BrRip.x264.YIFY.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://metadata-static.plex.tv/e/gracenote/e10de84d06e4ab971b5ff115f9c36a8a.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Stick It (2006)",
    src: "https://archive.org/download/stick.-it.-2006.720p.-webrip.x-264.-aac-yts.-mx/Stick.It.2006.720p.WEBRip.x264.AAC-%5BYTS.MX%5D.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://www.moviemistakes.com/images/titles/social/6193.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Passenger 57 (1992)",
    src: "https://archive.org/download/passenger.-57.1992.720p.-blu-ray.x-264.-yify/Passenger.57.1992.720p.BluRay.x264.YIFY.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://pastposters.com/cdn/shop/files/JamieF___Passenger57_1.jpg?v=1746792574&width=1946",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Den Of Thieves Ia",
    src: "https://archive.org/download/den-of-thieves-480-p/Den_of_Thieves_480P.ia.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://pbs.twimg.com/media/DM51YWrV4AEzGRB.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Bloodshot (2020)",
    src: "https://archive.org/download/bloodshot.-2020.720p.-blu-ray.x-264.-aac-yts.-mx/Bloodshot.2020.720p.BluRay.x264.AAC-%5BYTS.MX%5D.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://images.saymedia-content.com/.image/t_share/MTc2NDY1MzQ5OTAwOTA0NDEw/popcorn-movies-bloodshot-2020-film-review.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Knight And Day (2010)",
    src: "https://archive.org/download/knight.and.-day.-2010.720p.-br-rip.x-264.-yify/Knight.and.Day.2010.720p.BrRip.x264.YIFY.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://ntvb.tmsimg.com/assets/p7963670_v_h10_aa.jpg?w=960&h=540",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "The Idea Of You (2024)",
    src: "https://archive.org/download/the.-idea.-of.-you.-2024.720p.-webrip.x-264.-aac-yts.-mx/The.Idea.Of.You.2024.720p.WEBRip.x264.AAC-%5BYTS.MX%5D.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://keithandthemovies.com/wp-content/uploads/2024/05/ideaposter.png",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Brooklyns Finest (2009)",
    src: "https://archive.org/download/brooklyns.-finest.-2009.720p.-br-rip.x-264.-yify/Brooklyns.Finest.2009.720p.BrRip.x264.YIFY.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://static1.srcdn.com/wordpress/wp-content/uploads/2019/05/How-Anime-Looks-When-Im-Alone.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Twilight Saga Eclipse (2010)",
    src: "https://archive.org/download/twilight.-saga.-eclipse.-2010.720p.-br-rip.x-264.-yify/Twilight.Saga.Eclipse.2010.720p.BrRip.x264.YIFY.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://images.citiesbox.com/poster9/the-twilight-saga-eclipse-2010-ds14-3.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "The Road (2009)",
    src: "https://archive.org/download/the.-road.-2009.720p.-br-rip.-264.-yify/The.Road.2009.720p.BrRip.264.YIFY.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://images.citiesbox.com/poster5/the-road-2009-ds15-3.jpg",
    subtitle: "https://archive.org/download/meet-the-robinsons-2007-1080p-blu-ray-yts.-mx/Meet%20The%20Robinsons%20%282007%29%20%5B1080p%5D/Meet.The.Robinsons.2007.1080p.BRrip.x264.YIFY.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "White House Down (2013)",
    src: "https://archive.org/download/white.-house.-down.-2013.720p.-blu-ray.x-264.-yify_202408/White.House.Down.2013.720p.BluRay.x264.YIFY.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://goautographs.com/4224-large_default/white-house-down-2013.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Kingdom Of The Planet Of The Apes (2024)",
    src: "https://archive.org/download/kingdom.-of.-the.-planet.-of.-the.-apes.-2024.720p.-webrip.x-264.-aac-yts.-mx/Kingdom.Of.The.Planet.Of.The.Apes.2024.720p.WEBRip.x264.AAC-%5BYTS.MX%5D.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://www.moviepostersgallery.com/wp-content/uploads/2024/05/Kingdomoftheplanetoftheapes2.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Alita Battle Angel (2019)",
    src: "https://archive.org/download/alita.-battle.-angel.-2019.720p.-blu-ray.x-264-yts.-lt_202405/Alita.Battle.Angel.2019.720p.BluRay.x264-%5BYTS.LT%5D.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://images.citiesbox.com/poster2/alita-battle-angel-movie-poster-high-quality-canvas-wall-art-room-decor-battle-angel-poster-for-gift-2-1.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "I Am Number Four (2011)",
    src: "https://archive.org/download/i.-am.-number.-four.-2011.720p.-brrip.x-264.-yify/I.Am.Number.Four.2011.720p.BRRip.x264.YIFY.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://c8.alamy.com/comp/F6MYAP/release-date-february-18-2011-movie-title-i-am-number-four-studio-F6MYAP.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Dysfunctional Friends (2012)",
    src: "https://archive.org/download/dysfunctional.-friends.-2012.720p.-webrip.x-264.-aac-yts.-mx_202406/Dysfunctional.Friends.2012.720p.WEBRip.x264.AAC-%5BYTS.MX%5D.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://metadata-static.plex.tv/5/gracenote/5ab719c8d3560115d772a91da14668c3.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Kingsman The Secret Service (2014)",
    src: "https://archive.org/download/kingsman.-the.-secret.-service.-2014.720p.-blu-ray.x-264.-yify_202408/Kingsman.The.Secret.Service.2014.720p.BluRay.x264.YIFY.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://wallpapers.com/images/hd/kingsman-the-secret-service-action-movie-poster-tmwjxqo98z5j1cqx.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Kaalapani (1996)",
    src: "https://archive.org/download/kaalapani-1996-hindi.-hdrip.-480p.x-264.-aac.-hard.-eng.-subs.-by.juleyano/Kaalapani%20%281996%29%20Hindi.HDRip.480p.x264.AAC.Hard.Eng.Subs.BY.juleyano.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://thefederal.com/file/2023/06/Kaalapani1.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "theDeadlySpawn1983",
    src: "https://dn710209.ca.archive.org/0/items/Popcornarchive-theDeadlySpawn1983/Popcornarchive-theDeadlySpawn1983.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://images.citiesbox.com/poster1/the-deadly-spawn-1983-movie-poster-the-deadly-spawn-classic-movie-poster-vintage-canvas-cloth-photo-print-holiday-gifts-1-1.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Nayakan (1987)",
    src: "https://archive.org/download/nayakan-1987/Nayakan%20%281987%29.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/i/52a9ca80-02bb-4098-b3e8-54223ce88b36/dcv1pq9-34d95597-7202-415e-bbf1-49ca4eb89d98.png",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Jana Nayagan Tamil (2026)",
    src: "https://archive.org/download/sijjhub-media-5134883259-1794670900/Jana_Nayagan_Tamil_2026_720p_5134883259.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://images.news18.com/ibnlive/uploads/2025/11/1762497082_WhatsApp-Image-2025-11-06-at-3.30.14-PM-8-2025-11-de062a04dd35c28639fdb88265d09cfa.jpeg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Swat 2003",
    src: "https://archive.org/download/swat2003mp4/SWAT2003.ia.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://images6.alphacoders.com/117/thumb-1920-1178890.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "The Ten Commandments (1956)",
    src: "https://archive.org/download/the-ten-commandments-1956-charlton-heston-yul-brynner-anne-baxter-edward-g.-robi/THE%20TEN%20COMMANDMENTS%20-%201956%20-%20Charlton%20Heston%20Yul%20Brynner%20Anne%20Baxter%20Edward%20G.%20Robinson%20Yvonne%20De%20Carlo%20-%20Directed%20and%20Produced%20by%20Cecil%20B%20DeMille.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "http://www.impawards.com/1956/posters/ten_commandments_ver2.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "The Greatest Show On Earth (1952)",
    src: "https://dn800309.us.archive.org/0/items/the-ten-commandments-1956-charlton-heston-yul-brynner-anne-baxter-edward-g.-robi/THE%20GREATEST%20SHOW%20ON%20EARTH%20-%201952%20-%20Betty%20Hutton%20Cornel%20Wilde%20Charlton%20Heston%20James%20Stewart%20Dorothy%20Lamour%20-%20Director%20and%20Producer%20Cecl%20B%20DeMille.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://cdn.posteritati.com/posters/000/000/003/751/the-greatest-show-on-earth-md-web.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Ghost Rider",
    src: "https://archive.org/download/ghost-rider_202311/GHOST_RIDER.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://s.movieinsider.com/images/p/4222_m1227846796.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Armageddon (1998)",
    src: "https://archive.org/download/armageddon-1998-criterion-dvd-rip/Armageddon%20%281998%29%20Criterion%20DVD%20Rip%20%28Cropped%20H264%29.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://www.vintagemovieposters.co.uk/wp-content/uploads/2015/07/armageddonquadlarge1-482x357.jpg",
    subtitle: "https://archive.org/download/armageddon-1998-criterion-dvd-rip/Armageddon%20%281998%29%20Criterion%20DVD%20Rip%20%28Cropped%20H264%29.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Rob",
    src: "https://archive.org/download/rob_20220815/rob.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://www.mauvais-genres.com/32970-large_default/rob-roy-original-movie-poster-47x63-in-1995-michael-caton-jones-liam-neeson.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Doctor Who And The Daleks (1965)",
    src: "https://archive.org/download/doctorwhoandthedaleks1965/Doctor%20Who%20and%20the%20Daleks%20%281965%29.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://juiceart.com/prints/vintage-movie/posters/img/dr-who-and-the-daleks-british-vintage-movie-poster-1965-02.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Planet Of The Apes Usa, Canada En,Es Disc 1 2 Disc Special Edition Nuon 6",
    src: "https://ia903200.us.archive.org/11/items/planet-of-the-apes-usa-canada-en-es-disc-1-2-disc-special-edition-nuon/Planet%20of%20the%20Apes%20%28USA%2C%20Canada%29%20%28En%2CEs%29%20%28Disc%201%29%20%282-Disc%20Special%20Edition%29%20%28NUON%296.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://i.ytimg.com/vi/XqfXezthFRI/maxresdefault.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Strange Magic (2015)",
    src: "https://archive.org/download/StrangeMagic2015/Strange.Magic.2015.720p.WEB-DL.750MB.MkvCage.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://metadata-static.plex.tv/6/gracenote/6eb65d23ff5775b50a582805ddc376e5.jpg",
    subtitle: "https://archive.org/download/TRANSPORTERTWO/Transporter%202%20%282005%29/Transporter.2.2005.720p.BrRip.x264.YIFY%2BHI.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Elf (2003)",
    src: "https://archive.org/download/elf-2003-trailers.to/elf%20%282003%29%20%28Trailers.to%29.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "http://www.impawards.com/2003/posters/elf_ver4.jpg",
    subtitle: "https://archive.org/download/daredevil-2003_202511/Daredevil.2003.Directors.Cut.1080p.CEE.BluRay.AVC.DTS-HD.MA.5.1-FGT.CSDH.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Resident Evil",
    src: "https://archive.org/download/resident-evil_202202/RESIDENT_EVIL.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://i5.walmartimages.com/seo/Resident-Evil-Afterlife-Movie-Poster-Ready-to-Hang-27-x-40_94e61401-93b0-455d-961c-3aba727dbde6.02cbfd0107eef5bd343e763e632c7056.jpeg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Resident Evil 2",
    src: "https://archive.org/download/re-2_20250513/RE2_DISC1.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://i.etsystatic.com/6824854/r/il/6f102a/2235491757/il_fullxfull.2235491757_58zl.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Kung Fu Hustle",
    src: "https://archive.org/download/kung-fu-hustle/KUNG_FU_HUSTLE.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://nayidhara.in/wp-content/uploads/2021/07/\u0938\u094d\u0924\u094d\u0930\u0940-\u0938\u0936\u0915\u094d\u0924\u093f\u0915\u0930\u0923-_-\u0926\u0936\u093e-\u0926\u093f\u0936\u093e-\u090f\u0935\u0902-\u0938\u0902\u092d\u093e\u0935\u0928\u093e\u090f\u0901-\u091c\u0917\u0928\u094d\u0928\u093e\u0925-\u092e\u093f\u0936\u094d\u0930-Wikimedia-Commons.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Die Hard (1988)",
    src: "https://ia600802.us.archive.org/14/items/die-hard-1988-1/Die%20Hard%20%281988%29%20%281%29.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://www.simondwyer.com/files/die-hard-14918.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "8 Mile",
    src: "https://archive.org/download/8-mile_202604/8_MILE.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://static.vecteezy.com/system/resources/previews/008/880/293/original/number-8-gold-png.png",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "The Bourne Identity 2002",
    src: "https://archive.org/download/the.-bourne.-identity.-2002.-open.-matte.-1080p./1.%20Full%20Movie.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://wallpaperaccess.com/full/3658604.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "The Bourne Supremacy",
    src: "https://archive.org/download/the-bourne-supremacy_202601/The%20Bourne%20Supremacy.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://lookaside.fbsbx.com/lookaside/crawler/media/?media_id=593829775756290",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "The Bourne Ultimatum (2007)",
    src: "https://archive.org/download/the.-bourne.-ultimatum.-2007.720p.-br-rip.x-264.-yify/The.Bourne.Ultimatum.2007.720p.BrRip.x264.YIFY.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://image.tmdb.org/t/p/original/AffBOduzcA20erdBVclVnSBqRbK.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Jason Bourne",
    src: "https://ia801004.us.archive.org/26/items/jason-bourne_202608/Jason%20Bourne.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://i.pinimg.com/originals/9c/90/75/9c90757a2bf39347f06638e572a65fd2.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Jason Bourne (2016)",
    src: "https://archive.org/download/jason.-bourne.-2016.720p.-blu-ray.x-264-yts.-ag/Jason.Bourne.2016.720p.BluRay.x264-%5BYTS.AG%5D.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://s.movieinsider.com/images/ytimg/F4gJsKZvqE4/maxresdefault_m1571011749.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "A 218 Ltima Tenta 199 195 O De Cristo Martin Scorsese (1988)",
    src: "https://archive.org/download/a-218-ltima-tenta-199-195-o-de-cristo-martin-scorsese-1988-vidomon/a-218-ltima-tenta-199-195-o-de-cristo-martin-scorsese-1988-vidomon.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://mentekupa.com/wp-content/uploads/2024/02/la-ultima-tentacion-de-cristo-1988-martin-scorsese-scaled.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Vanishing Point 1997 ",
    src: "https://archive.org/download/movies-zipped/Vanishing+Point.1997.ff.TV-film.2012.dvd.XviD.Viggo+Mortensen.Jason+Priestley/2.Vanishing+Point+1997.ff.TV-film+2012+dvd+XviD+movie.avi",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://www.moviemistakes.com/images/titles/social/4580.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Minority Report ",
    src: "https://archive.org/download/minority-report_202211/Minority%20Report%20Disc%201.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://i.etsystatic.com/47325174/r/il/75a729/5504947929/il_fullxfull.5504947929_qstd.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Dominion The Last Star Warrior",
    src: "https://archive.org/download/dominion-the-last-star-warrior/Dominion%20The%20Last%20Star%20Warrior.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://is1-ssl.mzstatic.com/image/thumb/Ke4fRBudwDirJcoeQ9ZXzg/1200x675.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Starslammer The Escape (1986)",
    src: "https://archive.org/download/starslammer-the-escape-1986/Starslammer%20The%20Escape%201986.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://vistapointe.net/images/star-slammer-wallpaper-8.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Casino Royale (2006)",
    src: "https://archive.org/download/casino.-royale.-2006.720p.-brrip.x-264.-yify/Casino.Royale.2006.720p.BRrip.x264.YIFY.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://www.cinemapostergallery.co.uk/wp-content/uploads/2023/04/Casino-Royal-Quad-poster-scaled.jpg",
    subtitle: "https://archive.org/download/casino-royale-1967-online-subtitrat/Casino%20Royale%20%281967%29%20online%20subtitrat.zip/Casino.Royale.1967.720p.BRRip.x264.AAC-ETRG.Romanian.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "The Bourne Identity (2002)",
    src: "https://archive.org/download/the.-bourne.-identity.-2002.720p.-br-rip.x-264.-yify/The.Bourne.Identity.2002.720p.BrRip.x264.YIFY.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://m.media-amazon.com/images/M/MV5BNjdiMzJiNzctYjY0MS00ZjQzLTk2ZmItMmU1YzI1MGQxNWNmXkEyXkFqcGc@._V1_.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Poseidon (2006)",
    src: "https://archive.org/download/the-poseidon-adventure-2005_202406/Poseidon+(2006)+%5B1080p%5D+%5BBluRay%5D+%5B5.1%5D+%5BYTS.MX%5D/Poseidon.2006.1080p.BluRay.x264.AAC5.1-%5BYTS.MX%5D.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://images.citiesbox.com/poster6/poseidon-2006-ds05-1.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "The X Files Movie",
    src: "https://archive.org/download/the-x-files-movie/The%20X%20Files%20Movie.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://alternativemovieposters.com/wp-content/uploads/2023/12/Michael-Camarda_XFiles.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "The Poseidon Adventure (2005)",
    src: "https://archive.org/download/the-poseidon-adventure-2005_202406/The+Poseidon+Adventure+(2005)+%5B1080p%5D+%5BBluRay%5D+%5BYTS.MX%5D/The+Poseidon+Adventure+(2005).mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://www.iann.net/movies/poseidon_adventure/gallery/collectibles/posters/images/poseidon_poster_001.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Mach 2 (2000)",
    src: "https://archive.org/download/mach-2-2000/Mach%202%20%282000%29%20%28480p%29.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://static1.moviewebimages.com/wordpress/wp-content/uploads/2022/05/Hello-Kitty.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Alvin And The Chipmunks The Road Chip (2015)",
    src: "https://archive.org/download/alvin-and-the-chipmunks-the-road-chip.-2015.-brrip.-720p.x-264-max-montabon-entertainment/Alvin%20and%20the%20Chipmunks%20The%20Road%20Chip.2015.BRRip.720p.x264-MaxMontabonEntertainment.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://images.citiesbox.com/poster9/alvin-and-the-chipmunks-the-road-chip-2015-0.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Dead On Target (1976)",
    src: "https://archive.org/download/dead-on-target-1976/Dead%20On%20Target%20%281976%29.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://www.acmodasi.in/amdb/images/movie/t/x/deadly-target-1994-81HuEV.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Cocoon (2004)",
    src: "https://archive.org/download/cocoon-2004-widescreen-dvd/Cocoon%20%5B2004%20widescreen%20DVD%5D.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://bigscreenautographs.com/wp-content/uploads/2022/03/Untitlsssffssssesssssssssssssssssssd-1-600x450.jpg?v=1647452674",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Fantastic Four Extended Edition",
    src: "https://archive.org/download/fantastic-four-extended-edition_202605/Fantastic%20Four%20_%20Extended%20Edition.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://college.rrmch.org/wp-content/uploads/sites/3/2020/06/IMG-20200608-WA0004.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Videoplayback",
    src: "https://archive.org/download/videoplayback_20261202/videoplayback.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://mir-s3-cdn-cf.behance.net/projects/404/274f3894281391.Y3JvcCw0NDc0LDM1MDAsMjUxNCww.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Me, Myself & Irene",
    src: "https://archive.org/download/MeMyselfIrenePreviewVideocassette/2000959.7z/Me%2C%20Myself%20%26%20Irene%20%28Preview%20Videocassette%29.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://c8.alamy.com/comp/2K8CN6J/jim-carrey-poster-film-me-myself-irene-2000-director-bob-farrelly-peter-farrelly-15-june-2000-warning-this-photograph-is-for-editorial-use-only-and-is-the-copyright-of-20-century-fox-andor-the-photographer-assigned-by-the-film-or-production-company-and-can-only-be-reproduced-by-publications-in-conjunction-with-the-promotion-of-the-above-film-a-mandatory-credit-to-20-century-fox-is-required-the-photographer-should-also-be-credited-when-known-no-commercial-use-can-be-granted-without-written-authority-from-the-film-company-2K8CN6J.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Blight Club",
    src: "https://archive.org/download/blight-club/Blight%20Club.ia.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://www.vintagemovieposters.co.uk/wp-content/uploads/2023/02/IMG_0882-636x424.jpeg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Why Him (2016)",
    src: "https://archive.org/download/why.-him.-2016.720p.-blu-ray.x-264-yts.-ag/Why.Him.2016.720p.BluRay.x264-%5BYTS.AG%5D.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://thumbs.dreamstime.com/b/why-question-word-speech-bubble-text-vector-illustration-learning-english-lettering-hand-drawn-quote-doodle-phrase-icon-287837441.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Thelma (2024)",
    src: "https://archive.org/download/thelma.-2024.720p.-webrip.x-264.-aac-yts.-mx/Thelma.2024.720p.WEBRip.x264.AAC-%5BYTS.MX%5D.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://ntvb.tmsimg.com/assets/p27137256_v_h8_aa.jpg?w=1280&h=720",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Beverly Hills Ninja (1997)",
    src: "https://archive.org/download/beverly.-hills.-ninja.-1997.720p.-blu-ray.x-264.-aac-yts.-mx/Beverly.Hills.Ninja.1997.720p.BluRay.x264.AAC-%5BYTS.MX%5D.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://i.ytimg.com/vi/5roosY4_pUs/maxresdefault.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Freaked (1993)",
    src: "https://archive.org/download/freaked-1993HD/Freaked%20%281993%29.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://image.tmdb.org/t/p/original/dhjcwoymr9oLO1EJPrhHZweT6x5.jpg",
    subtitle: "https://archive.org/download/armageddon-1998-criterion-dvd-rip/Armageddon%20%281998%29%20Criterion%20DVD%20Rip%20%28Cropped%20H264%29.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Happiness (1998)",
    src: "https://archive.org/download/happiness-1998-hd/Happiness%20%281998%29.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://m.media-amazon.com/images/M/MV5BYjliOGE3MTQtYjliMC00ODliLTkxMGItYzY0NjZlNzQzMTc0XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Ishtar (1987)",
    src: "https://archive.org/download/ishtar.-1987.1080p/Ishtar.1987.1080p.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://cdn.shopify.com/s/files/1/1416/8662/products/ishtar_1987_lc2_original_film_art_5000x.jpg?v=1569195298",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Johnny Dangerously (1984)",
    src: "https://archive.org/download/johnny.-dangerously.-1984.1080p/Johnny.Dangerously.1984.1080p.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://movieposterframes.com/cdn/shop/files/Comedy_3_Silver_a73f4716-1ea7-4149-b7f5-c9472caf1642_1445x.jpg?v=1753899877",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "The Three Stooges (2012)",
    src: "https://archive.org/download/the-three-stooges-2012_202611/The%20Three%20Stooges%20%282012%29.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://cdn11.bigcommerce.com/s-ydriczk/images/stencil/1500x1500/products/86725/86278/the_three_stooges_quad_poster_buy_original_movie_posters_at_starstills__00387__75478.1394515527.jpg?c=2&imbypass=on",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Ferdinand (2018)",
    src: "https://archive.org/download/ferdinand-hong-kong-indonesian-korean-malaysian-taiwanese-thai-dvd-2018/Ferdinand%20%28Hong%20Kong%20%2B%20Indonesian%20%2B%20Korean%20%2B%20Malaysian%20%2B%20Taiwanese%20%2B%20Thai%20DVD%29%20%5B2018%5D.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://tickikids.ams3.cdn.digitaloceanspaces.com/z3.cache/gallery/activities/2286/icon_social_5aa51c24782de4.68480430.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Idiocracy Sidea",
    src: "https://archive.org/download/idiocracy-2006_202607/IDIOCRACY_SIDEA.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://i.ebayimg.com/images/g/cd0AAeSwBGxqZizR/s-l1600.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Castaway",
    src: "https://archive.org/download/51-ev-005-gcgl.-ac-uf-894-1000-ql-80/CASTAWAY.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://i.etsystatic.com/33352065/r/il/ce3a97/4422624713/il_fullxfull.4422624713_90ey.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Nim's Island (2008)",
    src: "https://archive.org/download/nims-island-2008-full-screen/Nim%27s%20Island%20%282008%29%20%28Full%20Screen%29.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://www.themoviedb.org/t/p/w1066_and_h600_bestv2/yXqNFTsp2P3fSkSQvs0vxkQF586.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Video Guru",
    src: "https://archive.org/download/20th-century-fox-home-entertainment_202603/Video.Guru_20260310_075646127.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://indianmoviereviews.com/og/guru-the-mentor-2026.png/",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Casper Meets Wendy (1998)",
    src: "https://archive.org/download/casper-meets-wendy-1998-full-movie-uk-dvd/Casper%20Meets%20Wendy%201998%20full%20movie.mp4.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://ntvb.tmsimg.com/assets/p23781_v_h10_aa.jpg?w=960&h=540",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "The Simpsons Movie (2007)",
    src: "https://archive.org/download/simpsons_20251202/The.Simpsons.Movie%5B2007%5DDvDrip.AC3%5BEng%5D-aXXo.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://c8.alamy.com/comp/2JTCY5K/homer-simpson-the-simpsons-movie-2007-2JTCY5K.jpg",
    subtitle: "https://archive.org/download/meet-the-robinsons-2007-1080p-blu-ray-yts.-mx/Meet%20The%20Robinsons%20%282007%29%20%5B1080p%5D/Meet.The.Robinsons.2007.1080p.BRrip.x264.YIFY.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Kidco (1984)",
    src: "https://archive.org/download/kidco-1984/Kidco%20%281984%29.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://cricketman2.com/wp-content/uploads/2026/04/Rajiv-Gandhi-International-Stadium-IPL-Stats-and-Records.webp",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: " Working Girl 1988 2",
    src: "https://archive.org/download/working-girl_202512/1988-2.%20Working%20Girl.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://filmartgallery.com/cdn/shop/files/Working-Girl-Vintage-Movie-Poster-Original_cbeb5bce_5000x.jpg?v=1741761350",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Drumline Www Libertyland Tv",
    src: "https://archive.org/download/drumline-www.libertyland.tv/Drumline--www.libertyland.tv.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://images.fanart.tv/bigpreview/drumline-63cc1cb81c906.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Bear Creek The Movie (2003)",
    src: "https://archive.org/download/bear-creek-the-movie-2003-widescreen-full-movie/Bear%20Creek%20The%20Movie%20%282003%29%20Widescreen%20Full%20Movie.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://i.ytimg.com/vi/AoLx6SFp1BU/maxresdefault.jpg?sqp=-oaymwEmCIAKENAF8quKqQMa8AEB-AH-CYAC0AWKAgwIABABGBIgYihyMA8=&rs=AOn4CLDjNTVvOs90qJC5rNbdIeYz0tct0w",
    subtitle: "https://archive.org/download/daredevil-2003_202511/Daredevil.2003.Directors.Cut.1080p.CEE.BluRay.AVC.DTS-HD.MA.5.1-FGT.CSDH.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Fergully ",
    src: "https://archive.org/download/fergully-16-x-9-1/FERGULLY_16X9_1.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://www.rendezvouscinema.com/cdn/shop/products/ferngully-tha-last-rainforest-italian-locandina-poster-tim-curry-1993-889650.jpg?v=1744027515&width=1946",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Silent Partner",
    src: "https://archive.org/download/silent-partner/SILENT_PARTNER.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://is5-ssl.mzstatic.com/image/thumb/0eKf4AxScb9eOUKVbOeWYg/1600x900.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Rio 2",
    src: "https://archive.org/download/rio-2-2014-uk-dvd-iso_202509/RIO_2.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://toystorepakistan.pk/wp-content/uploads/2020/09/81-qoV75hqL._AC_SL1500_.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Ice Age 3",
    src: "https://ia601803.us.archive.org/26/items/ice-age-3_202608/ICE_AGE_3.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://m.media-amazon.com/images/I/61dxZovrJrL._AC_SL1200_.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Titan Ae",
    src: "https://archive.org/download/titan-ae/TITAN%20AE.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://pastposters.com/cdn/shop/files/titan-ae-cinema-quad-movie-poster-_teaser-1.jpg?v=1730173528",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Meet The Robinsons (2007)",
    src: "https://archive.org/download/meet-the-robinsons-2007-1080p-blu-ray-yts.-mx/Meet%20The%20Robinsons%20%282007%29%20%5B1080p%5D/Meet.The.Robinsons.2007.1080p.BRrip.x264.YIFY.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://m.media-amazon.com/images/M/MV5BYjFkY2YwMzItMmQ5Ni00MzFhLWFmNjUtMzY0MmJmMWJhM2IzXkEyXkFqcGc@._V1_.jpg",
    subtitle: "https://archive.org/download/meet-the-robinsons-2007-1080p-blu-ray-yts.-mx/Meet%20The%20Robinsons%20%282007%29%20%5B1080p%5D/Meet.The.Robinsons.2007.1080p.BRrip.x264.YIFY.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Garfieldthemovie",
    src: "https://dn710106.ca.archive.org/0/items/garfieldthemovie_202503/GARFIELDTHEMOVIE.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://images.squarespace-cdn.com/content/v1/5efce5920d28887981c5bd9b/1711568963608-M49BTUWYLZ8Q0X0MPLD6/The+Garfield+Movie+Poster+-+Samuel+L.+Jackson.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Thumbelina ",
    src: "https://archive.org/download/thumbelina-4-x-3-1/THUMBELINA16X9_1.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://pastposters.com/cdn/shop/files/thumbelina-cinema-quad-movie-poster-_2_BR.jpg?v=1730269433",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "The Onion Movie (2008)",
    src: "https://archive.org/download/the.-onion.-movie.-2008.1080p/The.Onion.Movie.2008.1080p.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/i/d75398b5-c0cb-4d68-9704-f09228118ed5/dh4aqde-4a032ebe-7cd0-45f9-a0fc-1757e8e2e40e.png/v1/fill/w_512,h_512/the_onion_movie_folder_icon_by_dirt290x_dh4aqde-fullview.png",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Rookie Of The Year (1993)",
    src: "https://archive.org/download/rookie-of-the-year-1993/Rookie%20Of%20The%20Year%20%281993%29.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://www.themoviedb.org/t/p/w1280/e6qbLFGDuAKKq2CNLBrIwARc4gQ.png",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Monte Carlo (2011)",
    src: "https://archive.org/download/monte-carlo-2011/Monte%20Carlo%20%282011%29.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://ntvb.tmsimg.com/assets/p8238161_v_h11_ag.jpg?w=960&h=540",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Ramona And Beezus (2010)",
    src: "https://archive.org/download/ramona-and-beezus-2010/Ramona%20and%20Beezus%20%282010%29.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://images.plex.tv/photo?size=large-1280&url=https://metadata-static.plex.tv/3/gracenote/39e88c9a16de4a6afa13c48916cd8410.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Logan",
    src: "https://archive.org/download/logan_202409/Logan.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://mir-s3-cdn-cf.behance.net/project_modules/2800_opt_1/6f1c4d60039393.5a395204c3254.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Daredevil (2003)",
    src: "https://archive.org/download/daredevil-2003_202511/Daredevil%20%282003%29.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://www.cinemapostergallery.co.uk/wp-content/uploads/2022/06/Daredevil-2003-Original-US-One-Sheet-Poster-in-Room.jpg",
    subtitle: "https://archive.org/download/daredevil-2003_202511/Daredevil.2003.Directors.Cut.1080p.CEE.BluRay.AVC.DTS-HD.MA.5.1-FGT.CSDH.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "02 Demetrius And The Gladiators (1954)",
    src: "https://dn721605.ca.archive.org/0/items/02-demetrius-and-the-gladiators-1954-hd/02%20Demetrius%20and%20the%20Gladiators%20%281954%29%20HD.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://i0.wp.com/www.rarefilmposters.com/wp-content/uploads/DEMETRIUS-AND-THE-GLADIATORS-TA.jpg?fit=1600,1052&ssl=1",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "01 The Robe",
    src: "https://archive.org/download/02-demetrius-and-the-gladiators-1954-hd/01%20The%20Robe.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://pastposters.com/cdn/shop/files/robe-cinema-quad-movie-poster-_1_TL.jpg?v=1746715872&width=1445",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Titan",
    src: "https://archive.org/download/titan_202509/TITAN.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://thumbs.worthpoint.com/zoom/images1/1/0622/25/teen-titans-movies-movie-poster_1_07156952aa1338036d79f4f719fb00bf.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Ghostbusters (1984)",
    src: "https://archive.org/download/ghostbusters.-1984.-unrated.-mega.-720p.-blu-ray.x-264.-dual-lat.-yify/Ghostbusters.1984.UNRATED.MEGA.720p.BluRay.x264.Dual-lat.YIFY.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://www.vintagemovieposters.co.uk/wp-content/uploads/2024/12/IMG_7355-scaled.jpeg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "The Pacifier (2005)",
    src: "https://archive.org/download/the.-pacifier.-2005.720p.-blu-ray.x-264-yts.-ag/The.Pacifier.2005.720p.BluRay.x264-%5BYTS.AG%5D.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://militarygogglebox.com/wp-content/uploads/2020/06/the-pacifier-film-2005-action-comedy-drama-2.png",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "The Last Witch Hunter (2015)",
    src: "https://archive.org/download/the.-last.-witch.-hunter.-2015.720p.-blu-ray.x-264-yts.-ag/The.Last.Witch.Hunter.2015.720p.BluRay.x264-%5BYTS.AG%5D.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://film-book.com/wp-content/uploads/2015/07/vin-diesel-the-last-witch-hunter-01-600x350.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Mulholland Dr Disc01",
    src: "https://archive.org/download/mulholland-dr-disc-02/MULHOLLAND_DR_DISC01.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://cdn.posteritati.com/posters/000/000/069/183/mulholland-drive-md-web.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Labyrinth1986",
    src: "https://dn721801.ca.archive.org/0/items/Popcornarchive-labyrinth1986/Popcornarchive-labyrinth1986.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://opennav.com/images/ogimage.png",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Tombstone (1993)",
    src: "https://archive.org/download/tombstone.-1993.1080p.-br-rip.x-264.-yify/Tombstone.1993.1080p.BrRip.x264.YIFY.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://www.comingsoon.net/wp-content/uploads/sites/3/2023/12/Tombstone-1993.jpg?resize=1200,630",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Ronin (1998)",
    src: "https://archive.org/download/my-mpg-pack/Ronin%20%5B1998%5D.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://i.ebayimg.com/images/g/bnAAAOSwPahm01rg/s-l1600.jpg",
    subtitle: "https://archive.org/download/armageddon-1998-criterion-dvd-rip/Armageddon%20%281998%29%20Criterion%20DVD%20Rip%20%28Cropped%20H264%29.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "The Fugitive (1993)",
    src: "https://archive.org/download/the-fugitive-1993_202409/THE%20FUGITIVE%20%20%281993%29.ia.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://shatpod.com/movies/wp-content/uploads/The-Fugative-Movie-Poster-1993.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Point Break (1991)",
    src: "https://archive.org/download/point-break-1991_202507/Point%20Break%20%281991%29.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://postercollector.co.uk/site/posters/2017/11/point-break-1991-uk-quad-scaled.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Tango E Cash Os Vingadores (1989)",
    src: "https://archive.org/download/tango-e-cash-os-vingadores-1989_202406/Tango%20E%20Cash%20-%20Os%20Vingadores%20%281989%29.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://is1-ssl.mzstatic.com/image/thumb/5KbnJh9gy40KBwNOXMiSwg/1200x675.jpg",
    subtitle: "https://archive.org/download/tango-e-cash-os-vingadores-1989_202406/Tango%20E%20Cash%20-%20Os%20Vingadores%20%281989%29.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Red Heat",
    src: "https://archive.org/download/red-heat/Red%20Heat.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://moviemem.com/wp-content/uploads/2020/07/REDHEATBRITISHQUADws.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Running Man Vf Hd",
    src: "https://archive.org/download/running-man-vf-hd-720-p/Running%20Man%20VF%20HD%20720P.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://pastposters.com/cdn/shop/files/running-man-cinema-quad-movie-poster-_1.jpg?v=1730028289&width=1946",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Delta Force 1 Film Vf Rip",
    src: "https://archive.org/download/delta-force-1-film-vf-dvd-rip/Delta%20Force%201%20Film%20VF%20DVD%20Rip.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://truckcdn.cardekho.com/news/301528d08e.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Cobra (1986)",
    src: "https://archive.org/download/cobra-1986-1hr-27min/Cobra%20%281986%29%20-%201hr%2027min.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://thumbs.worthpoint.com/zoom/images1/1/0819/26/sylvester-stallone-cobra-movie-poster_1_cc8e72b3ab6ac882e0bd898dc03cf60b.jpg",
    subtitle: "https://archive.org/download/casino-royale-1967-online-subtitrat/Casino%20Royale%20%281967%29%20online%20subtitrat.zip/Casino.Royale.1967.720p.BRRip.x264.AAC-ETRG.Romanian.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "The Flamingo Kid (1984)",
    src: "https://archive.org/download/the-flamingo-kid-1984-dvd/The.Flamingo.Kid.1984.1080p.BluRay.x264-%5BYTS.AG%5D.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://hollywoodposters.com/wp-content/uploads/2019/01/FlamingoKidPk.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Rain Man (1988)",
    src: "https://archive.org/download/rain.-man.-1988.720p.x-264.-dd.-5.1-ni-x/Rain.Man.1988.720p.x264.DD.5.1-NiX.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://images.stockcake.com/public/e/f/6/ef6ba0ba-3980-4aab-a491-bf722f6c866b_large/rainy-window-scene-stockcake.jpg",
    subtitle: "https://archive.org/download/armageddon-1998-criterion-dvd-rip/Armageddon%20%281998%29%20Criterion%20DVD%20Rip%20%28Cropped%20H264%29.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Mad Max 2 The Road Warrior (1981)",
    src: "https://archive.org/download/mad-max-2-the-road-warrior-1981-mel-gibson/Mad%20Max%202%20%5BThe%20Road%20Warrior%5D%20%5B1981%5D%5BMel%20Gibson%5D/Mad%20Max%202%20%5BThe%20Road%20Warrior%5D%20%5B1981%5D%5BMel%20Gibson%5D.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://illustractiongallery.com/81406-large_default/mad-max-2-the-road-warrior-r2025-variant.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Mad Max 3 Beyond Thunderdome (1985)",
    src: "https://archive.org/download/mad-max-3-beyond-thunderdome-1985-mel-gibson/Mad%20Max%203%20%5BBeyond%20Thunderdome%5D%20%5B1985%5D%5BMel%20Gibson%5D/Mad%20Max%203%20%5BBeyond%20Thunderdome%5D%20%5B1985%5D%5BMel%20Gibson%5D.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://www.themoviedb.org/t/p/original/qlWeNnr4FoREFtdRjDiSLKM0BJW.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Kids Space Camp (1986)",
    src: "https://archive.org/download/kids-space-camp-1986-family-comedy/KIDS%20Space%20Camp%20%281986%20Family%2C%20Comedy%29.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://portal-images.azureedge.net/auctions-2024/srmu10177/images/366bb831-d79e-493c-864c-b12a00fa72a8.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Top Gun (1986)",
    src: "https://archive.org/download/top-gun-1986-3-d/Top%20Gun%201986%20-%203D.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_opt_1/07f341100529517.5f0b0ec6aa5e8.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Top Gun (1986)",
    src: "https://archive.org/download/top-gun-1986-part-1/Top%20Gun%201986%20Part%201.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://wallpapercave.com/wp/wp11592364.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Iron Eagle (1986)",
    src: "https://archive.org/download/iron-eagle-1986-720p/Iron%20Eagle%201986%20720p.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://m.media-amazon.com/images/M/MV5BNGE0ODgyOTEtYWQ4ZC00NDA4LWE0YWItY2I2ZmNjZjc0MGVmXkEyXkFqcGc@._V1_.jpg",
    subtitle: "https://archive.org/download/casino-royale-1967-online-subtitrat/Casino%20Royale%20%281967%29%20online%20subtitrat.zip/Casino.Royale.1967.720p.BRRip.x264.AAC-ETRG.Romanian.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Runaway Train",
    src: "https://ia601905.us.archive.org/19/items/runaway-train-arrow-video-2013-dvd/RUNAWAY%20TRAIN.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://dygtyjqp7pi0m.cloudfront.net/i/62483/50019802_1.jpg?v=8DBA02C26AAF380",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Sudden Impact (1983)",
    src: "https://archive.org/download/sudden-impact-1983-imdb/Sudden%20Impact%20%281983%29.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://dyn1.heritagestatic.com/lf?set=path[6/2/3/0/6230717]&call=url[file:product.chain]",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Dogs Of War, The John Irvin (1980)",
    src: "https://archive.org/download/dogs-of-war-the-john-irvin-1980/Dogs%20of%20War%2C%20The%20-John%20Irvin%20%281980%29.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://postercollector.co.uk/site/posters/2017/08/the-dogs-of-war-final-uk-quad-7.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Dr Strange (1978)",
    src: "https://archive.org/download/dr.-strange-1978-movie/Dr.%20Strange%20-%201978%20Movie.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://comic-watch.com/wp-content/uploads/2022/05/dr-strange-1978-fi-c.png",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Midnight Run (1988)",
    src: "https://archive.org/download/midnight_run/Midnight.Run.1988.REMASTERED.1080p.Moviesverse.org.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://www.mauvais-genres.com/27010-large_default/midnight-run-original-movie-poster-47x63-in-1988-martin-brest-robert-de-niro.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "LiquidProcessedUnit857denoting",
    src: "https://ia801904.us.archive.org/2/items/liquid-processed-unit-857denoting/LiquidProcessedUnit857denoting.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://mir-s3-cdn-cf.behance.net/project_modules/1400/91d3bf152078259.6317901f78d18.png",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "48 Hrs (1982)",
    src: "https://archive.org/download/48-hrs.-1982/48%20Hrs.%201982.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://alchemymarkets.com/wp-content/uploads/2025/02/Bearish-Harami-and-Bullish-Harami-Pattern-1536x1023.png",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "3 Project Eh The Gweilo Engish Dub Export Cut",
    src: "https://archive.org/download/project--howsitgoin-eh-hong-kong-and-export-cut/3.%20Project%20eh%20%28The%20Gweilo%20Engish%20Dub%20Export%20cut%29_.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://i.ytimg.com/vi/5VFzQ1eb_mw/maxresdefault.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "2 Project Eh Ii",
    src: "https://archive.org/download/project--howsitgoin-eh-hong-kong-and-export-cut/2.%20Project%20eh%20II.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://images.justwatch.com/backdrop/329804060/s640/project-a-ii.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "They Live (1988)",
    src: "https://archive.org/download/they.-live.-1988.-remastered.-1080p.-blu-ray.-h-264.-aac-rarbg_202605/They.Live.1988.REMASTERED.1080p.BluRay.H264.AAC-RARBG.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://www.film-nerd.com/wp-content/uploads/2018/11/They-Live-banner.png",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Escape From New York (1981)",
    src: "https://archive.org/download/escape-from-new-york-1981-john-carpenter-1080p/Escape.From.New.York.1981.1080p.BrRip.x264.BOKUTOX.YIFY.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "http://marqueeposter.com/wp-content/uploads/posters/87-escape-from-new-york-mac-10-style-italian-photobusta-1981/87-escape-from-new-york-mac-10-style-italian-photobusta-1981-02.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Batman (1989)",
    src: "https://archive.org/download/batman.-1989.1080p.-blu-ray.x-264.-yify_202612/Batman.1989.1080p.BluRay.x264.YIFY.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "http://static1.squarespace.com/static/61698f4150dd4e605cc38816/616990e73a100522aa2f1d0c/62f7cdda7ac85429a99a61cd/1670425692952/Batman+1989+Movie+Poster+Michael+Keaton+-+The+Tordoff+Gallery,+Harrogate+UK.jpg?format=1500w",
    subtitle: "https://archive.org/download/armageddon-1998-criterion-dvd-rip/Armageddon%20%281998%29%20Criterion%20DVD%20Rip%20%28Cropped%20H264%29.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Beetlejuice (1988)",
    src: "https://archive.org/download/beetlejuice-1988_202610/Beetlejuice%201988.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://thumbs.worthpoint.com/zoom/images2/1/1020/31/beetlejuice-movie-poster-original_1_4c891ae76926d42ad4be512bb249a8d6.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Dark Shadows",
    src: "https://archive.org/download/dark-shadows_202610/Dark%20Shadows.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://pastposters.com/cdn/shop/files/dark-shadows-cinema-quad-movie-poster-_1.jpg?v=1729997202&width=1946",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Never Cry Wolf Xvid Belos",
    src: "https://archive.org/download/never-cry-wolf-xvid-belos/Never%20Cry%20Wolf_xvid-belos.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://media.glamourmagazine.co.uk/photos/63e277deeeb41169a4f2d89d/16:9/w_2560,c_limit/PORN%20POWER%20070223%20KISS-NECK-new_SF.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "theNeverendingStory3",
    src: "https://dn710109.ca.archive.org/0/items/Popcornarchive-theNeverendingStory3/Popcornarchive-theNeverendingStory3.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://moviepostersgallery.com/wp-content/uploads/2018/10/Neverendingstory2.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "George Orwell (1984)",
    src: "https://archive.org/download/george-orwell-1984-full-movie/George%20Orwell%201984%20%5BFull%20Movie%5D.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://i.etsystatic.com/59204933/r/il/571070/6871389443/il_1080xN.6871389443_i4gn.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Above The Rim (1994)",
    src: "https://archive.org/download/above.-the.-rim.-1994.720p.-webrip.x-264-yts.-am/Above.The.Rim.1994.720p.WEBRip.x264-%5BYTS.AM%5D.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://www.blackartdepot.com/cdn/shop/files/above-the-rim-movie-poster-1994-ee7012-sq_1800x1800.jpg?v=1743255703",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "The Iron Claw (2023)",
    src: "https://archive.org/download/the.-iron.-claw.-2023.720p.-blu-ray.x-264.-aac-yts.-mx/The.Iron.Claw.2023.720p.BluRay.x264.AAC-%5BYTS.MX%5D.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://image.tmdb.org/t/p/original/4VBPycGVVv74JhbNE7vlXfpnxQA.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "The Ring (2002)",
    src: "https://archive.org/download/the.-ring.-2002.-repack.-1080p.-blu-ray.x-264.-aac-5.1-yts.-mx/The.Ring.2002.REPACK.1080p.BluRay.x264.AAC5.1-%5BYTS.MX%5D.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://i.ebayimg.com/images/g/pm0AAOSwFQ5mIb7J/s-l1600.jpg",
    subtitle: "https://archive.org/download/meet-the-robinsons-2007-1080p-blu-ray-yts.-mx/Meet%20The%20Robinsons%20%282007%29%20%5B1080p%5D/Meet.The.Robinsons.2007.1080p.BRrip.x264.YIFY.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Saw Directors Cut",
    src: "https://archive.org/download/saw-uncut-edition-dvd-iso/SAW_DIRECTORS_CUT.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://i.ebayimg.com/images/g/r-kAAOSwVfRn7k-U/s-l1600.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "The Colony (2013)",
    src: "https://archive.org/download/the-colony-2013-dvdrip-xvid-r/The%20Colony%202013%20Dvdrip%20Xvid%28R%29.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://www.dvd-covers.org/d/320799-2/The_Colony_2013_Custom_Cover.jpg",
    subtitle: "https://archive.org/download/logan_202409/Logan.2017.720p.BRRip.X264.AC3-EVO%5B1%5D.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Cruel Jaws A Bruno Mattei Film",
    src: "https://archive.org/download/cruel-jaws-a-bruno-mattei-film/Cruel%20Jaws%20%28A%20Bruno%20Mattei%20Film%29.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://www.grimoireofhorror.com/wp-content/uploads/2025/09/Cruel-Jaws-cover.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Mako The Jaws Of Death (1976)",
    src: "https://archive.org/download/mako.the.-jaws.of.-death.-1976.1080p.-blu-ray.-h-264.-aac-rarbg/Mako.the.Jaws.of.Death.1976.1080p.BluRay.H264.AAC-RARBG.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://www.tvinsider.com/wp-content/uploads/2024/07/mako-the-jaws-of-death-770x433.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Children Of The Corn (1984)",
    src: "https://archive.org/download/children.-of.-the.-corn.-1984/Children%20Of%20The%20Corn%20%281984%29/mp4/Children.Of.The.Corn.1984.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://www.picclickimg.com/g98AAOSwyvBmJZ7g/Stephen-King-s-Children-of-the-Corn-Original-UK.webp",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Thr3e",
    src: "https://archive.org/download/thr-3e-dvdrip/Thr3e%20dvdrip.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200/58ed1c120586775.60b4ec39295da.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "The Abandoned Xvid",
    src: "https://archive.org/download/the-abandoned-dvdrip.xvid/The%20Abandoned%20dvdrip.xvid.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://pixel-deep.com/media/68/img_lg_1@2x.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Isolated (2006)",
    src: "https://archive.org/download/isolated.-2006.dvdrip/Isolated.2006.dvdrip.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://scaresalon.com/wp-content/uploads/2023/04/screenshot-2023-04-01-172227.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "The Blob (1958)",
    src: "https://archive.org/download/the.-blob.-1958/The%20Blob%20%281958%29/mp4/The.Blob.1958.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://c1.staticflickr.com/8/7463/15486012104_2bb45ef4b6_o.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Beaks The Movie (1987)",
    src: "https://archive.org/download/beaks-the-movie-1987/Beaks_%20The%20Movie%20%281987%29.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://i.ytimg.com/vi/S0l785RLlp0/maxresdefault.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Deadwater Black Ops Divx",
    src: "https://archive.org/download/deadwater-black-ops-divx-dvdrip/Deadwater%28Black%20Ops%29%20divx%20dvdrip.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://cdn.fstatic.com/media/movies/covers/2019/08/282040_background.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Bear (2010)",
    src: "https://archive.org/download/bear-2010-dvdrip-ma/Bear%202010%20dvdrip%28MA%29.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://www.themoviedb.org/t/p/w1066_and_h600_bestv2/qG1C3GCQEHQcDgCay1hksczs0bN.jpg",
    subtitle: "https://archive.org/download/logan_202409/Logan.2017.720p.BRRip.X264.AC3-EVO%5B1%5D.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Prowl (2010)",
    src: "https://archive.org/download/prowl-2010-dvdrip/Prowl%202010%20dvdrip.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://www.filmvandaag.nl/api/og-image/movie/66981-prowl.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Town Creek (2009)",
    src: "https://archive.org/download/town-creek-2009-dvdrip/Town%20Creek%202009%20dvdrip.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://images.justwatch.com/backdrop/10091330/s640/la-masacre-de-town-creek.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "June (2015)",
    src: "https://archive.org/download/june-2015.-webdl-r/June%202015.WEBDL%28R%29.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://www.reellifewithjane.com/wp-content/uploads/2015/06/New-Movies-June-19-2015.jpg",
    subtitle: "https://archive.org/download/logan_202409/Logan.2017.720p.BRRip.X264.AC3-EVO%5B1%5D.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "The Curse Of King Tut\u00b4s Tomb (2007)",
    src: "https://archive.org/download/the-curse-of-king-tuts-tomb-2007/The%20Curse%20Of%20King%20Tut%C2%B4s%20Tomb%202007.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://images.fanart.tv/fanart/the-curse-of-king-tuts-tomb-5e7f697d9adfe.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Battleground (2011)",
    src: "https://archive.org/download/battleground.-2011.-dvdri-p.-xvi-d/Battleground.2011.DVDRiP.XViD.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://is1-ssl.mzstatic.com/image/thumb/Video/v4/0d/b2/d0/0db2d02a-d9f1-6462-fb44-b17c03d2477c/posterart_US.jpg/1200x675CA.TVA23C01.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Dark Nature (2009)",
    src: "https://archive.org/download/dark-nature-2009-brrip/Dark%20Nature%202009%20brrip.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://www.filmvandaag.nl/api/og-image/movie/65415-dark-nature.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Cherry Tree Lane (2010)",
    src: "https://archive.org/download/cherry-tree-lane-2010-dvdrip/Cherry%20Tree%20Lane%202010%20dvdrip.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://m.media-amazon.com/images/I/51DH0IDjdML.jpg_BO30,255,255,255_UF900,850_SR1910,1000,0,C_QL100_.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "The Watermen (2011)",
    src: "https://ia801800.us.archive.org/14/items/the.watermen.2011.dvdrip.xvid/the.watermen.2011.dvdrip.xvid.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://www.filmvandaag.nl/api/og-image/movie/75706-the-watermen.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "The Evil Woods (2007)",
    src: "https://archive.org/download/the-evil-woods-2007-dvdrip/The%20Evil%20Woods%202007%20dvdrip.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://www.filmvandaag.nl/api/og-image/movie/54659-the-evil-woods.jpg",
    subtitle: "https://archive.org/download/meet-the-robinsons-2007-1080p-blu-ray-yts.-mx/Meet%20The%20Robinsons%20%282007%29%20%5B1080p%5D/Meet.The.Robinsons.2007.1080p.BRrip.x264.YIFY.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Beneath The Darkness (2011)",
    src: "https://archive.org/download/beneath.the.-darkness.-2011.-dvdrip.-xvi-d-r/Beneath.the.Darkness.2011.DVDRip.XviD%20%28R%29.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://img.nowrunning.com/content/movie/2011/BeneaththeDarkness/bg.jpg",
    subtitle: "https://archive.org/download/meet-the-robinsons-2007-1080p-blu-ray-yts.-mx/Meet%20The%20Robinsons%20%282007%29%20%5B1080p%5D/Meet.The.Robinsons.2007.1080p.BRrip.x264.YIFY.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Walled In (2009)",
    src: "https://archive.org/download/walled-in-2009-dvdrip-xvid/Walled%20In%202009%20dvdrip-xvid.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://metadata-static.plex.tv/6/gracenote/6b15b30597e7baa9701a02bf0b384cd0.jpg",
    subtitle: "https://archive.org/download/daredevil-2003_202511/Daredevil.2003.Directors.Cut.1080p.CEE.BluRay.AVC.DTS-HD.MA.5.1-FGT.CSDH.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Hyenas (2011)",
    src: "https://archive.org/download/hyenas-2011-dvdrip-xvid/Hyenas%202011%20dvdrip-xvid.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://m.media-amazon.com/images/M/MV5BNjVhYTZiYWUtMjAyMS00MTNiLTg5MTktMDNhMGZmNzJjNGY2XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Deadtime Stories (1986)",
    src: "https://archive.org/download/deadtime-stories-1986/Deadtime%20Stories%20%281986%29.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://moviesfilmsandflix.com/wp-content/uploads/2016/03/untitledl.png",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "The Devils Hand (2014)",
    src: "https://archive.org/download/the-devils-hand-2014.-dvdrip.-xvi-d-r/The%20Devils%20hand%202014.DVDRip.XviD%20%28R%29.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://lh3.googleusercontent.com/-Chp5zRVTvgA/VJvVmEpvzYI/AAAAAAAAEkk/JaT0Kn1ZCDg/s1600/capture-20141225-161227.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Demon Hunter (2012)",
    src: "https://archive.org/download/demon-hunter-2012-bdrip-xvid/Demon%20Hunter%202012%20bdrip-xvid.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://mediaready.videoready.tv/tatasky/image/fetch/f_auto,fl_lossy,q_auto,w_926,h_462/https://li-img-cdn-lb.lionsgateplay.com/LionsgateIndia/THEDEMONHUNTERY2025MEN/THEDEMONHUNTERY2025MEN-lgi-landscape-poster-1920X1080-PSTL.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Ice Road Terror (2011)",
    src: "https://archive.org/download/ice-road-terror-2011/Ice%20Road%20Terror%202011.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://images.plex.tv/photo?size=large-1280&url=https://metadata-static.plex.tv/d/gracenote/d03f606740105b0b0963759f70fabb53.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Horror Express",
    src: "https://archive.org/download/horror_express_201508/horror_express.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://m.media-amazon.com/images/M/MV5BZDljZTYxNzAtYTFkYS00ZDk2LWI5YWEtYmU4YjNlM2JkMWRkXkEyXkFqcGc@._V1_.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "iHusk (2010)",
    src: "https://archive.org/download/i-husk-2010-dvdrip.xvid/iHusk%202010%20dvdrip.xvid.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://dvdcover.com/wp-content/uploads/Husk_2011_R2-front-www.GetCovers.net_-700x468.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Wilderness (2006)",
    src: "https://archive.org/download/wilderness.-2006.-dvdrip.-xvi-d/Wilderness.2006.DVDRip.XviD.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://images.plex.tv/photo?size=large-1280&url=https://metadata-static.plex.tv/6/gracenote/66ffae2a7448726dc529a6932f3e839f.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Nymph (2014)",
    src: "https://archive.org/download/nymph.-2014.-bdrip-r/Nymph.2014.BDRip%28R%29.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://ourplanetburke.com/wp-content/uploads/2015/03/nymph1-e1425401430743.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Eyeborgs (2009)",
    src: "https://archive.org/download/eyeborgs-2009-dvdrip/Eyeborgs%202009%20dvdrip.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://www.saffarazzi.com/wp-content/uploads/2026/12/homemade-ice-cream-cone-recipe.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Razortooth",
    src: "https://archive.org/download/razortooth-dvdrip/Razortooth%20dvdrip.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://www.filmvandaag.nl/api/og-image/movie/60781-razortooth.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Contracted (2013)",
    src: "https://ia802805.us.archive.org/14/items/contracted-2013-hdrip-xvi-d-r/Contracted%20%5B2013%5D%20HDRip%20XViD%28R%2B%29.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://www.filmvandaag.nl/api/og-image/movie/94049-contracted.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Final Storm (2010)",
    src: "https://archive.org/download/final.-storm.-2010.-dvdri-p.-xvi-d.-ac-3-legi-0-n/Final.Storm.2010.DVDRiP.XViD.AC3-LEGi0N.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://media.themoviedb.org/t/p/w780/sw4CcofJ8MoA5s1lV1WSyryiFhu.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Mum & Dad (2009)",
    src: "https://archive.org/download/mum-dad-2009-dvdrip-r/Mum%20%26%20Dad%202009%20dvdrip%20%28R%29.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://masterimages.moviepostershop.com/mum-and-dad-movie-poster-2008-1020488889.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Night Of The Scarecrow (1995)",
    src: "https://archive.org/download/night-of-the-scarecrow-1995/Night%20of%20the%20Scarecrow%201995.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://www.filmvandaag.nl/api/og-image/movie/30625-night-of-the-scarecrow.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Infection \u611f\u67d3 Full Movie Japanese Horror Film 360p",
    src: "https://archive.org/download/infection-2004/Infection%20%E6%84%9F%E6%9F%93%20full%20movie%20Japanese%20Horror%20Film_360p.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://static0.moviewebimages.com/wordpress/wp-content/uploads/2023/07/mov_infection.jpg?q=50&fit=crop&w=825&dpr=1.5",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Creatures The World Forgot",
    src: "https://dn720405.ca.archive.org/0/items/creatures-the-world-forgot/Creatures%20the%20World%20Forgot.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://i.ebayimg.com/images/g/YoEAAOSwy3dlUX5n/s-l1600.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "The Witchmaker (1969)",
    src: "https://archive.org/download/the-witchmaker-1969/The%20Witchmaker%201969.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://galacticjourney.org/wp-content/uploads/2024/04/690428posters.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Dark Tales Of Japan",
    src: "https://archive.org/download/dark-tales-of-japan/Dark%20Tales%20of%20Japan.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://globalcinema.kadokawa.co.jp/media/004/202504/Dark_Tales_1.jpg?v=20250411181818",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Dr Jekyll & Sister Hyde (1971)",
    src: "https://archive.org/download/dr.-jekyll-sister-hyde-1971/Dr.%20Jekyll%20%26%20Sister%20Hyde%201971.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://www.picclickimg.com/jbgAAOSwrj9dyEjt/DR-JEKYLL-AND-SISTER-HYDE-1971-original-UK.webp",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Unrest",
    src: "https://archive.org/download/unrest-dvdrip/Unrest%20dvdrip.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://www.filmvandaag.nl/api/og-image/movie/45036-unrest.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Men Behind The Sun (1988)",
    src: "https://archive.org/download/men-behind-the-sun-1988-hd-english-dubbed/Men%20Behind%20the%20Sun%20%281988%29%20HD%2C%20english%20dubbed.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://cityonfire.com/wp-content/uploads/2020/03/Men-Behind-the-Sun.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "The Town That Dreaded Sundown (1976)",
    src: "https://archive.org/download/the-town-that-dreaded-sundown-1976_202406/The%20Town%20That%20Dreaded%20Sundown%201976.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://fiu-original.b-cdn.net/fontsinuse.com/use-images/99/99573/99573.jpeg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "The Snow Woman (1968)",
    src: "https://archive.org/download/the.-snow.-woman.-1968/The%20Snow%20Woman%20%281968%29/mp4/The.Snow.Woman.1968.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://image.tmdb.org/t/p/original/8YZCwC0J0EJD5R1dqBEcwsFDvCw.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Destroy All Monsters Aip Version Red Menace Reconstruction V2 0",
    src: "https://archive.org/download/DestroyAllMonstersRedMenace/Destroy%20All%20Monsters%20%28AIP%20Version%29%20-%20Red%20Menace%20Reconstruction%20v2.0.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://64.media.tumblr.com/c6603f2f72c6af61ca95a7abcfc73f9a/tumblr_inline_org4oixgGh1skhyfu_500.png",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "The Oblong Box (1969)",
    src: "https://archive.org/download/the-oblong-box-1969/The%20Oblong%20Box%20-%201969/The%20Oblong%20Box%20-%201969.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://thumbs.worthpoint.com/zoom/images2/1/0818/23/original-movie-poster-vintage-1969_1_f26af359e5261a80320310c055d86749.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "The Angry Red Planet (1959)",
    src: "https://archive.org/download/the.angry.red.planet.1959/The%20Angry%20Red%20Planet%20%281959%29/mp4/the.angry.red.planet.1959.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://thumbs.worthpoint.com/zoom/images1/1/0519/24/angry-red-planet-original-1959-poster_1_869d30872c90b97054a7312422d463e7.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Breadcrumbs (2011)",
    src: "https://archive.org/download/breadcrumbs-2011-dvd-rip/Breadcrumbs%202011%20DvdRip.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://horrornews.net/wp-content/uploads/2010/12/BreadCrumbs_Poster-612x330.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Witchfinder General (1968)",
    src: "https://archive.org/download/witchfinder-general-1968/Witchfinder%20General%20-%201968/Witchfinder%20General%20-%201968.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://stevealdous.co.uk/wp-content/uploads/2024/05/Witchfinder-General.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Red Dragon (2002)",
    src: "https://archive.org/download/red.-dragon.-2002.720p.-brrip.x-264.-yify/Red.Dragon.2002.720p.BRrip.x264.YIFY.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://i1.wp.com/moviesandmania.com/wp-content/uploads/2015/04/red-dragon-international-posters-red-dragon-2002-26616893-1000-752.jpg?ssl=1",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Hardware (1990)",
    src: "https://archive.org/download/hardware.-1990.1080p/Hardware.1990.1080p.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://www.mauvais-genres.com/46047-large_default/hardware-affiche-de-cinema-120x160-cm-1990-dylan-mcdermott-richard-stanley.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Rise Of The Planet Of The Apes (2011)",
    src: "https://archive.org/download/rise.of.the.-planet.of.the.-apes.-2011.1080p.-blu-ray.x-264.ano-xmous/Rise.of.the.Planet.of.the.Apes.2011.1080p.BluRay.x264.anoXmous_.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://static.cinemagia.ro/img/db/movie/48/71/02/rise-of-the-planet-of-the-apes-439429l.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Der Wilde Haufen Von Navarone (1978)",
    src: "https://archive.org/download/der-wilde-haufen-von-navarone-1978/Der%20wilde%20Haufen%20von%20Navarone%201978.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://gfx.videobuster.de/archive/v/cRj_BEieWE4XVA1PLfnm6xAcj1jd6wwMHiU9jAmeD1iRDNadlpDMWpZUUJFTFRFdVkyUnVabXhwZUFkamJHbHdjeTlRWldOUVNHYzViMnhsV25KTGRqUXRaalJmWDNsbkwzQjFZbXhwWXn4YjJRd3B5OXlNR00xWjNacmRIQjNkQy1BZFcxaUxUQTVMbXB3Wnc.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Force 10 From Navarone",
    src: "https://archive.org/download/force-10-from-navarone_202609/Force%2010%20From%20Navarone.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://m.media-amazon.com/images/M/MV5BMTFkMmM2M2QtYzU4Mi00NTA0LTk3ODQtNjUxNDlmOTdhOWZmXkEyXkFqcGc@._V1_.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "E T l'Extra Terrestre (1982)",
    src: "https://archive.org/download/e.-t.-l-extra-terrestre-1982/E.T.%20l%27Extra-Terrestre%20%281982%29.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://www.mauvais-genres.com/24116-large_default/et-the-extra-terrestrial-original-movie-poster-15x21-in-1982-steven-spielberg-dee-wallace.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "The Shape Of Things To Come (1979)",
    src: "https://archive.org/download/Hg-wells-the-shape-of-things-to-come-1979/The%20Shape%20of%20Things%20to%20Come%201979.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://image.tmdb.org/t/p/original/jXRBwquKePDA15c3JFhqFFYY3FX.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Conan+the+destroyer",
    src: "https://archive.org/download/PG-movie-dump/conan+the+destroyer.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://www.cinemasterpieces.com/cdn/shop/files/7db9d7b8-ce88-46aa-bf5c-a6bb9d459544.jpg?v=1782347317",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "V\u00f6r\u00f6s+Szonja+ (1985)",
    src: "https://archive.org/download/my-mp4-pack/V%C3%B6r%C3%B6s+Szonja+%5B1985%5D+Red+Sonja.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://videa.stb.hu/FWSpQUmcrk2CtNI7.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Highlander Vf Hd",
    src: "https://archive.org/download/highlander-vf-hd-720-p/Highlander%20VF%20HD%20720P.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://i5.walmartimages.com/seo/HIGHLANDER-11x17-Framed-Movie-Poster_a2bf5dac-0fb8-4209-beb9-6bfdacea563b.d067c4ebdf7b825c7cb6f3cf104bb33f.jpeg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Mongol+ (2007)",
    src: "https://archive.org/download/my-mp4-pack/Mongol+%5B2007%5D.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://helloartsy.com/wp-content/uploads/kids/animals/how-to-draw-a-lion/how-to-draw-a-lion-step-9.jpg",
    subtitle: "https://archive.org/download/logan_202409/Logan.2017.720p.BRRip.X264.AC3-EVO%5B1%5D.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "One Million Years Bc (1966)",
    src: "https://archive.org/download/one-million-years-bc-1966_202010/One%20Million%20Years%20BC%20%281966%29.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://media-cache.cinematerial.com/p/500x/8nmvny85/one-million-years-bc-mexican-movie-poster.jpg?v=1566327899",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Down With Love (2003)",
    src: "https://archive.org/download/down.-with.-love.-2003/Down.With.Love.2003.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://cloud.filmfed.com/movies/images/l_7ff71b97-4716-49a9-aeac-1240b71f144c.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Sexy Beast (2000)",
    src: "https://archive.org/download/sexy.-beast.-2000/Sexy.Beast.2000.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://goauctionexcalibur.blob.core.windows.net/stock/45918-0-medium.jpg?v=63874450815330",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Absolute Beginners (1986)",
    src: "https://ia601505.us.archive.org/23/items/absolute-beginners-1986/Absolute%20Beginners%20%281986%29.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://cdn.posteritati.com/posters/000/000/043/371/absolute-beginners-md-web.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Kill+Bill+Volume+01+2003+Movie",
    src: "https://archive.org/download/quentin-tarantino-kill-bill-movies-collection/Kill+Bill+Volume+01+2003+Movie.mkv",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://98types.co.uk/cdn/shop/files/modern-minimal-movies98-types-studiokill-bill-vol-1-2003-movie-poster-8002120.png?v=1775241684&width=1445",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Kill+Bill+Volume+02+2004+Movie",
    src: "https://archive.org/download/quentin-tarantino-kill-bill-movies-collection/Kill+Bill+Volume+02+2004+Movie.mkv",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://thumbs.worthpoint.com/zoom/images1/1/0321/09/kill-bill-vol-original-movie-poster_1_e833ee60f7c3db5a0a2224711aac9115.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Quentin+Tarantino+Kill+Bill+The+Whole+Bloody+Affair,+2025+Movie",
    src: "https://archive.org/download/quentin-tarantino-kill-bill-movies-collection/Quentin+Tarantino+Kill+Bill+The+Whole+Bloody+Affair%2C+2025+Movie.mkv",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "http://georgekelley.org/wp-content/uploads/2025/12/KILL-BILL-THE-WHOLE-BLOODY-AFFAIR-1024x675.webp",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "True Romance",
    src: "https://archive.org/download/true-romance-quentin-tarantino-cut/True%20Romance.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://www.vintagemovieposters.co.uk/wp-content/uploads/2023/10/IMG_5645-scaled.jpeg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "True Romance",
    src: "https://dn720407.ca.archive.org/0/items/true-romance-quentin-tarantino-cut/True%20Romance.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://www.vintagemovieposters.co.uk/wp-content/uploads/2023/10/IMG_5645-scaled.jpeg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Once Upon A Time In Hollywood D1 T00",
    src: "https://archive.org/download/once-upon-a-time...-in-hollywood-d-1-t-00/Once%20Upon%20a%20Time...%20in%20Hollywood-D1_t00.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://wallpapers.com/images/hd/hollywood-background-yiul3bt5w9xkxwg9.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "B1 T00",
    src: "https://archive.org/download/b-1-t-00_20261020/B1_t00.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://japanmovieposter.com/cdn/shop/files/back-to-the-future-1985-original-japanese-b1-poster-vintage-posters-480.jpg?v=1774507834&width=1100",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Inglourious Basterds (2009)",
    src: "https://archive.org/download/inglourious-basterds-2009_202605/Inglourious%20Basterds%20%282009%29.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://www.moviepostersgallery.com/wp-content/uploads/2025/10/Inglouriousbasterds18.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Django Unchained (2012)",
    src: "https://archive.org/download/django-unchained-2012_202605/Django%20Unchained%20%282012%29.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://movieposterframes.com/cdn/shop/files/Western_3_White_9c922bee-c9f8-4243-8da6-7d2ac91de9ab_1445x.jpg?v=1753900076",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Hateful Eight, The",
    src: "https://archive.org/download/hateful-eight-the/Hateful%20Eight%2C%20The.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://i5.walmartimages.com/seo/The-Hateful-Eight-Classic-Movie-Poster-Print-Photo-Art-Painting-Canvas-Poster-Home-Decorative-Bedroom-Modern-Decor-Posters-Gifts-16x24inch-40x60cm_5e753d41-3b19-4b3b-8373-387deea26f3e.5d41b7650987d4de32c18b7a69576b03.jpeg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "True Romance (1993)",
    src: "https://archive.org/download/true-romance-1993_202510/True%20Romance%20%281993%29.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://www.vintagemovieposters.co.uk/wp-content/uploads/2023/10/IMG_5645-scaled.jpeg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Inglourious Basterds (2009)",
    src: "https://archive.org/download/inglourious-basterds-2009_202605/Inglourious%20Basterds%20%282009%29.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://pictures.abebooks.com/inventory/32232900506.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Too Many Ways To Be No 1 (1997)",
    src: "https://archive.org/download/too-many-ways-to-be-no.-1-1997/Too%20Many%20Ways%20to%20Be%20No.%201%20%281997%29.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "http://lovehkfilm.com/reviews/ab3219/too_many_ways_a.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "The 36th Chamber Of Shaolin (1978)",
    src: "https://archive.org/download/the-36th-chamber-of-shaolin-1978/The%2036th%20Chamber%20Of%20Shaolin%20%281978%29.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://images.citiesbox.com/poster9/the-36th-chamber-of-shaolin-1978-ds03-0.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Blind Woman's Curse Teruo Ishii (1970)",
    src: "https://archive.org/download/blind-womans-curse-teruo-ishii-1970/Blind%20Woman%27s%20Curse%20-Teruo%20Ishii%20%281970%29.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://image.tmdb.org/t/p/original/kkczj3frNobEFbl45PD1qu9je51.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Grindhouse (2007)",
    src: "https://archive.org/download/double-feature-2007/Grindhouse.2007.1080p.BluRay.x264.AAC5.1-%5BYTS.MX%5D.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://wallpaperaccess.com/full/25799335.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "SleepWithMe",
    src: "https://dn800303.us.archive.org/0/items/sleep-with-me/SleepWithMe.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://m.media-amazon.com/images/I/51UcbQbUvDL.jpg_BO30,255,255,255_UF900,850_SR1910,1000,0,C_QL100_.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Red Cliff Part 01",
    src: "https://archive.org/download/red-cliff-part-01/Red%20Cliff%20Part%2001.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "http://www.horscircuits.com/boutique/client/cache/produit/250_____hc714_1456.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Red Cliff Ii",
    src: "https://archive.org/download/red-cliff-ii/Red%20Cliff%20II.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://images.citiesbox.com/poster6/red-cliff-ii-2009-ds09-0.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Valiant",
    src: "https://archive.org/download/valiant-2005-uk-dvd-iso_202509/VALIANT.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://pastposters.com/cdn/shop/files/valiant-cinema-quad-movie-poster-_3.jpg?v=1730154494&width=1445",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Fritz The Cat",
    src: "https://archive.org/download/fritz-the-cat_202512/Fritz%20the%20Cat.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://dvdcover.com/wp-content/uploads/2023/06/2023-06-17_648dcb5fb444a_FritztheCatBluray-1972-700x387.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Liar Liar Title1",
    src: "https://archive.org/download/liar-liar.-title-1_202407/LIAR_LIAR.Title1.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://ntvb.tmsimg.com/assets/p19140_v_h8_ae.jpg?w=960&h=540",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "1 +Supercop+ Police+Story+3 +\u8b66\u5bdf\u6545\u4e8b\uff13\u8d85\u7d1a\u8b66\u5bdf+ Dubbed+export+cut",
    src: "https://archive.org/download/supercop-police-story-3--dubbed-subtitled-hong-kong/1.+Supercop+(Police+Story+3)+%E8%AD%A6%E5%AF%9F%E6%95%85%E4%BA%8B%EF%BC%93%E8%B6%85%E7%B4%9A%E8%AD%A6%E5%AF%9F+(DUBBED+EXPORT+CUT).mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://gbaike-image.cdn.bcebos.com/7af40ad162d9f2d3572cf9d58cb59d13632762d066cd/7af40ad162d9f2d3572cf9d58cb59d13632762d066cd_url?x-bce-process=image/format,f_auto/resize,m_lfit,w_400,limit_1",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "1 +Yuen+Woo+Ping's+Iron+Monkey+ Subtitled+English",
    src: "https://archive.org/download/yuen-woo-pings-iron-monkey/1.+Yuen+Woo+Ping's+Iron+Monkey+%5BSubtitled+English%5D.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://themindreels.com/wp-content/uploads/2013/08/iron-monkey-1993_80161371626603.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "2 +King+Boxer+ The+5+Fingers+Of+Death +remastered",
    src: "https://archive.org/download/5-fingers-of-death-king-boxer-not-remastered-remastered/2.+King+Boxer+(The+5+Fingers+Of+Death)+remastered.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://www.hirescovers.net/gallery/albums/userpics/13565/normal_King_Boxer_miang.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "2 +The+Bodyguard+ (1973)",
    src: "https://archive.org/download/the-bodyguard-chiba/2.+The+Bodyguard+(1973)+(Subtitled).mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://static.vecteezy.com/system/resources/previews/011/287/861/original/golden-number-2-png.png",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Police Academy (1984)",
    src: "https://archive.org/download/Police_Academy_-_1984/Police%20Academy%201984%20720p%20BrRip%20x264%20YIFY.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://images.moneycontrol.com/static-mcnews/2026/12/20261212114050_Angelina-Jolie-in-Mumbai.png?impolicy=website&width=770&height=431",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Day+of+the+Jackal,+The+1973",
    src: "https://archive.org/download/dads-army-1500-kbits/Day+of+the+Jackal%2C+The+1973.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://www.vintagemovieposters.co.uk/wp-content/uploads/2016/04/IMG_1419.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "The Jackal (1997)",
    src: "https://archive.org/download/the-jackal-1997_202608/The_Jackal_1997.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://ntvb.tmsimg.com/assets/p20158_v_h8_ah.jpg?w=1280&h=720",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "The Beekeeper (2024)",
    src: "https://archive.org/download/movies-zipped/The+Beekeeper.2024.720p.AMZN.WEBRip.800MB.x264-GalaxyRG%5BTGx%5D.action.thriller.Jason+Statham/The.Beekeeper.2024.720p.AMZN.WEBRip.800MB.x264-GalaxyRG.mkv",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://4kwallpapers.com/images/wallpapers/the-beekeeper-2024-2560x1440-14022.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "The Gorgon (1964)",
    src: "https://archive.org/download/the.-gorgon.-1964/The%20Gorgon%20%281964%29/mp4/The.Gorgon.1964.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://i.ebayimg.com/images/g/~BoAAOSw7KFm6v-B/s-l1600.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Antichrist (2009)",
    src: "https://archive.org/download/life-changing-movies-rated-r-18-x-rated/Antichrist%20%282009%29%20foreign%20subtitles.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://98types.co.uk/cdn/shop/files/modern-minimal-movies98typesantichrist-films-posters-7720187.png?v=1774866268&width=1946",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Masque Of The Red Death",
    src: "https://archive.org/download/masque-of-the-red-death/Masque%20of%20the%20Red%20Death.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://wallpapers.com/images/hd/the-masque-of-the-red-death-poster-bvgzst3prh6t1yg2.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "The Fall Of The House Of Usher",
    src: "https://archive.org/download/the-fall-of-the-house-of-usher/The%20Fall%20of%20the%20House%20of%20Usher.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://static0.moviewebimages.com/wordpress/wp-content/uploads/2022/08/House-of-Usher.jpg?q=50&fit=crop&w=825&dpr=1.5",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "The Haunted Palace",
    src: "https://archive.org/download/the-haunted-palace/The%20Haunted%20Palace.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://www.classicsonpoint.com/wp-content/uploads/2025/11/Brick2-01396430_poster_w780.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Heads Of State (2025)",
    src: "https://archive.org/download/movies-zipped/heads.of.state.2025..action.comedy.John+Cena.Paddy+Considine.480p.web.x264.mkv",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://vaguevisages.com/wp-content/uploads/2025/07/Heads-Of-State-Cast-Amazon-Every-Actor-Character.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Zoom+ Tim+Allen,+Courtney+Cox +2007 XviD",
    src: "https://archive.org/download/movies-zipped/Zoom+(Tim+Allen%2C+Courtney+Cox)+2007.XviD.avi",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://m.media-amazon.com/images/M/MV5BZTQ1NGU5MmItNDg5Yi00OTY5LTlmYjEtOWVmNjhkNGZkYjY5XkEyXkFqcGc@._V1_.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "MrPopper'sPenguins",
    src: "https://ia601500.us.archive.org/5/items/mr-poppers-penguins_202512/MrPopper%27sPenguins.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://media-cache.cinematerial.com/p/500x/xcw0zsbg/mr-poppers-penguins-swiss-movie-poster.jpg?v=1456724584",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Osnmpp",
    src: "https://archive.org/download/items_osn_mpp/osnmpp.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://phoenix.anghcdn.co/adminupload/RoundedLandingWebHeaderENmin_4208.jpg?width=1440",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Moby Dick (1956)",
    src: "https://archive.org/download/moby-dick.-1956/Moby%20Dick%20%281956%29/mp4/Moby%20Dick.1956.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://cdn.posteritati.com/posters/000/000/012/364/moby-dick-md-web.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "1970 (1970)",
    src: "https://archive.org/download/not_wuthering_heights_2026/%281970%29.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://www.picclickimg.com/Sh0AAOSw4lRg9X9j/Classic-70-s-Movie-Posters-70s-Film-Posters-High.webp",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Batman The Movie (1966)",
    src: "https://archive.org/download/batman.-the.-movie.-1966.i/Batman.The.Movie.1966.i.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://13thdimension.com/wp-content/uploads/2016/01/poster.png",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Batman (1966)",
    src: "https://archive.org/download/batman-1966_202112/Batman%20%281966%29%20%5BDVDrip%5D.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://cdn.posteritati.com/posters/000/000/067/125/batman-the-movie-md-web.jpg",
    subtitle: "https://archive.org/download/armageddon-1998-criterion-dvd-rip/Armageddon%20%281998%29%20Criterion%20DVD%20Rip%20%28Cropped%20H264%29.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "manB4t Ret0rn4n'$ Dual 3 5 Gb",
    src: "https://dn710202.ca.archive.org/0/items/man-b-4t-ret-0rn-4n-1080p-dual-3.5-gb/manB4t%20Ret0rn4n%27%24%201080p%20DUAL%203.5%20GB.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://img-s-msn-com.akamaized.net/tenant/amp/entityid/AA1Nl5B2.img?w=1280&h=720&m=4&q=45",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Batman Forever",
    src: "https://ia800106.us.archive.org/24/items/batman-forever_202611/batman%20forever.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "http://musicart.xboxlive.com/7/1a076d00-0000-0000-0000-000000000002/504/image.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Ace Ventura When Nature Calls",
    src: "https://archive.org/download/ace-ventura-when-nature-calls/Ace%20Ventura%20When%20Nature%20Calls.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://streamcoimg-a.akamaihd.net/000/137/5504/1375504-Banner-L2-2d761c3aed1be47152857da481d3a107.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Crazy+enough",
    src: "https://archive.org/download/PG-movie-dump/crazy+enough.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://is1-ssl.mzstatic.com/image/thumb/Video211/v4/6c/e4/76/6ce476f2-bed5-1182-a76e-256a23afeea3/WW-artwork-16-9.png/1200x675.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Major+Payne+ (1995)",
    src: "https://archive.org/download/PG-movie-dump/Major+Payne+%5B1995%5D+%5BDVDRip+XviD%5D+%5BMulti+Subs%5D+%5B1337x%5D-Dita496.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7a/MAJ_VS_LCDR.png/250px-MAJ_VS_LCDR.png",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Daddy+daughter+trip",
    src: "https://archive.org/download/PG-movie-dump/daddy+daughter+trip.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://images.fanart.tv/fanart/daddy-daughter-trip-6571e581e5e30.png",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Ernest+goes+to+jail",
    src: "https://archive.org/download/PG-movie-dump/ernest+goes+to+jail.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://screencaps.us/wp-content/uploads/2021/07/ernestjail-movie-screencaps.com--1536x858.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Get+smart+again",
    src: "https://archive.org/download/PG-movie-dump/get+smart+again.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://images.fanart.tv/fanart/get-smart-again-62e9b8ade33f6.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Killer+bean+forever",
    src: "https://archive.org/download/PG-movie-dump/killer+bean+forever.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://metadata-static.plex.tv/5/gracenote/5e0fdd5126309e74c9c8fb955a62c181.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Little+monsters",
    src: "https://archive.org/download/PG-movie-dump/little+monsters.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://static1.srcdn.com/wordpress/wp-content/uploads/2020/09/Little-Monsters-Poster.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "The+longshots",
    src: "https://archive.org/download/PG-movie-dump/the+longshots.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://i.ebayimg.com/images/g/BxwAAOSwwu1kR02V/s-l400.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "The+ron+clark+story",
    src: "https://archive.org/download/PG-movie-dump/the+ron+clark+story.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://i.pinimg.com/originals/c9/9d/4f/c99d4f847b8d0d2275f7b5ae3d699307.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "The+stupids",
    src: "https://archive.org/download/PG-movie-dump/the+stupids.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://is1-ssl.mzstatic.com/image/thumb/gL7-WK-_7NhhvibeTRDVCg/1200x675.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Mtv Partyzone (2025)",
    src: "https://archive.org/download/mtv-partyzone-2025.01.04/MTV%20Partyzone%202025.01.04.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/5298bac0-b8bf-4c80-af67-725c1272dbb0/dl54y3h-954fc37a-f9fb-44cd-b424-e2cba10da4e0.jpg/v1/fill/w_1192,h_670,q_70,strp/2025_movie_posters__7th_edition_by_thekingblader995_dl54y3h-pre.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7ImhlaWdodCI6Ijw9MTA4MCIsInBhdGgiOiIvZi81Mjk4YmFjMC1iOGJmLTRjODAtYWY2Ny03MjVjMTI3MmRiYjAvZGw1NHkzaC05NTRmYzM3YS1mOWZiLTQ0Y2QtYjQyNC1lMmNiYTEwZGE0ZTAuanBnIiwid2lkdGgiOiI8PTE5MjAifV1dLCJhdWQiOlsidXJuOnNlcnZpY2U6aW1hZ2Uub3BlcmF0aW9ucyJdfQ.VkFallv-3ZO5_KDPXLFovtoqjGVj_fZetFKaLfM4jFs",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "The Alchemy Of Spirit",
    src: "https://archive.org/download/the-alchemy-of-spirit/The%20Alchemy%20of%20Spirit.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://www.comingsoon.net/wp-content/uploads/sites/3/2024/02/MixCollage-19-Feb-2024-03-52-PM-2662.jpg?w=1024",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
 
  {
    title: "The Greatest Show On Earth (1952)",
    src: "https://archive.org/download/the-ten-commandments-1956-charlton-heston-yul-brynner-anne-baxter-edward-g.-robi/THE%20GREATEST%20SHOW%20ON%20EARTH%20-%201952%20-%20Betty%20Hutton%20Cornel%20Wilde%20Charlton%20Heston%20James%20Stewart%20Dorothy%20Lamour%20-%20Director%20and%20Producer%20Cecl%20B%20DeMille.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://cdn11.bigcommerce.com/s-yshlhd/images/stencil/1280x1280/products/23183/169682/thegreatestshowonearth_29382__70340.1617234050.jpg?c=2?imbypass=on",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:00", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "The Sound Of Music Movie",
    src: "https://archive.org/download/the-sound-of-music-movie/the-sound-of-music-movie.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://sfo3.digitaloceanspaces.com/images.koolteee/wp-content/uploads/2024/04/03170553/The-Sound-Of-Music-Movie-Poster-2.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:00", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "The Sound Of Music (1965)",
    src: "https://archive.org/download/the-sound-of-music-1965-1080p/The%20Sound%20of%20Music%20%281965%29%20%5B1080p%5D.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://gclh.zaptv.com/dfJ2nv-9uf4wpz0CviMN7mmYVl5WsFFSl5w_v_SpyWxNDuWeLqNxTRpN9ycifZanzuqv0KmPukloWadHK0LLg64=e365-w1200-h630-l75-v1-p",
    subtitle: "https://archive.org/download/the-omen-1976_202611/the%20omen%20%281976%29%20-%20english.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:00", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "100 Masterpiece",
    src: "https://dn800201.us.archive.org/0/items/100-masterpiece/100%20masterpiece.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://mir-s3-cdn-cf.behance.net/project_modules/fs/520c4a72680777.5bf7fc117b9f2.png",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:00", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "The Omen (1976)",
    src: "https://archive.org/download/the-omen-1976_202611/the%20omen%20%281976%29.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://dygtyjqp7pi0m.cloudfront.net/i/77879/59739863_1.jpg?v=8DEA01F3D694A90",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/the%20omen%20%281976%29%20-%20english.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:00", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Popcornarchive (2014)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/Popcornarchive-lava2014/Popcornarchive-lava2014.mp4",
    thumb: "https://aurorasginjoint.com/wp-content/uploads/2015/08/4.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Popcornarchive (2011)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/Popcornarchive-marsNeedsMoms2011FullMovie/Popcornarchive-marsNeedsMoms2011FullMovie.mp4",
    thumb: "https://archive.org/download/Popcornarchive-myMovie_1dc1k/Popcornarchive-myMovie_1dc1k.thumbs/Popcornarchive-myMovie_1dc1k_000062.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Popcornarchive (2012)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/Popcornarchive-thisMeansWar2012/Popcornarchive-thisMeansWar2012.mp4",
    thumb: "https://archive.org/download/Popcornarchive-myMovie_v0mdr/Popcornarchive-myMovie_v0mdr.thumbs/Popcornarchive-myMovie_v0mdr_000002.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Unforgiven (1992)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/unforgiven.-1992.1080p.-br-rip.x-264.-yify_202305/Unforgiven.1992.1080p.BrRip.x264.YIFY.mp4",
    thumb: "https://www.vintagemovieposters.co.uk/wp-content/uploads/2025/01/IMG_9078-scaled.jpeg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Popcornarchive (2006)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/Popcornarchive-borat2006/Popcornarchive-borat2006.mp4",
    thumb: "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/1b302966-37e9-407c-bcb1-734ab28f6bc6/dgssa9p-1aa21df5-5f9e-4c05-8680-318aeb676f20.png/v1/fill/w_1280,h_720,q_80,strp/best_of_2006_by_colmodo_dgssa9p-fullview.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7ImhlaWdodCI6Ijw9NzIwIiwicGF0aCI6IlwvZlwvMWIzMDI5NjYtMzdlOS00MDdjLWJjYjEtNzM0YWIyOGY2YmM2XC9kZ3NzYTlwLTFhYTIxZGY1LTVmOWUtNGMwNS04NjgwLTMxOGFlYjY3NmYyMC5wbmciLCJ3aWR0aCI6Ijw9MTI4MCJ9XV0sImF1ZCI6WyJ1cm46c2VydmljZTppbWFnZS5vcGVyYXRpb25zIl19.GwKwZTT1Jm52GS07Hxcht5-fq_vRr-bj36YRHmIa4fo",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Wild Things (1998)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/wild.-things.-1998.720p.-blu-ray.x-264.-yify/Wild%20Things%20%281998%29/Wild.Things.1998.720p.BluRay.x264.YIFY.mp4",
    thumb: "https://wallpapercave.com/wp/wp14894233.webp",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Looper (2012)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/looper.-2012.1080p.-blu-ray.x-264.-yify_202310/Looper.2012.1080p.BluRay.x264.YIFY.mp4",
    thumb: "https://collider.com/wp-content/uploads/looper-poster1.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Jobs (2013)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/jOBS.2013.1080p.BluRay.x264.YIFY/jOBS.2013.1080p.BluRay.x264.YIFY.mp4",
    thumb: "https://cover.box3.net/newsimg/dvdmov/max1387062630-frontback-cover.jpg",
    subtitle: "https://archive.org/download/iron.-sky.-2012.1080p.-blu-ray.x-264.-yify/Iron.Sky.2012.1080p.BluRay.x264.YIFY.srt",
    category: "unknown",
  },
 
 /* {
    title: "The Passion Of The Christ (2004)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/the.-passion.of.the.-christ.-2004.720p.-br-rip.x-264.-yify/The.Passion.of.the.Christ.2004.720p.BrRip.x264.YIFY.mp4",
    thumb: "https://www.simondwyer.com/files/passion-of-the-christ-15354.jpg",
    subtitle: "https://archive.org/download/the.-passion.of.the.-christ.-2004.720p.-br-rip.x-264.-yify/The.Passion.of.the.Christ.2004.720p.BrRip.x264.YIFY.srt",
    category: "Bio",
  },  */  
  {
    title: "The Fly (1986)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/the-fly-1986-blu-ray-yify/The%20Fly%201986%20BluRay%20YIFY.mp4",
    thumb: "https://image.invaluable.com/housePhotos/Dawsons/22/784722/H20550-L392232900_original.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Halloween Ii (2009)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/halloween.-ii.-2009.1080p.-brrip.x-264.-yify/Halloween.II.2009.1080p.BRrip.x264.YIFY.mp4",
    thumb: "https://cover.box3.net/newsimg/dvdmov/max1336912653-front-cover.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
 
  {
    title: "Interstellar (2014)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/interstellar.-2014.2014.1080p.-blu-ray.x-264.-yify_202604/Interstellar.2014.2014.1080p.BluRay.x264.YIFY.mp4",
    thumb: "https://pics.filmaffinity.com/interstellar-261524074-large.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
 
  {
    title: "Firestarter (1984)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/firestarter.-1984.1080p.-blu-ray.x-264.-yify/Firestarter.1984.1080p.BluRay.x264.YIFY.mp4",
    thumb: "https://image.tmdb.org/t/p/w780/nAD1y49nVRkUrKYtAYdNh6DpPL5.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Rushmore (1998)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/rushmore.-1998.1080p.-blu-ray.x-264.-yify/Rushmore.1998.1080p.BluRay.x264.YIFY.mp4",
    thumb: "https://images.citiesbox.com/poster2/rushmore-movie-poster-high-quality-canvas-wall-art-room-decor-rushmore-1998-movie-poster-for-gift-2-3.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Bolt",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/bolt.-2008.1080p.-blu-ray.x-264.-yify_202412/Bolt.mp4",
    thumb: "https://i.etsystatic.com/44424864/r/il/7588f8/5389724298/il_fullxfull.5389724298_fh9e.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Pixels (2015)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/pixels1520/Pixels.2015.1080p.BluRay.x264.YIFY.mp4",
    thumb: "http://www.hdwallpapers.in/walls/pixels_movie-wide.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Conspiracy Theory (1997)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/conspiracy.-theory.-1997.720p.-blu-ray.x-264.-yify/Conspiracy.Theory.1997.720p.BluRay.x264.YIFY.mp4",
    thumb: "https://musicart.xboxlive.com/7/a70e5100-0000-0000-0000-000000000002/504/image.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Guardians Of The Galaxy (2014)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/guardians.of.the.-galaxy.-2014.1080p.-blu-ray.x-264.-yify_202609/Guardians.of.the.Galaxy.2014.1080p.BluRay.x264.YIFY.mp4",
    thumb: "https://www.vintagemovieposters.co.uk/wp-content/uploads/2018/11/IMG_2592-1024x766.jpeg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Bulletproof Monk (2003)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/bulletproof.-monk.-2003.720p.-br-rip.x-264.-yify/Bulletproof.Monk.2003.720p.BrRip.x264.YIFY.mp4",
    thumb: "https://www.moviemistakes.com/images/titles/social/3162.jpg",
    subtitle: "https://archive.org/download/bulletproof.-monk.-2003.720p.-br-rip.x-264.-yify/Bulletproof.Monk.2003.720p.BrRip.x264.YIFY.srt",
    category: "Foreign",
  },
  {
    title: "Starship Troopers (1997)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/starship.-troopers.-1997.720p.-br-rip.x-264.-yify_202601/Starship.Troopers.1997.720p.BrRip.x264.YIFY.mp4",
    thumb: "https://i.etsystatic.com/50594216/r/il/b1046c/5917568329/il_1080xN.5917568329_75ax.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Leprechaun In The Hood (2000)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/leprechaun.in.the.-hood.-2000.720p.-blu-ray.x-264.-yify/Leprechaun.in.the.Hood.2000.720p.BluRay.x264.YIFY.mp4",
    thumb: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgM8xiamcRdCYHJ4BxVCjraSmFoCOc6_QaAiSpIKJns0ie5C8-PS483au73MlYV9rXuxmeLKvH27WcNICbFjv0GINmLomMFzV1CsUg2hceZLL7ePg4Ijh3eWe783t9GAvyqOO7pehivczk/w1200-h630-p-k-no-nu/Leprechaun.In.The.Hood.2000.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Lord Of War (2005)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/lord.of.-war.-2005.720p.-br-rip.x-264.-yify/Lord%20of%20War%20%282005%29/Lord.of.War.2005.720p.BrRip.x264.YIFY.mp4",
    thumb: "https://i.ebayimg.com/images/g/RdgAAOSwyulb6Ey6/s-l1200.jpg",
    subtitle: "https://archive.org/download/lord.of.-war.-2005.720p.-br-rip.x-264.-yify/Lord%20of%20War%20%282005%29/Lord.of.War.2005.720p.BrRip.x264.YIFY.srt",
    category: "unknown",
  },
  {
    title: "Jaws (1975)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/jaws.-1975.1080p.-br-rip.x-264.bitloks.-yify_202408/Jaws.1975.1080p.BrRip.x264.bitloks.YIFY.mp4",
    thumb: "https://images.citiesbox.com/poster1/jaws-1975-movie-poster-jaws-classic-vintage-movie-poster-classic-movie-canvas-cloth-poster-1-1.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Pacific Rim (2013)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/pacific.-rim.-2013.720p.-blu-ray.x-264.-yify_202604/Pacific.Rim.2013.720p.BluRay.x264.YIFY.mp4",
    thumb: "https://cdn.posteritati.com/posters/000/000/037/218/pacific-rim-md-web.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "The Departed (2006)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/the.-departed.-2006.720p.-br-rip.x-264.-yify_202502/The.Departed.2006.720p.BrRip.x264.YIFY.mp4",
    thumb: "https://images.citiesbox.com/poster5/the-departed-2006-ds21-3.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Ex Machina (2015)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/ex.-machina.-2015.720p.-blu-ray.x-264.-yify_202604/Ex.Machina.2015.720p.BluRay.x264.YIFY.mp4",
    thumb: "https://artofthemovies.co.uk/cdn/shop/products/IMG_0139.jpg?v=1667321555&width=1946",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Men In Black (1997)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/men.-in.-black.-1997.720p.-blu-ray.x-264.-yify_202505/Men.In.Black.1997.720p.BluRay.x264.YIFY.mp4",
    thumb: "http://atthemovies.uk/cdn/shop/products/MenInBlack1997bq100u.jpg?v=1621384476",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Iron Sky (2012)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/iron.-sky.-2012.1080p.-blu-ray.x-264.-yify/Iron.Sky.2012.1080p.BluRay.x264.YIFY.mp4",
    thumb: "https://images.citiesbox.com/poster9/iron-sky-2012-ds04-1.jpg",
    subtitle: "https://archive.org/download/iron.-sky.-2012.1080p.-blu-ray.x-264.-yify/Iron.Sky.2012.1080p.BluRay.x264.YIFY.srt",
    category: "unknown",
  },
  {
    title: "Arachnophobia (1990)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/arachnophobia.-1990.720p.-br-rip.x-264.-bokutox.-yify-bg/Arachnophobia.1990.720p.BrRip.x264.BOKUTOX.YIFY%20bg.mp4",
    thumb: "https://shatpod.com/movies/wp-content/uploads/Arachnophobia-1990-Movie-Poster-720x340.jpg",
    subtitle: "https://archive.org/download/arachnophobia.-1990.720p.-br-rip.x-264.-bokutox.-yify-bg/Arachnophobia.1990.720p.BrRip.x264.BOKUTOX.YIFY%20bg.srt",
    category: "unknown",
  },
  {
    title: "50 First Dates (2004)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/50.-first.-dates.-2004.720p.-br-rip.x-264.-yify_202606/50.First.Dates.2004.720p.BrRip.x264.YIFY.mp4",
    thumb: "https://thewilldowntown.com/wp-content/uploads/2024/02/50-First-Dates-2004--1024x576.jpeg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
 {
    title: "Divergent (2014)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/divergent-2014-1080p-blu-ray-x-264-yify_202509/Divergent.2014.1080p.BluRay.x264.YIFY.mp4",
    thumb: "https://c8.alamy.com/comp/HCEJDR/insurgent-aka-the-divergent-series-insurgent-british-poster-art-from-HCEJDR.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },

  {
    title: "Insurgent (2015)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/insurgent-2015-1080p-bluray-x-264-yify/Insurgent.2015.1080p.BluRay.x264.YIFY.mp4",
    thumb: "https://c8.alamy.com/comp/HCEJDR/insurgent-aka-the-divergent-series-insurgent-british-poster-art-from-HCEJDR.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },

  {
    title: "Death Race Unrated (2008)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/death.-race.-unrated.-2008.1080p.-br-rip.x-264.-yify/Death%20Race%20UNRATED%20%282008%29%20%5B1080p%5D/Death.Race.UNRATED.2008.1080p.BrRip.x264.YIFY.mp4",
    thumb: "https://cover.box3.net/newsimg/dvdmov/max1489043319-back-cover.jpg",
    subtitle: "https://archive.org/download/death.-race.-unrated.-2008.1080p.-br-rip.x-264.-yify/Death%20Race%20UNRATED%20%282008%29%20%5B1080p%5D/Death.Race.2008.1080p.BrRip.x264.YIFY.srt",
    category: "unknown",
  },
  {
    title: "Death Race 2 (2010)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/death.-race.-unrated.-2008.1080p.-br-rip.x-264.-yify/Death%20Race%202%20%282010%29/Death.Race.2.2010.720p.BrRip.x264.YIFY.mp4",
    thumb: "https://images.fanart.tv/fanart/death-race-2-61193d6846a6d.jpg",
    subtitle: "https://archive.org/download/death.-race.-unrated.-2008.1080p.-br-rip.x-264.-yify/Death%20Race%202%20%282010%29/Death.Race.2.2010.720p.BrRip.x264.YIFY.srt",
    category: "unknown",
  },
  {
    title: "The Book Of Life (2014)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/the.-book.of.-life.-2014.1080p.-blu-ray.x-264.-yify/The.Book.of.Life.2014.1080p.BluRay.x264.YIFY.mp4",
    thumb: "https://i.ebayimg.com/images/g/d5QAAOSwnotiOPpe/s-l1200.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "The Big Lebowski (1998)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/the.-big.-lebowski.-1998.720p.-br-rip.x-264.-yify_202512/The.Big.Lebowski.1998.720p.BrRip.x264.YIFY.mp4",
    thumb: "https://i.etsystatic.com/47325174/r/il/0d3dd7/5522323708/il_1080xN.5522323708_auol.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "The Haunted Mansion (2003)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/the.-haunted.-mansion.-2003.720p.-blu-ray.x-264.-yify/The.Haunted.Mansion.2003.720p.BluRay.x264.YIFY.mp4",
    thumb: "http://manapop.com/wp-content/uploads/2020/05/haunted-mansion-banner.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/The.Haunted.Mansion.2003.srt",
    category: "unknown",
  },
  {
    title: "Anaconda (2025)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/james.-bond.-golden-eye.-1995.1080p.-brrip.x-264.-yify_202603/Anaconda%20%282025%29%20Eng%201080p%20WEBRip%20x265%20DDP%205.1%20ESub.mp4",
    thumb: "https://bleedingcool.com/wp-content/uploads/2025/12/Anaconda-Character-Posters.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Argylle (2024)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/james.-bond.-golden-eye.-1995.1080p.-brrip.x-264.-yify_202603/Argylle.2024.1080p.WEBRip.x264.AAC5.1-%5BYTS.MX%5D.mp4",
    thumb: "http://www.impawards.com/2024/posters/argylle_ver6.jpg",
    subtitle: "https://archive.org/download/skyfall.-2012.720p.-br-rip.x-264.-yify/Skyfall.2012.720p.BrRip.x264.YIFY.srt",
    category: "Action",
  },
  {
    title: "Blade Runner 2049 (2017) ",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/james.-bond.-golden-eye.-1995.1080p.-brrip.x-264.-yify_202603/Blade%20Runner%202049%20%282017%29.mp4",
    thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-3N9jErIKvmMlNitK9QRAjnw4qhEu8cY3kmCDWELb9w&s=10",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Blade Runner (1982)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/james.-bond.-golden-eye.-1995.1080p.-brrip.x-264.-yify_202603/Blade.Runner.1982.1080p.BluRay.x264-%5BYTS.AM%5D.mp4",
    thumb: "https://images8.alphacoders.com/117/1170940.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "Action",
  },
  {
    title: "Bumblebee",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/james.-bond.-golden-eye.-1995.1080p.-brrip.x-264.-yify_202603/Bumblebee-.mp4",
    thumb: "https://dygtyjqp7pi0m.cloudfront.net/i/73918/57500357_1.jpg?v=8DDD20109D717D0",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Good Morning Vietnam (1987)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/james.-bond.-golden-eye.-1995.1080p.-brrip.x-264.-yify_202603/Good.Morning.Vietnam.1987.720p.BrRip.x264.YIFY.mp4",
    thumb: "https://i.ebayimg.com/images/g/664AAOSwD0dij41x/s-l1200.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },

  {
    title: "The Boy And The Heron (2023)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/james.-bond.-golden-eye.-1995.1080p.-brrip.x-264.-yify_202603/The.Boy.and.the.Heron.2023.DUBBED.1080p.AMZN.WEBRip.1400MB.DD5.1.x264-GalaxyRG.mp4",
    thumb: "https://mariviu.com/wp-content/uploads/2023/12/poster-film-The-Boy-and-the-Heron-jpg.webp",
    subtitle: "https://archive.org/download/the.-passion.of.the.-christ.-2004.720p.-br-rip.x-264.-yify/The.Passion.of.the.Christ.2004.720p.BrRip.x264.YIFY.srt",
    category: "Foreign",
  },
  {
    title: "The Crow (2024)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/james.-bond.-golden-eye.-1995.1080p.-brrip.x-264.-yify_202603/The.Crow.2024.1080p.WEBRip.1400MB.DD5.1.x264-GalaxyRG.mp4",
    thumb: "https://images.squarespace-cdn.com/content/v1/51b3dc8ee4b051b96ceb10de/a017759c-f519-4268-87da-6b035af8e127/new-poster-art-for-the-crow-remake.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "Training Day (2001)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/training-day-2001-br-rip-720p-x-264-yify_202408/Training_Day_2001_BrRip_720p_x264_YIFY.mp4",

    thumb: "https://wallpapers.com/images/hd/training-day-actors-poster-0iiwcvrhtb3uk6jn.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
  {
    title: "The Great Train Robbery (1978)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/the.-great.-train.-robbery.-1978.1080p.-blu-ray.x-264.-yify/The.Great.Train.Robbery.1978.1080p.BluRay.x264.YIFY.mp4",
    thumb: "https://m.media-amazon.com/images/I/81+P7vlrnvL._AC_SL1500_.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  },
 {
    title: "Psychedelic Summer Lsd Visions @ Progressive Psy Trance Visual Trippy Mix (2019)",
    src: "https://archive.org/download/psychedelic-summer-lsd-visions-progressive-psy-trance-visual-trippy-mix-2019/Psychedelic%20Summer%20LSD%20VISIONS%20%40%20Progressive%20Psy-Trance%20Visual%20Trippy%20MIX%202019.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://i.ytimg.com/vi/eKFJXwFcHf8/maxresdefault.jpg?sqp=-oaymwEmCIAKENAF8quKqQMa8AEB-AH-CYAC0AWKAgwIABABGH8gEyhkMA8=&rs=AOn4CLCR76Xdy85CPoccT3YrvI7WsF2iIg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Welcome+to+Sony+Semiconductor+World+ Feat +Genesis,+Yuji+Toriyama + 1990+Prototype+HDTV+1035i+Demo + Ipk3 LCsnLA",
    src: "https://archive.org/download/draculas-haunted-castle-1996-1080i-hd-60-fps-hdvs-cg-showscan-ride-video-bx-xjrcurtm/Welcome+to+Sony+Semiconductor+World+(Feat.+Genesis%2C+Yuji+Toriyama)+(1990+Prototype+HDTV+1035i+Demo)+%5BIpk3-LCsnLA%5D.webm",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://c8.alamy.com/comp/FB5YFE/taj-mahal-and-the-mughal-gardens-of-the-taj-mahal-agra-uttar-pradesh-FB5YFE.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Stash+Movies+ +Over+America+\uff5c+Visual+Essay+\uff5c+Full+Movie+\uff5c+Tom+Skerritt",
    src: "https://archive.org/download/draculas-haunted-castle-1996-1080i-hd-60-fps-hdvs-cg-showscan-ride-video-bx-xjrcurtm/Stash+Movies+-+Over+America+%EF%BD%9C+Visual+Essay+%EF%BD%9C+Full+Movie+%EF%BD%9C+Tom+Skerritt.mp4",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://rjgdcnzjkzxpvqohbtdp.supabase.co/storage/v1/object/public/listicle-images/og-composite-3b76216d-db8d-4eb2-9f7a-ab5c115f23c4.png",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Sony's+Waterfowl+At+WWT+Slimbridge+ 1993+Analog+HDTV+UNIHI+Outdoor+Trade+Show+Demo+Tape + FhCI7h7O8 W",
    src: "https://archive.org/download/draculas-haunted-castle-1996-1080i-hd-60-fps-hdvs-cg-showscan-ride-video-bx-xjrcurtm/Sony's+Waterfowl+At+WWT+Slimbridge+(1993+Analog+HDTV+UNIHI+Outdoor+Trade+Show+Demo+Tape)+%5BFhCI7h7O8_w%5D.webm",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://i.ebayimg.com/images/g/3~EAAOSwxo5nHuKc/s-l400.jpg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Sony's+Okinawa+Underwater+ 1992+Analog+HDTV+MUSE+Hi Vision+Laserdisc+Footage + L9EfSR1LvGY",
    src: "https://archive.org/download/draculas-haunted-castle-1996-1080i-hd-60-fps-hdvs-cg-showscan-ride-video-bx-xjrcurtm/Sony's+Okinawa+Underwater+(1992+Analog+HDTV+MUSE+Hi-Vision+Laserdisc+Footage)+%5BL9EfSR1LvGY%5D.webm",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://img.kleinanzeigen.de/api/v1/prod-ads/images/dc/dc8fe721-6ae8-4355-b50b-9eac13df972a?rule=$_59.JPG",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Sony+HDL 2000+Demonstration+Disc+ 1988+Analog+HDTV+1080i+HDVS+Video+BGV + F uPJwsOs A",
    src: "https://archive.org/download/draculas-haunted-castle-1996-1080i-hd-60-fps-hdvs-cg-showscan-ride-video-bx-xjrcurtm/Sony+HDL-2000+Demonstration+Disc+(1988+Analog+HDTV+1080i+HDVS+Video+BGV)+%5Bf_uPJwsOs_A%5D.webm",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://substackcdn.com/image/fetch/$s_!VVeC!,f_auto,q_auto:good,fl_progressive:steep/https://substack-post-media.s3.amazonaws.com/public/images/63a503d9-aa55-44c3-b92f-43b2bc948221_1280x720.png",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },
  {
    title: "Sony+A+place+in+the+Sun+HD+ 7rkiLIEz32o",
    src: "https://archive.org/download/draculas-haunted-castle-1996-1080i-hd-60-fps-hdvs-cg-showscan-ride-video-bx-xjrcurtm/Sony+A+place+in+the+Sun+HD+%5B7rkiLIEz32o%5D.mkv",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    thumb: "https://images.fanart.tv/fanart/a-place-in-the-sun-678a9ceed8271.png",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown", // "Action"|"Shorts"|"Family"|"Comedy"|"Drama"|"Thriller"|"Myth"|"Sci-Fi"|"Bio"|"Foreign"|["Action", "007"]
    blurTimecodes: [
      { start: "0:01", end: "0:02", opacity: 0.5 },
      { start: "0:03", end: "0:05", opacity: 0.5 }
    ]
  },

  {
    title: "Bbc Horizon (2012)",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://archive.org/download/BBC.Horizon.2012.How.Small.is.the.Universe.720p.HDTV.x264.AAC_201807/BBC.Horizon.2012.How.Small.is.the.Universe.720p.HDTV.x264.AAC.mp4",
    thumb: "https://ilarge.lisimg.com/image/29491600/740full-bbc-horizon-screenshot.jpg",
    subtitle: "https://archive.org/download/iron.-sky.-2012.1080p.-blu-ray.x-264.-yify/Iron.Sky.2012.1080p.BluRay.x264.YIFY.srt",
    category: "unknown",
  },
  {
    title: "Quantum, Ai & Hybrid Cloud Converge The Future Of Computing Webm Vp9 Webm",
    AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
    src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/2/2f/Quantum%2C_AI_%26_Hybrid_Cloud_converge-_The_future_of_computing.webm/Quantum%2C_AI_%26_Hybrid_Cloud_converge-_The_future_of_computing.webm.1080p.vp9.webm",
    thumb: "https://miro.medium.com/v2/resize:fit:1200/1*EuLRZ04-ksF5dCM3tPwPxA@2x.jpeg",
    subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
    category: "unknown",
  }, 
  
    {
      title: "SEVEN WORLDS ONE PLANET-Ep01:Trailer",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/seven-worlds-one-planet/SEVEN_WORLDS_ONE_PLANET_0_Trailer.mp4",
      thumb: "https://www.medianews4u.com/wp-content/uploads/2019/07/Seven-worlds-one-planet-750x375.jpg",
      series: "SEVEN WORLDS ONE PLANET",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      episode: 1,
      episodeTitle: "TRAILER"
    }, 
    {
      title: "SEVEN WORLDS ONE PLANET-Ep02:Antarctica",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/seven-worlds-one-planet/SEVEN_WORLDS_ONE_PLANET_1_Antarctica.mp4",
      thumb: "https://www.medianews4u.com/wp-content/uploads/2019/07/Seven-worlds-one-planet-750x375.jpg",
      series: "SEVEN WORLDS ONE PLANET",
      episode: 2,
      episodeTitle: "Antarctica",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/SpriteFright_en.srt"
    },
    {
      title: "SEVEN WORLDS ONE PLANET-Ep03:Asia",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/seven-worlds-one-planet/SEVEN_WORLDS_ONE_PLANET_2_Asia.mp4",
      thumb: "https://www.medianews4u.com/wp-content/uploads/2019/07/Seven-worlds-one-planet-750x375.jpg",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      series: "SEVEN WORLDS ONE PLANET",
      episode: 3,
      episodeTitle: "Asia"
    },
    {
      title: "SEVEN WORLDS ONE PLANET-Ep04:South_America",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/seven-worlds-one-planet/SEVEN_WORLDS_ONE_PLANET_3_South_America.mp4",
      thumb: "https://www.medianews4u.com/wp-content/uploads/2019/07/Seven-worlds-one-planet-750x375.jpg",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      series: "SEVEN WORLDS ONE PLANET",
      episode: 4,
      episodeTitle: "South_America"
    },
    {
      title: "SEVEN WORLDS ONE PLANET-Ep05:Australia",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/seven-worlds-one-planet/SEVEN_WORLDS_ONE_PLANET_4_Australia.mp4",
      thumb: "https://www.medianews4u.com/wp-content/uploads/2019/07/Seven-worlds-one-planet-750x375.jpg",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      series: "SEVEN WORLDS ONE PLANET",
      episode: 5,
      episodeTitle: "Australia"
    },
    {
      title: "SEVEN WORLDS ONE PLANET-Ep06:Europe",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/seven-worlds-one-planet/SEVEN_WORLDS_ONE_PLANET_5_Europe.mp4",
      thumb: "https://www.medianews4u.com/wp-content/uploads/2019/07/Seven-worlds-one-planet-750x375.jpg",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      series: "SEVEN WORLDS ONE PLANET",
      episode: 6,
      episodeTitle: "Europe"
    },
    {
      title: "SEVEN WORLDS ONE PLANET-Ep07:North_America",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/seven-worlds-one-planet/SEVEN_WORLDS_ONE_PLANET_6_North_America.mp4",
      thumb: "https://www.medianews4u.com/wp-content/uploads/2019/07/Seven-worlds-one-planet-750x375.jpg",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      series: "SEVEN WORLDS ONE PLANET",
      episode: 7,
      episodeTitle: "North_America"
    },
    {
      title: "SEVEN WORLDS ONE PLANET-Ep08:Africa",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/seven-worlds-one-planet/SEVEN_WORLDS_ONE_PLANET_7_Africa.mp4",
      thumb: "https://www.medianews4u.com/wp-content/uploads/2019/07/Seven-worlds-one-planet-750x375.jpg",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      series: "SEVEN WORLDS ONE PLANET",
      episode: 8,
      episodeTitle: "Africa"
    },

    {
      title: "JourneysToTheEndsOfTheEarth-Ep01 Afghanistan",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://ia801001.us.archive.org/26/items/journeys-to-the-ends-of-the-earth-complete/Journeys%20S01E01%20-%20Afghanistan.mp4",
      thumb: "https://images.plex.tv/photo?size=large-1280&url=https%3A%2F%2Fassets.fanart.tv%2Ffanart%2Fjourneys-to-the-ends-of-the-earth-4f450fc331e73.jpg",
      series: "JourneysToTheEndsOfTheEarth",
      episode: 1,
      episodeTitle: "Afghanistan"
    },
    {
      title: "JourneysToTheEndsOfTheEarth-Ep02 Iran",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/journeys-to-the-ends-of-the-earth-complete/Journeys%20S01E02%20-%20Iran.mp4",
      thumb: "https://images.plex.tv/photo?size=large-1280&url=https%3A%2F%2Fassets.fanart.tv%2Ffanart%2Fjourneys-to-the-ends-of-the-earth-4f450fc331e73.jpg",
      series: "JourneysToTheEndsOfTheEarth",
      episode: 2,
      episodeTitle: "Iran"
    },
    {
      title: "JourneysToTheEndsOfTheEarth-Ep03 Pakistan",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://ia801001.us.archive.org/26/items/journeys-to-the-ends-of-the-earth-complete/Journeys%20S01E03%20-%20Pakistan.mp4",
      thumb: "https://images.plex.tv/photo?size=large-1280&url=https%3A%2F%2Fassets.fanart.tv%2Ffanart%2Fjourneys-to-the-ends-of-the-earth-4f450fc331e73.jpg",
      series: "JourneysToTheEndsOfTheEarth",
      episode: 3,
      episodeTitle: "Pakistan"
    },
    {
      title: "JourneysToTheEndsOfTheEarth-Ep04 Kamchatka",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://ia801001.us.archive.org/26/items/journeys-to-the-ends-of-the-earth-complete/Journeys%20S01E04%20-%20Kamchatka.mp4",
      thumb: "https://images.plex.tv/photo?size=large-1280&url=https%3A%2F%2Fassets.fanart.tv%2Ffanart%2Fjourneys-to-the-ends-of-the-earth-4f450fc331e73.jpg",
      series: "JourneysToTheEndsOfTheEarth",
      episode: 4,
      episodeTitle: "Kamchatka"
    },
    {
      title: "JourneysToTheEndsOfTheEarth-Ep05 Peru",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://ia601001.us.archive.org/26/items/journeys-to-the-ends-of-the-earth-complete/Journeys%20S02E01%20-%20Peru.mp4",
      thumb: "https://images.plex.tv/photo?size=large-1280&url=https%3A%2F%2Fassets.fanart.tv%2Ffanart%2Fjourneys-to-the-ends-of-the-earth-4f450fc331e73.jpg",
      series: "JourneysToTheEndsOfTheEarth",
      episode: 5,
      episodeTitle: "Peru"
    },
    {
      title: "JourneysToTheEndsOfTheEarth-Ep06 Bolivia",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://ia801001.us.archive.org/26/items/journeys-to-the-ends-of-the-earth-complete/Journeys%20S02E02%20-%20Bolivia.mp4",
      thumb: "https://images.plex.tv/photo?size=large-1280&url=https%3A%2F%2Fassets.fanart.tv%2Ffanart%2Fjourneys-to-the-ends-of-the-earth-4f450fc331e73.jpg",
      series: "JourneysToTheEndsOfTheEarth",
      episode: 6,
      episodeTitle: "Bolivia"
    },
    {
      title: "JourneysToTheEndsOfTheEarth-Ep07 Cambodia",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://ia601001.us.archive.org/26/items/journeys-to-the-ends-of-the-earth-complete/Journeys%20S02E03%20-%20Cambodia.mp4",
      thumb: "https://images.plex.tv/photo?size=large-1280&url=https%3A%2F%2Fassets.fanart.tv%2Ffanart%2Fjourneys-to-the-ends-of-the-earth-4f450fc331e73.jpg",
      series: "JourneysToTheEndsOfTheEarth",
      episode: 7,
      episodeTitle: "Cambodia"
    },
    {
      title: "JourneysToTheEndsOfTheEarth-Ep08 Gorgia",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://ia601001.us.archive.org/26/items/journeys-to-the-ends-of-the-earth-complete/Journeys%20S02E04%20-%20Georgia.mp4",
      thumb: "https://images.plex.tv/photo?size=large-1280&url=https%3A%2F%2Fassets.fanart.tv%2Ffanart%2Fjourneys-to-the-ends-of-the-earth-4f450fc331e73.jpg",
      series: "JourneysToTheEndsOfTheEarth",
      episode: 8,
      episodeTitle: "Gorgia"
    },
    {
      title: "JourneysToTheEndsOfTheEarth-Ep09 Niger",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://ia601001.us.archive.org/26/items/journeys-to-the-ends-of-the-earth-complete/Journeys%20S03E01%20-%20Niger.mp4",
      thumb: "https://images.plex.tv/photo?size=large-1280&url=https%3A%2F%2Fassets.fanart.tv%2Ffanart%2Fjourneys-to-the-ends-of-the-earth-4f450fc331e73.jpg",
      series: "JourneysToTheEndsOfTheEarth",
      episode: 9,
      episodeTitle: "Niger"
    },
    {
      title: "JourneysToTheEndsOfTheEarth-Ep10 Libiya",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/journeys-to-the-ends-of-the-earth-complete/Journeys%20S03E02%20-%20Libya.mp4",
      thumb: "https://images.plex.tv/photo?size=large-1280&url=https%3A%2F%2Fassets.fanart.tv%2Ffanart%2Fjourneys-to-the-ends-of-the-earth-4f450fc331e73.jpg",
      series: "JourneysToTheEndsOfTheEarth",
      episode: 10,
      episodeTitle: "Libiya"
    },
    {
      title: "JourneysToTheEndsOfTheEarth-Ep11 Ethiopia",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/journeys-to-the-ends-of-the-earth-complete/Journeys%20S03E03%20-%20Ethiopia.mp4",
      thumb: "https://images.plex.tv/photo?size=large-1280&url=https%3A%2F%2Fassets.fanart.tv%2Ffanart%2Fjourneys-to-the-ends-of-the-earth-4f450fc331e73.jpg",
      series: "JourneysToTheEndsOfTheEarth",
      episode: 11,
      episodeTitle: "Ethiopia"
    },
    {
      title: "JourneysToTheEndsOfTheEarth-Ep12 Kenya",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://ia601001.us.archive.org/26/items/journeys-to-the-ends-of-the-earth-complete/Journeys%20S03E04%20-%20Kenya.mp4",
      thumb: "https://images.plex.tv/photo?size=large-1280&url=https%3A%2F%2Fassets.fanart.tv%2Ffanart%2Fjourneys-to-the-ends-of-the-earth-4f450fc331e73.jpg",
      series: "JourneysToTheEndsOfTheEarth",
      episode: 12,
      episodeTitle: "Kenya"
    },
    {
      title: "JourneysToTheEndsOfTheEarth-Ep13 Sudan",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://ia801001.us.archive.org/26/items/journeys-to-the-ends-of-the-earth-complete/Journeys%20S03E05%20-%20Sudan.mp4",
      thumb: "https://images.plex.tv/photo?size=large-1280&url=https%3A%2F%2Fassets.fanart.tv%2Ffanart%2Fjourneys-to-the-ends-of-the-earth-4f450fc331e73.jpg",
      series: "JourneysToTheEndsOfTheEarth",
      episode: 13,
      episodeTitle: "Sudan"
    },

    {
      title: "Planet Earth-Ep01",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/planet_earth_1_bbc/planet_earth_01_from_pole_to_pole.mp4",
      thumb: "https://upload.wikimedia.org/wikipedia/en/e/e3/BBC_PE_title.jpg",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      series: "Planet Earth",
      episode: 1,
      episodeTitle: "From Pole to Pole"
    },
   {
      title: "Planet Earth-Ep02",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/planet_earth_1_bbc/planet_earth_02_mountains.mp4",
      thumb: "https://upload.wikimedia.org/wikipedia/en/e/e3/BBC_PE_title.jpg",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      series: "Planet Earth",
      episode: 2,
      episodeTitle: "Mountains"
    },
   {
      title: "Planet Earth-Ep03",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/planet_earth_1_bbc/planet_earth_03_fresh_water.mp4",
      thumb: "https://upload.wikimedia.org/wikipedia/en/e/e3/BBC_PE_title.jpg",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      series: "Planet Earth",
      episode: 3,
      episodeTitle: "Fresh Water"
    },
   {
      title: "Planet Earth-Ep04",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/planet_earth_1_bbc/planet_earth_04_caves.mkv",
      thumb: "https://upload.wikimedia.org/wikipedia/en/e/e3/BBC_PE_title.jpg",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      series: "Planet Earth",
      episode: 4,
      episodeTitle: "Caves"
    },
   {
      title: "Planet Earth-Ep05",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/planet_earth_1_bbc/planet_earth_05_deserts.mp4",
      thumb: "https://upload.wikimedia.org/wikipedia/en/e/e3/BBC_PE_title.jpg",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      series: "Planet Earth",
      episode: 5,
      episodeTitle: "Deserts"
    },
      {
      title: "Planet Earth-Ep06",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/planet_earth_1_bbc/planet_earth_06_ice_worlds.mp4",
      thumb: "https://upload.wikimedia.org/wikipedia/en/e/e3/BBC_PE_title.jpg",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      series: "Planet Earth",
      episode: 6,
      episodeTitle: "Ice Worlds"
    },
      {
      title: "Planet Earth-Ep07",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/planet_earth_1_bbc/planet_earth_07_great_plains.mp4",
      thumb: "https://upload.wikimedia.org/wikipedia/en/e/e3/BBC_PE_title.jpg",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      series: "Planet Earth",
      episode: 7,
      episodeTitle: "Great Plains"
    },
    {
      title: "Planet Earth-Ep08",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/planet_earth_1_bbc/planet_earth_08_jungles.mp4",
      thumb: "https://upload.wikimedia.org/wikipedia/en/e/e3/BBC_PE_title.jpg",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      series: "Planet Earth",
      episode: 8,
      episodeTitle: "Jungles"
    },
    {
      title: "Planet Earth-Ep09",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/planet_earth_1_bbc/planet_earth_09_shallow_seas.mp4",
      thumb: "https://upload.wikimedia.org/wikipedia/en/e/e3/BBC_PE_title.jpg",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      series: "Planet Earth",
      episode: 9,
      episodeTitle: "Shallow Seas"
    },
    {
      title: "Planet Earth-Ep10",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/planet_earth_1_bbc/planet_earth_10_seasonal_forests.mp4",
      thumb: "https://upload.wikimedia.org/wikipedia/en/e/e3/BBC_PE_title.jpg",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      series: "Planet Earth",
      episode: 10,
      episodeTitle: "Seasonal Forests"
    },
    {
      title: "Planet Earth-Ep11",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/planet_earth_1_bbc/planet_earth_11_ocean_deep.mp4",
      thumb: "https://upload.wikimedia.org/wikipedia/en/e/e3/BBC_PE_title.jpg",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      series: "Planet Earth",
      episode: 11,
      episodeTitle: "Ocean Deep"
    },
    {
      title: "Planet Earth-Ep12",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/planet_earth_1_bbc/planet_earth_12_saving_species.mp4",
      thumb: "https://upload.wikimedia.org/wikipedia/en/e/e3/BBC_PE_title.jpg",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      series: "Planet Earth",
      episode: 12,
      episodeTitle: "Saving Species"
    },
    {
      title: "Planet Earth-Ep13",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/planet_earth_1_bbc/planet_earth_13_into_the_wilderness.mp4",
      thumb: "https://upload.wikimedia.org/wikipedia/en/e/e3/BBC_PE_title.jpg",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      series: "Planet Earth",
      episode: 13,
      episodeTitle: "Into the Wilderness"
    },
    {
      title: "Planet Earth-Ep14",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/planet_earth_1_bbc/planet_earth_14_living_together.mp4",
      thumb: "https://upload.wikimedia.org/wikipedia/en/e/e3/BBC_PE_title.jpg",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      series: "Planet Earth",
      episode: 14,
      episodeTitle: "Living Together"
    },

    {
      title: "Planet Earth II-Ep01:Islands",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/planet_earth_2_bbc/planet_earth_ii_01_islands.mp4",
      thumb: "https://upload.wikimedia.org/wikipedia/en/b/ba/Planet_Earth_II.png",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      series: "Planet Earth II",
      episode: 1,
      episodeTitle: "Islands"
    },
    {
      title: "Planet Earth II-Ep02:Mountains",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/planet_earth_2_bbc/planet_earth_ii_02_mountains.mp4",
      thumb: "https://upload.wikimedia.org/wikipedia/en/b/ba/Planet_Earth_II.png",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      series: "Planet Earth II",
      episode: 2,
      episodeTitle: "Mountains"
    },
    {
      title: "Planet Earth II-Ep03:Jungles",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/planet_earth_2_bbc/planet_earth_ii_03_jungles.mp4",
      thumb: "https://upload.wikimedia.org/wikipedia/en/b/ba/Planet_Earth_II.png",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      series: "Planet Earth II",
      episode: 3,
      episodeTitle: "Jungles"
    },
    {
      title: "Planet Earth II-Ep04:Deserts",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/planet_earth_2_bbc/planet_earth_ii_04_deserts.mp4",
      thumb: "https://upload.wikimedia.org/wikipedia/en/b/ba/Planet_Earth_II.png",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      series: "Planet Earth II",
      episode: 4,
      episodeTitle: "Deserts"
    },
    {
      title: "Planet Earth II-Ep05:Grasslands",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/planet_earth_2_bbc/planet_earth_ii_05_grasslands.mp4",
      thumb: "https://upload.wikimedia.org/wikipedia/en/b/ba/Planet_Earth_II.png",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      series: "Planet Earth II",
      episode: 5,
      episodeTitle: "Grasslands"
    },
    {
      title: "Planet Earth II-Ep06:Cities",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/planet_earth_2_bbc/planet_earth_ii_06_cities.mkv",
      thumb: "https://upload.wikimedia.org/wikipedia/en/b/ba/Planet_Earth_II.png",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/Dummy_Subtitles.srt",
      series: "Planet Earth II",
      episode: 6,
      episodeTitle: "Cities"
    },


    {
      title: "Planet Earth III-Ep01:Coasts",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/planet_earth_3_bbc/planet_earth_iii_01_coasts.mp4",
      thumb: "https://i.ytimg.com/vi/lKkFj9KfJ6U/hq720.jpg",
      series: "Planet Earth III",
      episode: 1,
      episodeTitle: "Coasts"
    },
   {
      title: "Planet Earth III-Ep02:Ocean",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/planet_earth_3_bbc/planet_earth_iii_02_ocean.mp4",
      thumb: "https://i.ytimg.com/vi/lKkFj9KfJ6U/hq720.jpg",
      series: "Planet Earth III",
      episode: 2,
      episodeTitle: "Ocean"
    },
   {
      title: "Planet Earth III-Ep03:Deserts & Grasslands",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/planet_earth_3_bbc/planet_earth_iii_03_deserts_and_grasslands.mp4",
      thumb: "https://i.ytimg.com/vi/lKkFj9KfJ6U/hq720.jpg",
      series: "Planet Earth III",
      episode: 3,
      episodeTitle: "Deserts & Grasslands"
    },
   {
      title: "Planet Earth III-Ep04:Freshwater",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/planet_earth_3_bbc/planet_earth_iii_04_freshwater.mp4",
      thumb: "https://i.ytimg.com/vi/lKkFj9KfJ6U/hq720.jpg",
      series: "Planet Earth III",
      episode: 4,
      episodeTitle: "Freshwater"
    },

   {
      title: "Planet Earth III-Ep05:Forests",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/planet_earth_1_bbc/planet_earth_05_deserts.mp4",
      thumb: "https://i.ytimg.com/vi/lKkFj9KfJ6U/hq720.jpg",
      series: "Planet Earth III",
      episode: 5,
      episodeTitle: "Forests"
    },
    {
      title: "Planet Earth III-Ep06:Extremes",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/planet_earth_3_bbc/planet_earth_iii_06_extremes.mp4",
      thumb: "https://i.ytimg.com/vi/lKkFj9KfJ6U/hq720.jpg",
      series: "Planet Earth III",
      episode: 6,
      episodeTitle: "Extremes"
    },
    {
      title: "Planet Earth III-Ep07:Human",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/planet_earth_3_bbc/planet_earth_iii_07_human.mp4",
      thumb: "https://i.ytimg.com/vi/lKkFj9KfJ6U/hq720.jpg",
      series: "Planet Earth III",
      episode: 7,
      episodeTitle: "Human"
    },
    {
      title: "Planet Earth III-Ep08:Heroes",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/planet_earth_3_bbc/planet_earth_iii_08_heroes.mp4",
      thumb: "https://i.ytimg.com/vi/lKkFj9KfJ6U/hq720.jpg",
      series: "Planet Earth III",
      episode: 8,
      episodeTitle: "Heroes"
    },
    
    {
      title: "The Blue Planet-Ep01",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/the_blue_planet/the_blue_planet_01_ocean_world.mp4",
      thumb: "https://upload.wikimedia.org/wikipedia/en/2/21/BBC_Blue_Planet_II_title_card.jpg",
      series: "The Blue Planet",
      episode: 1,
      episodeTitle: "Ocean World"
    },
    {
      title: "The Blue Planet-Ep02",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/the_blue_planet/the_blue_planet_02_frozen_seas.mp4",
      thumb: "https://upload.wikimedia.org/wikipedia/en/2/21/BBC_Blue_Planet_II_title_card.jpg",
      series: "The Blue Planet",
      episode: 2,
      episodeTitle: "Frozen Seas"
    },
    {
      title: "The Blue Planet-Ep03",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/the_blue_planet/the_blue_planet_03_open_ocean.mp4",
      thumb: "https://upload.wikimedia.org/wikipedia/en/2/21/BBC_Blue_Planet_II_title_card.jpg",
      series: "The Blue Planet",
      episode: 3,
      episodeTitle: "Open Ocean"
    },
    {
      title: "The Blue Planet-Ep04",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/the_blue_planet/the_blue_planet_04_the_deep.mp4",
      thumb: "https://upload.wikimedia.org/wikipedia/en/2/21/BBC_Blue_Planet_II_title_card.jpg",
      series: "The Blue Planet",
      episode: 4,
      episodeTitle: "The Deep"
    },
    {
      title: "The Blue Planet-Ep05",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/the_blue_planet/the_blue_planet_05_seasonal_seas.mp4",
      thumb: "https://upload.wikimedia.org/wikipedia/en/2/21/BBC_Blue_Planet_II_title_card.jpg",
      series: "The Blue Planet",
      episode: 5,
      episodeTitle: "Seasonal Seas"
    },
    {
      title: "The Blue Planet-Ep06",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/the_blue_planet/the_blue_planet_06_coral_seas.mp4",
      thumb: "https://upload.wikimedia.org/wikipedia/en/2/21/BBC_Blue_Planet_II_title_card.jpg",
      series: "The Blue Planet",
      episode: 6,
      episodeTitle: "Coral Seas"
    },
    {
      title: "The Blue Planet-Ep07",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/the_blue_planet/the_blue_planet_07_tidal_seas.mp4",
      thumb: "https://upload.wikimedia.org/wikipedia/en/2/21/BBC_Blue_Planet_II_title_card.jpg",
      series: "The Blue Planet",
      episode: 7,
      episodeTitle: "Tidal Seas"
    },
    {
      title: "The Blue Planet-Ep08",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/the_blue_planet/the_blue_planet_08_coasts.mp4",
      thumb: "https://upload.wikimedia.org/wikipedia/en/2/21/BBC_Blue_Planet_II_title_card.jpg",
      series: "The Blue Planet",
      episode: 8,
      episodeTitle: "Coasts"
    },
    {
      title: "The Blue Planet-Ep09",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/the_blue_planet/the_blue_planet_09_deep_trouble.mp4",
      thumb: "https://upload.wikimedia.org/wikipedia/en/2/21/BBC_Blue_Planet_II_title_card.jpg",
      series: "The Blue Planet",
      episode: 9,
      episodeTitle: "Deep Trouble"
    },
    {
      title: "The Blue Planet-Ep10",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/the_blue_planet/the_blue_planet_10_amazon_abyss.mp4",
      thumb: "https://upload.wikimedia.org/wikipedia/en/2/21/BBC_Blue_Planet_II_title_card.jpg",
      series: "The Blue Planet",
      episode: 10,
      episodeTitle: "Amazon Abyss"
    },
    {
      title: "The Blue Planet-Ep11",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/the_blue_planet/the_blue_planet_11_dive_to_shark_volcano.mp4",
      thumb: "https://upload.wikimedia.org/wikipedia/en/2/21/BBC_Blue_Planet_II_title_card.jpg",
      series: "The Blue Planet",
      episode: 11,
      episodeTitle: "Dive to Shark Volcano"
    },
    {
      title: "The Blue Planet-Ep12",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/the_blue_planet/the_blue_planet_12_being_there_antarctica.mp4",
      thumb: "https://upload.wikimedia.org/wikipedia/en/2/21/BBC_Blue_Planet_II_title_card.jpg",
      series: "The Blue Planet",
      episode: 12,
      episodeTitle: "Being there Antarctica"
    },
    {
      title: "The Blue Planet-Ep13",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/the_blue_planet/the_blue_planet_13_being_there_between_the_tides.mp4",
      thumb: "https://upload.wikimedia.org/wikipedia/en/2/21/BBC_Blue_Planet_II_title_card.jpg",
      series: "The Blue Planet",
      episode: 13,
      episodeTitle: "Being there between the Tides"
    },

    {
      title: "Walking-with-Dinosaurs-Ep01",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/walking-with-dinosaurs/Episode%201%20-%20New%20Blood.mp4",
      thumb: "https://i.ebayimg.com/images/g/Fn8AAOSwHnFV3gUn/s-l960.webp",
      series: "Walking with Dinosaurs",
      episode: 1,
      episodeTitle: "New Blood"
    },
    {
      title: "Walking-with-Dinosaurs-Ep02",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/walking-with-dinosaurs/Episode%202%20-%20A%20Time%20of%20the%20Titans.mp4",
      thumb: "https://i.ebayimg.com/images/g/Fn8AAOSwHnFV3gUn/s-l960.webp",
      series: "Walking with Dinosaurs",
      episode: 2,
      episodeTitle: "A Time of the Titans"
    },
    {
      title: "Walking-with-Dinosaurs-Ep03",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/walking-with-dinosaurs/Episode%203%20-%20Cruel%20Sea.mp4",
      thumb: "https://i.ebayimg.com/images/g/Fn8AAOSwHnFV3gUn/s-l960.webp",
      series: "Walking with Dinosaurs",
      episode: 3,
      episodeTitle: "Cruel Sea"
    },
    {
      title: "Walking-with-Dinosaurs-Ep04",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/walking-with-dinosaurs/Episode%204%20-%20Giant%20of%20the%20Skies.mp4",
      thumb: "https://i.ebayimg.com/images/g/Fn8AAOSwHnFV3gUn/s-l960.webp",
      series: "Walking with Dinosaurs",
      episode: 4,
      episodeTitle: "Giant of the Skies"
    },
    {
      title: "Walking-with-Dinosaurs-Ep05",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/walking-with-dinosaurs/Episode%205%20-%20Spirits%20of%20the%20Ice%20Forest.mp4",
      thumb: "https://i.ebayimg.com/images/g/Fn8AAOSwHnFV3gUn/s-l960.webp",
      series: "Walking with Dinosaurs",
      episode: 5,
      episodeTitle: "Spirits of the Ice Forest"
    },
    {
      title: "Walking-with-Dinosaurs-Ep06",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/walking-with-dinosaurs/Episode%206%20-%20Death%20of%20a%20Dynasty.mp4",
      thumb: "https://i.ebayimg.com/images/g/Fn8AAOSwHnFV3gUn/s-l960.webp",
      series: "Walking with Dinosaurs",
      episode: 6,
      episodeTitle: "Death of a Dynasty"
    },
	{
      title: "Walking with Beast -Ep01",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/walking-with-beasts/Walking%20With%20Beasts%20Ep%201%20-%20New%20Dawn.mp4",
      thumb: "https://i.ytimg.com/vi/S46Qd3ypMMM/sddefault.jpg",
      series: "Walking with Beasts",
      episode: 1,
      episodeTitle: "New Dawn"
    },
    {
      title: "Walking with Beast -Ep02",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/walking-with-beasts/Walking%20With%20Beasts%20Ep%202%20-%20Whale%20Killer.mp4",
      thumb: "https://i.ytimg.com/vi/S46Qd3ypMMM/sddefault.jpg",
      series: "Walking with Beasts",
      episode: 2,
      episodeTitle: "Whale Killer"
    },
    {
      title: "Walking with Beast -Ep03",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/walking-with-beasts/Walking%20With%20Beasts%20Ep%203%20-%20Land%20of%20Giants.mp4",
      thumb: "https://i.ytimg.com/vi/S46Qd3ypMMM/sddefault.jpg",
      series: "Walking with Beasts",
      episode: 3,
      episodeTitle: "Land of Giants"
    },
    {
      title: "Walking with Beast -Ep04",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/walking-with-beasts/Walking%20With%20Beasts%20Ep%204%20-%20Next%20of%20Kin.mp4",
      thumb: "https://i.ytimg.com/vi/S46Qd3ypMMM/sddefault.jpg",
      series: "Walking with Beasts",
      episode: 4,
      episodeTitle: "Next of Kin"
    },
    {
      title: "Walking with Beast -Ep05",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/walking-with-beasts/Walking%20With%20Beasts%20Ep%205%20-%20Sabre%20Tooth.mp4",
      thumb: "https://i.ytimg.com/vi/S46Qd3ypMMM/sddefault.jpg",
      series: "Walking with Beasts",
      episode: 5,
      episodeTitle: "Sabre Tooth"
    },
    {
      title: "Walking with Beast -Ep06",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/walking-with-beasts/Walking%20With%20Beasts%20Ep%206%20-%20Mammoth%20Journey.mp4",
      thumb: "https://i.ytimg.com/vi/S46Qd3ypMMM/sddefault.jpg",
      series: "Walking with Beasts",
      episode: 6,
      episodeTitle: "Mammoth Journey"
    },  

    {
      title: "SEVEN WORLDS ONE PLANET-Ep01:The First Civilizations",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/the-history-of-the-world_202203/01aThe%20Ancient%20World%20%20Part%201%20The%20First%20Civilizations%20%20The%20History%20of%20the%20World%20%20Volume%20I.mp4",
      thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYq-0NiVv8rK-07QGsiYhTWO61rX2FJLPNt-dIshnDgg&s=10",
      series: "The History of the World",
      episode: 1,
      episodeTitle: "The First Civilizations"
    }, 
    {
      title: "SEVEN WORLDS ONE PLANET-Ep02:Greece",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/seven-worlds-one-planet/SEVEN_WORLDS_ONE_PLANET_1_Antarctica.mp4",
      thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYq-0NiVv8rK-07QGsiYhTWO61rX2FJLPNt-dIshnDgg&s=10",
      series: "The History of the World",
      episode: 2,
      episodeTitle: "Greece The History of the World",
      subtitle: "https://raw.githubusercontent.com/harish-kumar-kp/showreel/main/VIdOTT/subtitles/SpriteFright_en.srt"
    },
    {
      title: "SEVEN WORLDS ONE PLANET-Ep03:Roman,India and China",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/the-history-of-the-world_202203/02bAge%20of%20Empires%20%20Part%201%20The%20Roman%20Republic%20Maurya%20India%20%20Qin%20China%20%20History%20of%20the%20World%20vol%20II.mp4",
      thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYq-0NiVv8rK-07QGsiYhTWO61rX2FJLPNt-dIshnDgg&s=10",
      series: "The History of the World",
      episode: 3,
      episodeTitle: "The Roman Republic Maurya India  Qin China "
    },
    {
      title: "SEVEN WORLDS ONE PLANET-Ep04:Roman Revolution",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://archive.org/download/the-history-of-the-world_202203/02cAge%20of%20Empires%20-%20Part%202_%20The%20Roman%20Revolution%20_%20The%20History%20of%20the%20World%20-%20Volume%20II.mp4",
      thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYq-0NiVv8rK-07QGsiYhTWO61rX2FJLPNt-dIshnDgg&s=10",
      series: "The History of the World",
      episode: 4,
      episodeTitle: "The Roman Revolution"
    },
    {
      title: "Coffee Cup",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://samplelib.com/preview/mp4/sample-5s.mp4",
      thumb: "https://thumbs.dreamstime.com/b/cup-cofee-2927130.jpg"
    },
    {
      title: "Sintel Trailer",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://media.w3.org/2010/05/sintel/trailer.mp4",
      thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHyqEeO_d66wHHlyGLtZ_0rGfQegfnZgxfqQ&s"
    },
    {
      title: "Bunny Trailer",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://media.w3.org/2010/05/bunny/trailer.mp4",
      thumb: "https://i1.sndcdn.com/artworks-000005011281-9brqv2-t1080x1080.jpg"
    },
    {
      title: "Happy Feet 2",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://html5videoformatconverter.com/data/images/happyfit2.mp4",
      thumb: "https://c8.alamy.com/comp/F6KH5T/release-date-november-17-2006-movie-title-happy-feet-director-george-F6KH5T.jpg"
    },
    {
      title: "IPTV TEST",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://amg00793-amg00793c6-firetv-us-4067.playouts.now.amagi.tv/playlist.m3u8",
      thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyc0-RsVKTimb3HK_bGU0baLFU9Sd7GjcbphGu2nFunw&s=10"
    },
    {
      title: "Deep Blue Sea 2007",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://dn710003.ca.archive.org/0/items/live.-free.or.-die.-hard.-2007.-h-265.1080p.-dvdrip.-ezz-rips/Deep.Blue.Sea.%281999%29.H265.1080p.DVDRip.EzzRips/Deep.Blue.Sea.%281999%29.H265.1080P.Dvdrip.Ezzrips.mp4",
      thumb: "https://static0.srcdn.com/wordpress/wp-content/uploads/2022/07/Split-image-of-characters-and-sharks-from-Deep-Blue-Sea.jpg?q=50&fit=crop&w=360&h=240&dpr=1.5"
    },
    {
      title: "Gone In Sixty Seconds 2000",
      AspectRatio: "fit", // "fit" (default) | "fill" | "zoom" | "16:9" | "4:3" | "squeeze"
      src: "https://dn710003.ca.archive.org/0/items/live.-free.or.-die.-hard.-2007.-h-265.1080p.-dvdrip.-ezz-rips/Gone.in.60.Seconds.%282000%29.H265.1080p.DVDRip.EzzRips/Gone.In.Sixty.Seconds.%282000%29.H265.1080P.Dvdrip.Ezzrips.mp4",
      thumb: "https://i.ytimg.com/vi/kEbu0mqylT4/maxresdefault.jpg"
    }
  ];
