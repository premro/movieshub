// ==========================================
// MOVIESHUB LIVE TV & IPTV NETWORK
// Categorized by Tamil, Telugu, Sports, Hindi, Movies, News, Kids, Music, Malayalam
// + Verified HLS.js & /api/hls CORS Proxy Streaming
// ==========================================

// ==========================================
// BACKUP: Legacy Channels (Preserved in code)
// ==========================================
const LEGACY_CHANNELS_BACKUP = [
  {
    "id": "sun-neo-hd",
    "name": "Sun Neo HD",
    "category": "Tamil",
    "country": "IN",
    "resolution": "1080p",
    "badge": "Sun Network",
    "logo": "https://sund-images.sunnxt.com/194389/300x300_SunNeoHD_194389_6a797730-94d9-4f0e-96bb-10013d126b95.png",
    "streamUrl": "https://d1iwj24qiokrul.cloudfront.net/live/media/Sun_Neo_HD/hls_fta/Sun_Neo_HD.m3u8",
    "backupUrl": "https://da86m1sqpm3o0.cloudfront.net/28072023/smil:starvijayuk.smil/playlist.m3u8"
  },
  {
    "id": "star-vijay-hd",
    "name": "Star Vijay HD",
    "category": "Tamil",
    "country": "IN",
    "resolution": "1080p",
    "badge": "Tamil Live HD",
    "logo": "https://img10.hotstar.com/image/upload/f_auto/sources/r1/cms/prod/698/1782289770698-h.jpg",
    "streamUrl": "https://da86m1sqpm3o0.cloudfront.net/28072023/smil:starvijayuk.smil/playlist.m3u8",
    "backupUrl": "https://mumt07.tangotv.in/zHjX9OFlTHANTHIONE/index.m3u8"
  },
  {
    "id": "dd-sports-hd",
    "name": "DD Sports HD",
    "category": "Sports",
    "country": "IN",
    "resolution": "1080p",
    "badge": "India Sports HD",
    "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_DD_SPORTS_HD/images/LOGO_HD/LOGO_HD_image.png",
    "streamUrl": "https://mumbai-edge.smartplaytv.in/DDSportsHD/index.m3u8",
    "backupUrl": "https://fta.ektv.in/live/280/master.m3u8"
  },
  {
    "id": "goldmines-movies",
    "name": "Goldmines Blockbusters HD",
    "category": "Movies",
    "country": "IN",
    "resolution": "1080p",
    "badge": "Hindi Movies 24/7",
    "logo": "https://dtil.tmsimg.com/assets/s143087_ld_h15_aa.png?lock=720x540",
    "streamUrl": "https://mumt04.tangotv.in/m18aqlK4GOLDMINES/index.m3u8",
    "backupUrl": "https://mumt04.tangotv.in/m18aqlK4GOLDMINEMOVIES/index.m3u8"
  },
  {
    "id": "ftv-paris-hd",
    "name": "Fashion TV Paris HD",
    "category": "Entertainment",
    "country": "FR",
    "resolution": "1080p",
    "badge": "FTV Official",
    "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/FTV_HD.png",
    "streamUrl": "https://edge-fast3.evrideo.tv/bfdbb576-83f7-11f0-9f89-0200170e3e04_1000028043_HLS/manifest.m3u8",
    "backupUrl": "https://dwamdstream102.akamaized.net/hls/live/2015525/dwstream102/index.m3u8"
  },
  {
    "id": "dw-english",
    "name": "DW English HD",
    "category": "News",
    "country": "DE",
    "resolution": "1080p",
    "badge": "Global News",
    "logo": "https://i.imgur.com/MNKkgfa.png",
    "streamUrl": "https://dwamdstream102.akamaized.net/hls/live/2015525/dwstream102/index.m3u8"
  }
];

// Verified Working Live Channels across Tamil, Telugu, Sports, Hindi, Movies, Malayalam, News, Music, Kids
const INITIAL_TATAPLAY_CHANNELS = [
  {
    "id": "sun-neo-hd",
    "name": "Sun Neo HD",
    "category": "Tamil",
    "genre": "Entertainment",
    "language": "Tamil",
    "resolution": "1080p",
    "badge": "Sun Network • 1080p HD",
    "logo": "https://sund-images.sunnxt.com/194389/300x300_SunNeoHD_194389_6a797730-94d9-4f0e-96bb-10013d126b95.png",
    "streamUrl": "https://d1iwj24qiokrul.cloudfront.net/live/media/Sun_Neo_HD/hls_fta/Sun_Neo_HD.m3u8",
    "backupUrl": "https://da86m1sqpm3o0.cloudfront.net/28072023/smil:starvijayuk.smil/playlist.m3u8"
  },
  {
    "id": "star-vijay-hd",
    "name": "Star Vijay HD",
    "category": "Tamil",
    "genre": "Entertainment",
    "language": "Tamil",
    "resolution": "1080p",
    "badge": "Tamil Live HD",
    "logo": "https://img10.hotstar.com/image/upload/f_auto/sources/r1/cms/prod/698/1782289770698-h.jpg",
    "streamUrl": "https://da86m1sqpm3o0.cloudfront.net/28072023/smil:starvijayuk.smil/playlist.m3u8",
    "backupUrl": "https://mumt07.tangotv.in/zHjX9OFlTHANTHIONE/index.m3u8"
  },
  {
    "id": "colors-tamil-hd",
    "name": "Colors Tamil HD",
    "category": "Tamil",
    "genre": "Entertainment",
    "language": "Tamil",
    "resolution": "1080p",
    "badge": "Tamil Live HD",
    "logo": "https://dtil.tmsimg.com/assets/s158241_ld_h15_aa.png?lock=720x540",
    "streamUrl": "https://da86m1sqpm3o0.cloudfront.net/28072023/smil:colorstamilhd11.smil/playlist.m3u8",
    "backupUrl": "https://da86m1sqpm3o0.cloudfront.net/28072023/smil:starvijayuk.smil/playlist.m3u8"
  },
  {
    "id": "polimer-tv",
    "name": "Polimer TV HD",
    "category": "Tamil",
    "genre": "Entertainment",
    "language": "Tamil",
    "resolution": "1080p",
    "badge": "Tamil Live HD",
    "logo": "https://dtil.tmsimg.com/assets/s143665_ld_h15_aa.png?lock=720x540",
    "streamUrl": "https://mumt04.tangotv.in/m18aqlK4POLIMERTV/index.m3u8",
    "backupUrl": "https://raw.githubusercontent.com/amazeyourself/adaptive-streams/refs/heads/main/streams/in/YuppTV/PolimerTV.m3u8"
  },
  {
    "id": "thanthi-one",
    "name": "Thanthi One Movies",
    "category": "Tamil",
    "genre": "Movies",
    "language": "Tamil",
    "resolution": "1080p",
    "badge": "Tamil Movies HD",
    "logo": "https://dtil.tmsimg.com/assets/s158791_ld_h15_aa.png?lock=720x540",
    "streamUrl": "https://mumt07.tangotv.in/zHjX9OFlTHANTHIONE/index.m3u8",
    "backupUrl": "https://yuppmedtaorire.akamaized.net/v1/master/a0d007312bfd99c47f76b77ae26b1ccdaae76cb1/murasu_nim_https/050522/murasu/playlist.m3u8"
  },
  {
    "id": "kalaignar-murasu",
    "name": "Kalaignar Murasu Movies",
    "category": "Tamil",
    "genre": "Movies",
    "language": "Tamil",
    "resolution": "1080p",
    "badge": "Tamil Movies",
    "logo": "https://dtil.tmsimg.com/assets/s143561_ld_h15_aa.png?lock=720x540",
    "streamUrl": "https://yuppmedtaorire.akamaized.net/v1/master/a0d007312bfd99c47f76b77ae26b1ccdaae76cb1/murasu_nim_https/050522/murasu/playlist.m3u8",
    "backupUrl": "https://mumt07.tangotv.in/zHjX9OFlTHANTHIONE/index.m3u8"
  },
  {
    "id": "kalaignar-tv",
    "name": "Kalaignar TV",
    "category": "Tamil",
    "genre": "Entertainment",
    "language": "Tamil",
    "resolution": "720p",
    "badge": "Tamil Live",
    "logo": "https://dtil.tmsimg.com/assets/s143249_ld_h15_aa.png?lock=720x540",
    "streamUrl": "https://segment.yuppcdn.net/240122/kalaignartv/playlist.m3u8",
    "backupUrl": "https://mumt04.tangotv.in/m18aqlK4POLIMERTV/index.m3u8"
  },
  {
    "id": "sirippoli-tv",
    "name": "Sirippoli TV Comedy",
    "category": "Tamil",
    "genre": "Entertainment",
    "language": "Tamil",
    "resolution": "720p",
    "badge": "Tamil Comedy",
    "logo": "https://dtil.tmsimg.com/assets/s143791_ld_h9_aa.png?lock=720x540",
    "streamUrl": "https://segment.yuppcdn.net/240122/siripoli/playlist.m3u8",
    "backupUrl": "https://yuppmedtaorire.akamaized.net/v1/master/a0d007312bfd99c47f76b77ae26b1ccdaae76cb1/murasu_nim_https/050522/murasu/playlist.m3u8"
  },
  {
    "id": "puthuyugam-tv",
    "name": "Puthuyugam TV",
    "category": "Tamil",
    "genre": "Entertainment",
    "language": "Tamil",
    "resolution": "720p",
    "badge": "Tamil Live",
    "logo": "https://dtil.tmsimg.com/assets/s143683_ld_h15_aa.png?lock=720x540",
    "streamUrl": "https://mumt04.tangotv.in/m18aqlK4PUTHUYUGAMTV/index.m3u8",
    "backupUrl": "https://raw.githubusercontent.com/amazeyourself/adaptive-streams/refs/heads/main/streams/in/YuppTV/PuthuyugamTV.m3u8"
  },
  {
    "id": "raj-tv",
    "name": "Raj TV",
    "category": "Tamil",
    "genre": "Entertainment",
    "language": "Tamil",
    "resolution": "1080p",
    "badge": "Tamil Live HD",
    "logo": "https://dtil.tmsimg.com/assets/s143708_ld_h15_aa.png?lock=720x540",
    "streamUrl": "https://livestream.rajtv.tv/hlslive/Admin/px08241087/live/RAJTV/master_1.m3u8",
    "backupUrl": "https://mumt04.tangotv.in/m18aqlK4POLIMERTV/index.m3u8"
  },
  {
    "id": "vendhar-tv",
    "name": "Vendhar TV",
    "category": "Tamil",
    "genre": "Entertainment",
    "language": "Tamil",
    "resolution": "720p",
    "badge": "Tamil Live",
    "logo": "https://i.imgur.com/okesED3.png",
    "streamUrl": "https://fta.ektv.in/live/223/master.m3u8",
    "backupUrl": "https://raw.githubusercontent.com/amazeyourself/adaptive-streams/refs/heads/main/streams/in/YuppTV/VendharTV.m3u8"
  },
  {
    "id": "vasanth-tv",
    "name": "Vasanth TV",
    "category": "Tamil",
    "genre": "Entertainment",
    "language": "Tamil",
    "resolution": "720p",
    "badge": "Tamil Live",
    "logo": "https://dtil.tmsimg.com/assets/s144061_ld_h15_aa.png?lock=720x540",
    "streamUrl": "https://fta.ektv.in/live/228/master.m3u8",
    "backupUrl": "https://fta.ektv.in/live/679/master.m3u8"
  },
  {
    "id": "makkal-tv",
    "name": "Makkal TV",
    "category": "Tamil",
    "genre": "Entertainment",
    "language": "Tamil",
    "resolution": "720p",
    "badge": "Tamil Live",
    "logo": "https://dtil.tmsimg.com/assets/s143296_ld_h15_aa.png?lock=720x540",
    "streamUrl": "https://5k8q87azdy4v-hls-live.wmncdn.net/MAKKAL/271ddf829afeece44d8732757fba1a66.sdp/playlist.m3u8",
    "backupUrl": "https://fta.ektv.in/live/679/master.m3u8"
  },
  {
    "id": "dd-tamil-hd",
    "name": "DD Tamil HD (Podhigai)",
    "category": "Tamil",
    "genre": "Entertainment",
    "language": "Tamil",
    "resolution": "1080p",
    "badge": "National Tamil",
    "logo": "https://dtil.tmsimg.com/assets/s142797_ld_h15_aa.png?lock=720x540",
    "streamUrl": "https://fta.ektv.in/live/679/master.m3u8",
    "backupUrl": "https://d2lk5u59tns74c.cloudfront.net/out/v1/abf46b14847e45499f4a47f3a9afe93d/index.m3u8"
  },
  {
    "id": "news18-tamil-nadu",
    "name": "News18 Tamil Nadu",
    "category": "Tamil",
    "genre": "News",
    "language": "Tamil",
    "resolution": "1080p",
    "badge": "Tamil News HD",
    "logo": "https://dtil.tmsimg.com/assets/s143619_ld_h15_aa.png?lock=720x540",
    "streamUrl": "https://n18syndication.akamaized.net/bpk-tv/News18_Tamil_Nadu_NW18_MOB/output01/master.m3u8",
    "backupUrl": "https://streams.tangotv.in/THANTHITV/ORIGIN/index.m3u8"
  },
  {
    "id": "thanthi-tv",
    "name": "Thanthi TV HD",
    "category": "Tamil",
    "genre": "News",
    "language": "Tamil",
    "resolution": "1080p",
    "badge": "Tamil News HD",
    "logo": "https://dtil.tmsimg.com/assets/s144000_ld_h15_aa.png?lock=720x540",
    "streamUrl": "https://streams.tangotv.in/THANTHITV/ORIGIN/index.m3u8",
    "backupUrl": "https://mumt03.tangotv.in/Dsly5z3HTHANTHITV/index.m3u8"
  },
  {
    "id": "puthiya-thalaimurai",
    "name": "Puthiya Thalaimurai",
    "category": "Tamil",
    "genre": "News",
    "language": "Tamil",
    "resolution": "1080p",
    "badge": "Tamil News HD",
    "logo": "https://d229kpbsb5jevy.cloudfront.net/yupptvnew/content/common/channel/logos/yattyv.png",
    "streamUrl": "https://mumt07.tangotv.in/zHjX9OFlPUTHIYATHALAIMURAI/index.m3u8",
    "backupUrl": "https://streams.tangotv.in/PUTHIYATHALAIMURAI/ORIGIN/index.m3u8"
  },
  {
    "id": "polimer-news",
    "name": "Polimer News",
    "category": "Tamil",
    "genre": "News",
    "language": "Tamil",
    "resolution": "1080p",
    "badge": "Tamil News 24x7",
    "logo": "https://dtil.tmsimg.com/assets/s143664_ld_h9_aa.png?lock=720x540",
    "streamUrl": "https://mumt05.tangotv.in/87NeALx2POLIMERNEWS/index.m3u8",
    "backupUrl": "https://raw.githubusercontent.com/amazeyourself/adaptive-streams/refs/heads/main/streams/in/YuppTV/PolimerNews.m3u8"
  },
  {
    "id": "news7-tamil",
    "name": "News 7 Tamil",
    "category": "Tamil",
    "genre": "News",
    "language": "Tamil",
    "resolution": "1080p",
    "badge": "Tamil News HD",
    "logo": "https://i.imgur.com/UjlbR4o.png",
    "streamUrl": "https://mumt07.tangotv.in/zHjX9OFlNEWS7TAMIL/index.m3u8",
    "backupUrl": "https://streams.tangotv.in/NEWS7TAMIL/ORIGIN/index.m3u8"
  },
  {
    "id": "news-tamil-24x7",
    "name": "News Tamil 24x7 HD",
    "category": "Tamil",
    "genre": "News",
    "language": "Tamil",
    "resolution": "1080p",
    "badge": "Tamil News 24x7",
    "logo": "https://dtil.tmsimg.com/assets/s143623_ld_h15_aa.png?lock=720x540",
    "streamUrl": "https://streams.tangotv.in/NEWSTAMIL24X7/ORIGIN/index.m3u8",
    "backupUrl": "https://stream.ottlive.co.in/newstamil/index.m3u8"
  },
  {
    "id": "sathiyam-tv",
    "name": "Sathiyam TV 24x7",
    "category": "Tamil",
    "genre": "News",
    "language": "Tamil",
    "resolution": "1080p",
    "badge": "Tamil News",
    "logo": "https://dtil.tmsimg.com/assets/s143765_ld_h15_aa.png?lock=720x540",
    "streamUrl": "https://mumt07.tangotv.in/zHjX9OFlSATHIYAMTV/index.m3u8",
    "backupUrl": "https://streams.tangotv.in/THANTHITV/ORIGIN/index.m3u8"
  },
  {
    "id": "malaimurasu-news",
    "name": "Malaimurasu Seithigal",
    "category": "Tamil",
    "genre": "News",
    "language": "Tamil",
    "resolution": "1080p",
    "badge": "Tamil News",
    "logo": "https://dtil.tmsimg.com/assets/s143297_ld_h15_aa.png?lock=720x540",
    "streamUrl": "https://fta.ektv.in/live/690/master.m3u8",
    "backupUrl": "https://amg17783-amg17783c1-amgplt0173.playout.now3.amagi.tv/playlist/amg17783-amg17783c1-amgplt0173/playlist.m3u8"
  },
  {
    "id": "kalaignar-seithigal",
    "name": "Kalaignar Seithigal",
    "category": "Tamil",
    "genre": "News",
    "language": "Tamil",
    "resolution": "720p",
    "badge": "Tamil News",
    "logo": "https://dtil.tmsimg.com/assets/s143769_ld_h15_aa.png?lock=720x540",
    "streamUrl": "https://raw.githubusercontent.com/amazeyourself/adaptive-streams/refs/heads/main/streams/in/YuppTV/KalaignarSeithigal.m3u8",
    "backupUrl": "https://streams.tangotv.in/THANTHITV/ORIGIN/index.m3u8"
  },
  {
    "id": "7s-music",
    "name": "7S Music Tamil HD",
    "category": "Music",
    "genre": "Music",
    "language": "Tamil",
    "resolution": "720p",
    "badge": "Tamil Hits",
    "logo": "https://i.imgur.com/zDiIhdN.png",
    "streamUrl": "https://fta.ektv.in/live/771/master.m3u8",
    "backupUrl": "https://mumt07.tangotv.in/zHjX9OFlPEPPERS/index.m3u8"
  },
  {
    "id": "peppers-tv",
    "name": "Peppers TV Tamil Music",
    "category": "Music",
    "genre": "Music",
    "language": "Tamil",
    "resolution": "720p",
    "badge": "Tamil Music",
    "logo": "https://i.imgur.com/5PyJj2n.png",
    "streamUrl": "https://mumt07.tangotv.in/zHjX9OFlPEPPERS/index.m3u8",
    "backupUrl": "https://fta.ektv.in/live/771/master.m3u8"
  },
  {
    "id": "raj-musix-tamil",
    "name": "Raj Musix Tamil",
    "category": "Music",
    "genre": "Music",
    "language": "Tamil",
    "resolution": "1080p",
    "badge": "Tamil Songs HD",
    "logo": "https://dtil.tmsimg.com/assets/s143707_ld_h15_aa.png?lock=720x540",
    "streamUrl": "https://livestream.rajtv.tv/hlslive/Admin/px08241087/live/Raj_Musix/master_1.m3u8",
    "backupUrl": "https://fta.ektv.in/live/771/master.m3u8"
  },
  {
    "id": "isai-aruvi",
    "name": "Isai Aruvi Tamil",
    "category": "Music",
    "genre": "Music",
    "language": "Tamil",
    "resolution": "720p",
    "badge": "Tamil Hits",
    "logo": "https://dtil.tmsimg.com/assets/s143212_ld_h15_aa.png?lock=720x540",
    "streamUrl": "https://segment.yuppcdn.net/140622/isaiaruvi/playlist.m3u8",
    "backupUrl": "https://fta.ektv.in/live/771/master.m3u8"
  },
  {
    "id": "wow-kidz-tamil",
    "name": "WOW Kidz Tamil",
    "category": "Kids",
    "genre": "Kids",
    "language": "Tamil",
    "resolution": "720p",
    "badge": "Tamil Cartoons",
    "logo": "https://d229kpbsb5jevy.cloudfront.net/yupptvnew/content/common/channel/logos/mjvezt.png",
    "streamUrl": "https://yuppparoriglin.akamaized.net/181224/smil:wowkidztam.smil/playlist.m3u8?hdnts=st=1735898689~exp=1835898688~acl=*~hmac=f5fe24724fe05481e3841f9eb5ab8efdee0a3dd83645ae9dcf45703f525bab7b",
    "backupUrl": "https://cc-szrmqvu8zkg16.akamaized.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-szrmqvu8zkg16/greengold/stream/grngld/playlist.m3u8"
  },
  {
    "id": "green-gold-tv",
    "name": "Green Gold Kids",
    "category": "Kids",
    "genre": "Kids",
    "language": "Multi",
    "resolution": "1080p",
    "badge": "Chhota Bheem & Kids",
    "logo": "https://i.ibb.co/TDPsPVkT/Greengoldtv.png",
    "streamUrl": "https://cc-szrmqvu8zkg16.akamaized.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-szrmqvu8zkg16/greengold/stream/grngld/playlist.m3u8",
    "backupUrl": "https://cc-4bhi5osabejc9.akamaized.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-4bhi5osabejc9/junglebook.m3u8"
  },
  {
    "id": "jungle-book-tv",
    "name": "The Jungle Book",
    "category": "Kids",
    "genre": "Kids",
    "language": "English",
    "resolution": "1080p",
    "badge": "Kids Cartoons HD",
    "logo": "https://pash.ink/storage/uploads/JungleBook_Logo.png",
    "streamUrl": "https://cc-4bhi5osabejc9.akamaized.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-4bhi5osabejc9/junglebook.m3u8",
    "backupUrl": "https://cc-szrmqvu8zkg16.akamaized.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-szrmqvu8zkg16/greengold/stream/grngld/playlist.m3u8"
  },
  {
    "id": "dd-sports-hd",
    "name": "DD Sports HD",
    "category": "Sports",
    "genre": "Sports",
    "language": "Hindi",
    "resolution": "1080p",
    "badge": "India Sports HD",
    "logo": "https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_DD_SPORTS_HD/images/LOGO_HD/LOGO_HD_image.png",
    "streamUrl": "https://mumbai-edge.smartplaytv.in/DDSportsHD/index.m3u8",
    "backupUrl": "https://fta.ektv.in/live/280/master.m3u8"
  },
  {
    "id": "redbull-tv",
    "name": "Red Bull TV Live HD",
    "category": "Sports",
    "genre": "Sports",
    "language": "English",
    "resolution": "1080p",
    "badge": "Global Action Sports",
    "logo": "https://i.postimg.cc/8c78JM28/image.png",
    "streamUrl": "https://rbmn-live.akamaized.net/hls/live/590964/BoRB-AT/master.m3u8",
    "backupUrl": "https://skynewsau-live-premium.akamaized.net/hls/live/2105307/foxsportsnews/live_1080p.m3u8"
  },
  {
    "id": "fox-sports-news",
    "name": "Fox Sports News HD",
    "category": "Sports",
    "genre": "Sports",
    "language": "English",
    "resolution": "1080p",
    "badge": "Live Sports Desk",
    "logo": "https://i.imgur.com/FhMQrJk.png",
    "streamUrl": "https://skynewsau-live-premium.akamaized.net/hls/live/2105307/foxsportsnews/live_1080p.m3u8",
    "backupUrl": "https://rbmn-live.akamaized.net/hls/live/590964/BoRB-AT/master.m3u8"
  },
  {
    "id": "star-maa-movies",
    "name": "Star Maa Movies HD",
    "category": "Telugu",
    "genre": "Movies",
    "language": "Telugu",
    "resolution": "1080p",
    "badge": "Telugu Movies HD",
    "logo": "https://img10.hotstar.com/image/upload/f_auto/sources/r1/cms/prod/2722/1782288522722-h.jpg",
    "streamUrl": "https://da86m1sqpm3o0.cloudfront.net/28072023/smil:maamovies.smil/playlist.m3u8",
    "backupUrl": "https://d1qkhu31k9gfli.cloudfront.net/v1/a801314f85894ba289029d23aae579a7/airt16KSW.m3u8"
  },
  {
    "id": "etv-telugu-hd",
    "name": "ETV Telugu HD",
    "category": "Telugu",
    "genre": "Entertainment",
    "language": "Telugu",
    "resolution": "1080p",
    "badge": "Telugu Live HD",
    "logo": "https://dtil.tmsimg.com/assets/GNLZZGG002EF2L0.png?lock=720x540",
    "streamUrl": "https://d1qkhu31k9gfli.cloudfront.net/v1/a801314f85894ba289029d23aae579a7/airt16KSW.m3u8",
    "backupUrl": "https://cc-wie8j8y69d2uy.akamaized.net/WWBI/Amagi/ETV_Comedy_IN/playlist.m3u8"
  },
  {
    "id": "etv-comedy",
    "name": "ETV Comedy HD",
    "category": "Telugu",
    "genre": "Entertainment",
    "language": "Telugu",
    "resolution": "1080p",
    "badge": "Telugu Comedy",
    "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/ETV_Comedy.png",
    "streamUrl": "https://cc-wie8j8y69d2uy.akamaized.net/WWBI/Amagi/ETV_Comedy_IN/playlist.m3u8",
    "backupUrl": "https://d1qkhu31k9gfli.cloudfront.net/v1/a801314f85894ba289029d23aae579a7/airt16KSW.m3u8"
  },
  {
    "id": "colors-hd",
    "name": "Colors HD",
    "category": "Hindi",
    "genre": "Entertainment",
    "language": "Hindi",
    "resolution": "1080p",
    "badge": "Hindi Live HD",
    "logo": "https://img10.hotstar.com/image/upload/f_auto/sources/r1/cms/prod/108/1782291760108-h.jpg",
    "streamUrl": "https://raw.githubusercontent.com/amazeyourself/adaptive-streams/refs/heads/main/streams/sg/YuppTV/ColorsAPAC.m3u8",
    "backupUrl": "https://mumt04.tangotv.in/m18aqlK4GOLDMINES/index.m3u8"
  },
  {
    "id": "colors-cineplex-hd",
    "name": "Colors Cineplex HD",
    "category": "Movies",
    "genre": "Movies",
    "language": "Hindi",
    "resolution": "1080p",
    "badge": "Hindi Movies HD",
    "logo": "https://img10.hotstar.com/image/upload/f_auto/sources/r1/cms/prod/3042/1782291173042-h.jpg",
    "streamUrl": "https://raw.githubusercontent.com/amazeyourself/adaptive-streams/refs/heads/main/streams/gb/YuppTV/ColorsCineplexUK.m3u8",
    "backupUrl": "https://mumt04.tangotv.in/m18aqlK4GOLDMINEMOVIES/index.m3u8"
  },
  {
    "id": "goldmines-movies",
    "name": "Goldmines Blockbusters HD",
    "category": "Movies",
    "genre": "Movies",
    "language": "Hindi",
    "resolution": "1080p",
    "badge": "Hindi Movies 24/7",
    "logo": "https://dtil.tmsimg.com/assets/s143087_ld_h15_aa.png?lock=720x540",
    "streamUrl": "https://mumt04.tangotv.in/m18aqlK4GOLDMINES/index.m3u8",
    "backupUrl": "https://mumt04.tangotv.in/m18aqlK4GOLDMINEMOVIES/index.m3u8"
  },
  {
    "id": "goldmines-bollywood",
    "name": "Goldmines Bollywood HD",
    "category": "Hindi",
    "genre": "Movies",
    "language": "Hindi",
    "resolution": "1080p",
    "badge": "Bollywood 24/7",
    "logo": "https://i.imgur.com/6mNQ9mM.png",
    "streamUrl": "https://mumt03.tangotv.in/Dsly5z3HGOLDMINESBOLLYWOOD/index.m3u8",
    "backupUrl": "https://fta.ektv.in/live/584/master.m3u8"
  },
  {
    "id": "goldmines-action",
    "name": "Goldmines Action HD",
    "category": "Movies",
    "genre": "Movies",
    "language": "Hindi",
    "resolution": "1080p",
    "badge": "Action Cinema 24/7",
    "logo": "https://yt3.googleusercontent.com/_X6U6bMLF-pTu5wBMFwsSI6aubGrXk2B0kUKdGiLIMqFLyDIne4Ot4ro76BS1S8fX3pWcCwS=s900-c-k-c0x00ffffff-no-rj",
    "streamUrl": "https://fta.ektv.in/live/584/master.m3u8",
    "backupUrl": "https://mumt04.tangotv.in/m18aqlK4GOLDMINES/index.m3u8"
  },
  {
    "id": "zee-south-flix",
    "name": "Zee South Flix",
    "category": "Movies",
    "genre": "Movies",
    "language": "Hindi",
    "resolution": "1080p",
    "badge": "South Dubbed Hits",
    "logo": "https://d3bd0tgyk368z1.cloudfront.net/zeelg/LG%20logo%20artwork/400x200/zsouthflix.png",
    "streamUrl": "https://amg00862-amg00862c9-amgplt0173.playout.now3.amagi.tv/playlist/amg00862-amg00862c9-amgplt0173/playlist.m3u8",
    "backupUrl": "https://mumt04.tangotv.in/m18aqlK4GOLDMINES/index.m3u8"
  },
  {
    "id": "9x-jalwa-music",
    "name": "9X Jalwa Music HD",
    "category": "Music",
    "genre": "Music",
    "language": "Hindi",
    "resolution": "1080p",
    "badge": "Bollywood Music",
    "logo": "https://dtil.tmsimg.com/assets/s158134_ld_h15_aa.png?lock=720x540",
    "streamUrl": "https://wiselp.wiseplayout.com/9X_Jalwa/master.m3u8",
    "backupUrl": "https://fta.ektv.in/live/771/master.m3u8"
  },
  {
    "id": "sun-surya-hd",
    "name": "Sun Surya TV HD",
    "category": "Malayalam",
    "genre": "Entertainment",
    "language": "Malayalam",
    "resolution": "1080p",
    "badge": "Sun Network HD",
    "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/Surya_HD.png",
    "streamUrl": "https://d3dt6rg724ecr3.cloudfront.net/SuryaTv/SuryaTV-HDR10-IN-index.m3u8",
    "backupUrl": "https://fta.ektv.in/live/697/master.m3u8"
  },
  {
    "id": "asianet-me",
    "name": "Asianet Middle East HD",
    "category": "Malayalam",
    "genre": "Entertainment",
    "language": "Malayalam",
    "resolution": "1080p",
    "badge": "Malayalam Live HD",
    "logo": "https://img10.hotstar.com/image/upload/f_auto/sources/r1/cms/prod/7408/1782289617408-h.jpg",
    "streamUrl": "https://fta.ektv.in/live/697/master.m3u8",
    "backupUrl": "https://da86m1sqpm3o0.cloudfront.net/28072023/smil:asianetmovies.smil/chunklist_b1928000.m3u8"
  },
  {
    "id": "asianet-movies",
    "name": "Asianet Movies HD",
    "category": "Malayalam",
    "genre": "Movies",
    "language": "Malayalam",
    "resolution": "1080p",
    "badge": "Malayalam Movies HD",
    "logo": "https://img10.hotstar.com/image/upload/f_auto/sources/r1/cms/prod/7227/1782288617227-h.jpg",
    "streamUrl": "https://da86m1sqpm3o0.cloudfront.net/28072023/smil:asianetmovies.smil/chunklist_b1928000.m3u8",
    "backupUrl": "https://fta.ektv.in/live/697/master.m3u8"
  },
  {
    "id": "twentyfour-news",
    "name": "24 News Malayalam HD",
    "category": "Malayalam",
    "genre": "News",
    "language": "Malayalam",
    "resolution": "1080p",
    "badge": "Malayalam News HD",
    "logo": "https://i.imgur.com/xraizkS.png",
    "streamUrl": "https://mumt07.tangotv.in/zHjX9OFlTWENTYFOURNEWS/index.m3u8",
    "backupUrl": "https://fta.ektv.in/live/697/master.m3u8"
  },
  {
    "id": "ndtv-24x7",
    "name": "NDTV 24x7 HD",
    "category": "News",
    "genre": "News",
    "language": "English",
    "resolution": "1080p",
    "badge": "India News HD",
    "logo": "https://dtil.tmsimg.com/assets/s154895_ld_h15_aa.png?lock=720x540",
    "streamUrl": "https://ndtv24x7elemarchana.akamaized.net/hls/live/2003678/ndtv24x7/master.m3u8",
    "backupUrl": "https://cdn-euronews.akamaized.net/live/eds/euronews-en/25002/index.m3u8"
  },
  {
    "id": "euronews-hd",
    "name": "Euronews English HD",
    "category": "News",
    "genre": "News",
    "language": "English",
    "resolution": "1080p",
    "badge": "Global News HD",
    "logo": "https://dtil.tmsimg.com/assets/s143038_ld_h15_aa.png?lock=720x540",
    "streamUrl": "https://cdn-euronews.akamaized.net/live/eds/euronews-en/25002/index.m3u8",
    "backupUrl": "https://dwamdstream102.akamaized.net/hls/live/2015525/dwstream102/index.m3u8"
  },
  {
    "id": "dw-english",
    "name": "DW English HD",
    "category": "News",
    "genre": "News",
    "language": "English",
    "resolution": "1080p",
    "badge": "World News HD",
    "logo": "https://i.imgur.com/MNKkgfa.png",
    "streamUrl": "https://dwamdstream102.akamaized.net/hls/live/2015525/dwstream102/index.m3u8",
    "backupUrl": "https://cdn-euronews.akamaized.net/live/eds/euronews-en/25002/index.m3u8"
  },
  {
    "id": "ftv-paris-hd",
    "name": "Fashion TV Paris HD",
    "category": "Entertainment",
    "genre": "Fashion",
    "language": "English",
    "resolution": "1080p",
    "badge": "FTV Official HD",
    "logo": "https://jiotvimages.cdn.jio.com/dare_images/images/FTV_HD.png",
    "streamUrl": "https://edge-fast3.evrideo.tv/bfdbb576-83f7-11f0-9f89-0200170e3e04_1000028043_HLS/manifest.m3u8",
    "backupUrl": "https://dwamdstream102.akamaized.net/hls/live/2015525/dwstream102/index.m3u8"
  }
];

class MovieshubLiveTV {
  constructor() {
    this.channels = [...INITIAL_TATAPLAY_CHANNELS];
    this.customChannels = this.loadCustomChannels();
    this.currentChannel = null;
    this.activeCategory = "all";
    this.searchQuery = "";
    this.hlsInstance = null;
    this.shakaPlayer = null;
    this.lastSyncAt = 0;

    // Load unified Live TV dataset (API + TimStreams 24/7 + verified base channels) & auto-sync every 2 hours
    this.loadTataPlayChannels();
    if (typeof window !== "undefined" && typeof setInterval !== "undefined") {
      setInterval(() => {
        this.loadTataPlayChannels(true);
      }, 2 * 60 * 60 * 1000);
    }
  }

  escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  getChannelInitials(name) {
    const cleaned = String(name || "")
      .replace(/\(.*?\)|\[.*?\]/g, " ")
      .replace(/[^a-zA-Z0-9\s]/g, " ")
      .trim();
    const stop = new Set(["HD", "UHD", "4K", "LIVE", "TV", "24X7", "24", "7", "THE"]);
    const words = cleaned.split(/\s+/).filter(Boolean);
    const sig = words.filter(w => !stop.has(w.toUpperCase()));
    const src = sig.length ? sig : words;
    if (!src.length) return "TV";
    if (src.length === 1) return src[0].slice(0, 2).toUpperCase();
    return (src[0][0] + src[1][0]).toUpperCase();
  }

  async loadTataPlayChannels(force = false) {
    if (typeof window === "undefined" || !window.fetch) return;
    const pfx = window.API_PREFIX || "";
    const merged = [];
    const seenIds = new Set();
    const seenNames = new Set();
    const seenUrls = new Set();
    const normChannelName = (n) => String(n || "").toLowerCase().replace(/[^a-z0-9]/g, "");
    const isBrokenFeed = (u) => {
      const s = String(u || "").toLowerCase();
      if (!s) return true;
      return (
        s.includes("d2o8pibksxtln6.cloudfront.net") ||
        s.includes("d2px1d6ssc60fw.cloudfront.net") ||
        s.includes("bpprod") ||
        s.includes("bplab") ||
        s.includes("bitgravity") ||
        s.includes("vg-republictataplay") ||
        s.includes("delta1tatasky") ||
        (s.includes("cable") && s.includes("tataplay")) ||
        s.includes("cdn.pishow.tv") ||
        s.includes("nellaiiptv.com") ||
        s.includes("r2.amml.in") ||
        s.includes("zeetamil1.smil") ||
        s.includes("ntv1.akamaized.net") ||
        s.includes("7f3wv6f7qekfqna22jhqlq") ||
        s.includes("smil:starmaa1.smil") ||
        s.includes("tangotv.in/dsly5z3hsun")
      );
    };
    const sanitizeChannel = (ch) => {
      const copy = { ...ch };
      let rawLogo = String(copy.logo || "").replace(/&amp;/g, "&").trim();
      if (/ltsk-cdn\.s3/i.test(rawLogo)) rawLogo = "";
      copy.logo = rawLogo;
      return copy;
    };
    const tryPushChannel = (ch) => {
      if (!ch || !ch.id || isBrokenFeed(ch.streamUrl)) return false;
      const nKey = normChannelName(ch.name);
      const uKey = String(ch.streamUrl || "").trim();
      if (seenIds.has(ch.id) || (nKey && seenNames.has(nKey)) || (uKey && seenUrls.has(uKey))) return false;
      seenIds.add(ch.id);
      if (nKey) seenNames.add(nKey);
      if (uKey) seenUrls.add(uKey);
      merged.push(sanitizeChannel(ch));
      return true;
    };
    INITIAL_TATAPLAY_CHANNELS.forEach(tryPushChannel);

    let apiLoaded = false;
    try {
      const apiResp = await fetch(`${pfx}/api/livetv${force ? "?refresh=1&t=" + Date.now() : ""}`);
      if (apiResp.ok) {
        const apiData = await apiResp.json();
        const apiChannels = Array.isArray(apiData?.channels) ? apiData.channels : [];
        if (apiChannels.length > 0) apiLoaded = true;
        for (const ch of apiChannels) {
          tryPushChannel(ch);
        }
        this.lastSyncAt = Date.now();
      }
    } catch (err) {
      console.warn("[LiveTV] /api/livetv unavailable, using verified baseline channels:", err);
    }

    if (!apiLoaded && merged.length < 30) {
      try {
        const resp = await fetch("data/tataplay_channels.json?v=20261203_lumen");
        if (resp.ok) {
          const fullDataset = await resp.json();
          if (Array.isArray(fullDataset) && fullDataset.length > 0) {
            for (const ch of fullDataset) {
              tryPushChannel(ch);
            }
          }
        }
      } catch (err) {
        console.warn("[LiveTV] Using verified baseline channels:", err);
      }
    }

    this.channels = merged;
    this.updateCounts();
    this.renderChannelList();
  }

  loadCustomChannels() {
    try {
      if (typeof window !== "undefined" && window.localStorage) {
        const saved = localStorage.getItem("movieshub_custom_livetv_channels");
        if (saved) return JSON.parse(saved);
      }
    } catch (e) {
      console.warn("Failed to load custom LiveTV channels:", e);
    }
    return [];
  }

  saveCustomChannels() {
    try {
      if (typeof window !== "undefined" && window.localStorage) {
        localStorage.setItem("movieshub_custom_livetv_channels", JSON.stringify(this.customChannels));
      }
    } catch (e) {
      console.warn("Failed to save custom LiveTV channels:", e);
    }
    this.updateCounts();
  }

  getAllChannels() {
    return [...this.customChannels, ...this.channels];
  }

  getChannelsByCategory(category) {
    const all = this.getAllChannels();
    if (category === "all") return all;
    if (category === "Custom") return all.filter(c => c.isCustom);
    return all.filter(c => (c.category && c.category.toLowerCase() === category.toLowerCase()) || (c.genre && c.genre.toLowerCase() === category.toLowerCase()));
  }

  getFilteredChannels() {
    let list = this.getAllChannels();

    if (this.activeCategory !== "all") {
      if (this.activeCategory === "Custom") {
        list = list.filter(c => c.isCustom);
      } else {
        list = list.filter(c => (c.category && c.category.toLowerCase() === this.activeCategory.toLowerCase()) || (c.genre && c.genre.toLowerCase() === this.activeCategory.toLowerCase()));
      }
    }

    if (this.searchQuery && this.searchQuery.trim()) {
      const q = this.searchQuery.toLowerCase().trim();
      list = list.filter(c =>
        c.name.toLowerCase().includes(q) ||
        (c.category && c.category.toLowerCase().includes(q)) ||
        (c.badge && c.badge.toLowerCase().includes(q)) ||
        (c.genre && c.genre.toLowerCase().includes(q))
      );
    }
    return list;
  }

  addCustomChannel(channel) {
    if (!channel || !channel.streamUrl) return false;
    channel.id = channel.id || ("custom-" + Date.now() + "-" + Math.random().toString(36).substr(2, 5));
    channel.isCustom = true;
    channel.resolution = channel.resolution || "1080p";
    channel.badge = channel.badge || "Custom M3U";
    this.customChannels.unshift(channel);
    this.saveCustomChannels();
    this.renderChannelList();
    this.renderManageList();
    this.playChannel(channel);
    return true;
  }

  removeCustomChannel(id) {
    this.customChannels = this.customChannels.filter(c => c.id !== id);
    this.saveCustomChannels();
    this.renderChannelList();
    this.renderManageList();
  }

  parseM3U(m3uText) {
    if (!m3uText || typeof m3uText !== "string") return [];
    const lines = m3uText.split(/\r?\n/);
    const channels = [];
    let current = null;

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      if (!line) continue;

      if (line.startsWith("#EXTINF:")) {
        current = {
          id: "custom-m3u-" + Date.now() + "-" + Math.random().toString(36).substr(2, 6),
          name: "Live Channel",
          logo: "",
          category: "Live TV",
          resolution: "1080p",
          badge: "Custom M3U",
          isCustom: true
        };

        const nameMatch = line.match(/,\s*(.+)$/);
        if (nameMatch) current.name = nameMatch[1].trim();

        const logoMatch = line.match(/tvg-logo="([^"]+)"/i);
        if (logoMatch) current.logo = logoMatch[1];

        const groupMatch = line.match(/group-title="([^"]+)"/i);
        if (groupMatch) current.category = groupMatch[1].trim();
      } else if (!line.startsWith("#") && current) {
        if (line.startsWith("http://") || line.startsWith("https://") || line.startsWith("/")) {
          current.streamUrl = line;
          channels.push(current);
        }
        current = null;
      }
    }
    return channels;
  }

  render(container) {
    if (!container) return;

    const tamilCount = this.getChannelsByCategory("Tamil").length;
    const teluguCount = this.getChannelsByCategory("Telugu").length;
    const sportsCount = this.getChannelsByCategory("Sports").length;
    const hindiCount = this.getChannelsByCategory("Hindi").length;
    const moviesCount = this.getChannelsByCategory("Movies").length;
    const newsCount = this.getChannelsByCategory("News").length;
    const musicCount = this.getChannelsByCategory("Music").length;
    const kidsCount = this.getChannelsByCategory("Kids").length;
    const knowCount = this.getChannelsByCategory("Knowledge").length;
    const malCount = this.getChannelsByCategory("Malayalam").length;

    container.innerHTML = `
      <div class="livetv-page-wrapper">
        <!-- Player Container -->
        <div class="livetv-player-container" id="livetvPlayerContainer">
          <div class="livetv-player-header" id="livetvPlayerHeader">
            <div class="livetv-header-info">
              <button class="livetv-back-btn" id="livetvBackBtn" title="Back to Movieshub">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="15 18 9 12 15 6"/></svg>
                <span>Back to Movies</span>
              </button>
              <span class="livetv-badge">LIVE</span>
              <h2 class="livetv-channel-title" id="livetvChannelTitle">Select a Channel</h2>
              <span class="livetv-category-tag" id="livetvChannelCat">Movieshub Live Network</span>
            </div>

            <!-- Multi-Quality, Multi-Audio & 2h Live Sync -->
            <div class="livetv-stream-controls" id="livetvStreamControls" style="display:flex;align-items:center;gap:8px;">
              <button type="button" id="livetvSyncBtn" class="livetv-stream-select" style="cursor:pointer;font-weight:700;" title="Sync all Live TV channels now">↻ Sync TV</button>
              <select id="livetvQualitySelect" class="livetv-stream-select" title="Stream Resolution">
                <option value="-1">1080p HD</option>
              </select>
              <select id="livetvAudioSelect" class="livetv-stream-select" title="Audio Track" style="display:none;">
                <option value="-1">Default Audio</option>
              </select>
              <button type="button" id="livetvFullscreenBtn" class="livetv-stream-select livetv-fs-btn" title="Fullscreen (F)">⛶ Fullscreen</button>
            </div>
          </div>

          <!-- Screen / Video / Clean Ad-Free Embed -->
          <div class="livetv-screen">
            <button class="livetv-player-back-float" id="livetvFloatingBackBtn" style="display:none;" title="Back to Movieshub">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="15 18 9 12 15 6"/></svg>
              <span>Back to Home</span>
            </button>
            <video id="livetvVideo" class="livetv-video-el" controls autoplay playsinline></video>
            <iframe id="livetvEmbedFrame" class="livetv-iframe-el" allow="autoplay; encrypted-media; picture-in-picture; fullscreen; web-share" allowfullscreen referrerpolicy="no-referrer-when-downgrade" style="display:none;"></iframe>
            <div class="livetv-empty-state" id="livetvEmptyState" style="display:none;">
              <div class="livetv-empty-icon">📺</div>
              <h3>Movieshub Live TV Network</h3>
              <p>Select any channel from the sidebar or click "Import M3U" to load custom streams.</p>
            </div>
            <div class="livetv-loader" id="livetvLoader" style="display:none;">
              <div class="spinner"></div>
              <span>Connecting to live feed...</span>
            </div>
          </div>
        </div>

        <!-- Sidebar / Channels -->
        <div class="livetv-sidebar">
          <div class="livetv-sidebar-header">
            <div style="display:flex;gap:8px;">
              <select class="livetv-select" id="livetvCategorySelect" style="flex:1;">
                <option value="all">All Channels (${this.getAllChannels().length})</option>
                <option value="Tamil">Tamil (${tamilCount})</option>
                <option value="Telugu">Telugu (${teluguCount})</option>
                <option value="Sports">Sports (${sportsCount})</option>
                <option value="Hindi">Hindi (${hindiCount})</option>
                <option value="Movies">Movies (${moviesCount})</option>
                <option value="News">News (${newsCount})</option>
                <option value="Music">Music (${musicCount})</option>
                <option value="Kids">Kids (${kidsCount})</option>
                <option value="Knowledge">Knowledge (${knowCount})</option>
                <option value="Malayalam">Malayalam (${malCount})</option>
                <option value="Custom">Custom M3U (${this.customChannels.length})</option>
              </select>
              <button class="livetv-import-btn" id="livetvImportBtn" title="Import M3U Playlist or Stream">
                + Import M3U
              </button>
            </div>

            <div class="livetv-search-box">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              <input type="text" id="livetvSearchInput" placeholder="Search Tamil, Telugu, Sports, News..." />
            </div>

            <div class="livetv-category-tabs" id="livetvCatBar">
              <button class="livetv-cat-btn active" data-cat="all">All</button>
              <button class="livetv-cat-btn" data-cat="Tamil" id="tabTamil">Tamil</button>
              <button class="livetv-cat-btn" data-cat="Telugu" id="tabTelugu">Telugu</button>
              <button class="livetv-cat-btn" data-cat="Sports" id="tabSports">Sports</button>
              <button class="livetv-cat-btn" data-cat="Hindi" id="tabHindi">Hindi</button>
              <button class="livetv-cat-btn" data-cat="Movies" id="tabMovies">Movies</button>
              <button class="livetv-cat-btn" data-cat="News" id="tabNews">News</button>
              <button class="livetv-cat-btn" data-cat="Music" id="tabMusic">Music</button>
              <button class="livetv-cat-btn" data-cat="Kids" id="tabKids">Kids</button>
              <button class="livetv-cat-btn" data-cat="Knowledge" id="tabKnowledge">Knowledge</button>
              <button class="livetv-cat-btn" data-cat="Malayalam" id="tabMalayalam">Malayalam</button>
              <button class="livetv-cat-btn" data-cat="Custom" id="tabCustom">Custom</button>
            </div>
          </div>

          <div class="livetv-channel-list" id="livetvChannelList">
            <!-- Channel cards dynamically rendered here -->
          </div>
        </div>
      </div>

      <!-- Import M3U & Custom Stream Modal -->
      <div class="livetv-modal-overlay" id="livetvImportModal" style="display:none;">
        <div class="livetv-modal-card">
          <div class="livetv-modal-header">
            <div class="livetv-modal-title">
              <span>Import Live Streams & M3U Playlist</span>
            </div>
            <button class="livetv-modal-close" id="livetvModalClose">&times;</button>
          </div>

          <!-- Modal Tabs -->
          <div class="livetv-modal-tabs">
            <button class="livetv-m-tab active" data-tab="single">Single Stream</button>
            <button class="livetv-m-tab" data-tab="m3u">M3U Playlist</button>
            <button class="livetv-m-tab" data-tab="manage">Manage Imported (<span id="manageCount">${this.customChannels.length}</span>)</button>
          </div>

          <!-- Single Stream Tab -->
          <div class="livetv-m-content" id="tabPanelSingle">
            <form id="formAddSingleChannel">
              <div class="livetv-form-group">
                <label>Channel Name *</label>
                <input type="text" id="singleChannelName" placeholder="e.g. Sun Neo HD" required />
              </div>
              <div class="livetv-form-group">
                <label>Stream URL (.m3u8 / .mpd) *</label>
                <input type="url" id="singleChannelUrl" placeholder="https://domain.com/live/stream.m3u8" required />
              </div>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
                <div class="livetv-form-group">
                  <label>Category / Language</label>
                  <select id="singleChannelCat">
                    <option value="Tamil">Tamil</option>
                    <option value="Telugu">Telugu</option>
                    <option value="Sports" selected>Sports</option>
                    <option value="Hindi">Hindi</option>
                    <option value="Movies">Movies</option>
                    <option value="News">News</option>
                    <option value="Music">Music</option>
                    <option value="Kids">Kids</option>
                    <option value="Knowledge">Knowledge</option>
                  </select>
                </div>
                <div class="livetv-form-group">
                  <label>Resolution</label>
                  <select id="singleChannelRes">
                    <option value="1080p">1080p HD</option>
                    <option value="720p">720p HD</option>
                    <option value="4K">4K UHD</option>
                  </select>
                </div>
              </div>
              <div class="livetv-form-group">
                <label>Channel Logo URL (Optional)</label>
                <input type="url" id="singleChannelLogo" placeholder="https://.../logo.png" />
              </div>
              <button type="submit" class="livetv-submit-btn">Save & Stream Now</button>
            </form>
          </div>

          <!-- M3U Playlist Tab -->
          <div class="livetv-m-content" id="tabPanelM3u" style="display:none;">
            <div class="livetv-form-group">
              <label>M3U Playlist URL</label>
              <div style="display:flex;gap:8px;">
                <input type="url" id="m3uPlaylistUrl" placeholder="http://localhost:8080/playlist.m3u" style="flex:1;" />
                <button class="livetv-fetch-btn" id="btnFetchM3u">Fetch</button>
              </div>
            </div>
            <div style="text-align:center;color:#64748b;font-size:11.5px;margin:8px 0;">— OR PASTE RAW M3U TEXT —</div>
            <div class="livetv-form-group">
              <textarea id="m3uRawText" rows="5" placeholder="#EXTM3U&#10;#EXTINF:-1 tvg-id=&quot;...&quot; tvg-logo=&quot;...&quot; group-title=&quot;Sports&quot;, DD Sports HD&#10;https://..."></textarea>
            </div>
            <button class="livetv-submit-btn" id="btnImportM3u">Parse & Import Channels</button>
            <button type="button" class="livetv-clear-all-btn" id="btnLoadSampleM3u" style="margin-top:8px;border-color:rgba(255,255,255,0.2);color:#9ca3af;">Load Sample M3U Demo</button>
          </div>

          <!-- Manage Imported Channels Tab -->
          <div class="livetv-m-content" id="tabPanelManage" style="display:none;">
            <div class="livetv-manage-list" id="livetvManageList"></div>
            <div style="display:flex;justify-content:flex-end;margin-top:12px;">
              <button class="livetv-clear-all-btn" id="btnClearAllCustom">Clear All Imported</button>
            </div>
          </div>
        </div>
      </div>
    `;

    this.bindEvents();
    this.updateCounts();
    this.renderChannelList();

    // Auto-select first verified channel to stream instantly
    const channels = this.getFilteredChannels();
    if (channels.length > 0) {
      this.playChannel(channels[0]);
    }
  }

  updateCounts() {
    const allCount = this.getAllChannels().length;
    const tamilCount = this.getChannelsByCategory("Tamil").length;
    const teluguCount = this.getChannelsByCategory("Telugu").length;
    const sportsCount = this.getChannelsByCategory("Sports").length;
    const hindiCount = this.getChannelsByCategory("Hindi").length;
    const moviesCount = this.getChannelsByCategory("Movies").length;
    const newsCount = this.getChannelsByCategory("News").length;
    const musicCount = this.getChannelsByCategory("Music").length;
    const kidsCount = this.getChannelsByCategory("Kids").length;
    const knowCount = this.getChannelsByCategory("Knowledge").length;
    const malCount = this.getChannelsByCategory("Malayalam").length;

    const elTamil = document.getElementById("tabTamil");
    if (elTamil) elTamil.textContent = `Tamil (${tamilCount})`;

    const elTelugu = document.getElementById("tabTelugu");
    if (elTelugu) elTelugu.textContent = `Telugu (${teluguCount})`;

    const elSports = document.getElementById("tabSports");
    if (elSports) elSports.textContent = `Sports (${sportsCount})`;

    const elHindi = document.getElementById("tabHindi");
    if (elHindi) elHindi.textContent = `Hindi (${hindiCount})`;

    const elMovies = document.getElementById("tabMovies");
    if (elMovies) elMovies.textContent = `Movies (${moviesCount})`;

    const elNews = document.getElementById("tabNews");
    if (elNews) elNews.textContent = `News (${newsCount})`;

    const elMusic = document.getElementById("tabMusic");
    if (elMusic) elMusic.textContent = `Music (${musicCount})`;

    const elKids = document.getElementById("tabKids");
    if (elKids) elKids.textContent = `Kids (${kidsCount})`;

    const elKnow = document.getElementById("tabKnowledge");
    if (elKnow) elKnow.textContent = `Knowledge (${knowCount})`;

    const elMal = document.getElementById("tabMalayalam");
    if (elMal) elMal.textContent = `Malayalam (${malCount})`;

    const elCustom = document.getElementById("tabCustom");
    if (elCustom) elCustom.textContent = `Custom (${this.customChannels.length})`;

    const catSelect = document.getElementById("livetvCategorySelect");
    if (catSelect && catSelect.options) {
      const labelMap = {
        all: `All Channels (${allCount})`,
        Tamil: `Tamil (${tamilCount})`,
        Telugu: `Telugu (${teluguCount})`,
        Sports: `Sports (${sportsCount})`,
        Hindi: `Hindi (${hindiCount})`,
        Movies: `Movies (${moviesCount})`,
        News: `News (${newsCount})`,
        Music: `Music (${musicCount})`,
        Kids: `Kids (${kidsCount})`,
        Knowledge: `Knowledge (${knowCount})`,
        Malayalam: `Malayalam (${malCount})`,
        Custom: `Custom M3U (${this.customChannels.length})`
      };
      for (const opt of catSelect.options) {
        if (labelMap[opt.value]) opt.textContent = labelMap[opt.value];
      }
    }

    const manageCount = document.getElementById("manageCount");
    if (manageCount) manageCount.textContent = this.customChannels.length;
  }

  bindEvents() {
    // Back navigation buttons
    const backBtn = document.getElementById("livetvBackBtn");
    const floatingBackBtn = document.getElementById("livetvFloatingBackBtn");
    const goBack = () => {
      if (this.hlsInstance) {
        this.hlsInstance.destroy();
        this.hlsInstance = null;
      }
      if (this.shakaPlayer) {
        this.shakaPlayer.destroy();
        this.shakaPlayer = null;
      }
      if (window.movieshubApp) {
        window.movieshubApp.switchView("home");
      }
    };
    if (backBtn) backBtn.addEventListener("click", goBack);
    if (floatingBackBtn) floatingBackBtn.addEventListener("click", goBack);

    const toggleLiveTvFullscreen = () => {
      const container = document.getElementById("livetvPlayerContainer") || document.querySelector(".livetv-player-container");
      if (!container) return;
      if (!document.fullscreenElement && !document.webkitFullscreenElement) {
        if (container.requestFullscreen) container.requestFullscreen().catch(() => {});
        else if (container.webkitRequestFullscreen) container.webkitRequestFullscreen();
      } else {
        if (document.exitFullscreen) document.exitFullscreen().catch(() => {});
        else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
      }
    };
    const fsBtn = document.getElementById("livetvFullscreenBtn");
    if (fsBtn) fsBtn.addEventListener("click", toggleLiveTvFullscreen);

    if (!this._liveTvFsBound && typeof window !== "undefined") {
      this._liveTvFsBound = true;
      window.addEventListener("keydown", (e) => {
        if (!window.movieshubApp || window.movieshubApp.activeView !== "livetv") return;
        const playerModal = document.getElementById("movieshub-player-modal");
        if (playerModal && !playerModal.classList.contains("hidden")) return;
        const tag = (document.activeElement && document.activeElement.tagName || "").toUpperCase();
        if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
        if (e.key === "f" || e.key === "F") {
          e.preventDefault();
          e.stopPropagation();
          toggleLiveTvFullscreen();
        }
      });
      window.addEventListener("message", (e) => {
        if (e.origin && e.origin !== window.location.origin && e.origin !== "null") return;
        if (!window.movieshubApp || window.movieshubApp.activeView !== "livetv") return;
        if (e.data && e.data.type === "player:fullscreen_toggle") {
          toggleLiveTvFullscreen();
        }
      });
    }

    const syncTvBtn = document.getElementById("livetvSyncBtn");
    if (syncTvBtn) {
      syncTvBtn.addEventListener("click", async () => {
        syncTvBtn.textContent = "↻ Syncing...";
        syncTvBtn.disabled = true;
        await this.loadTataPlayChannels(true);
        syncTvBtn.textContent = "↻ Synced";
        syncTvBtn.disabled = false;
        setTimeout(() => { syncTvBtn.textContent = "↻ Sync TV"; }, 2500);
      });
    }

    // Category Select Dropdown
    const catSelect = document.getElementById("livetvCategorySelect");
    if (catSelect) {
      catSelect.addEventListener("change", (e) => {
        this.activeCategory = e.target.value;
        document.querySelectorAll(".livetv-cat-btn").forEach(b => {
          if (b.dataset.cat.toLowerCase() === this.activeCategory.toLowerCase()) b.classList.add("active");
          else b.classList.remove("active");
        });
        this.renderChannelList();
      });
    }

    // Search Input
    const searchInput = document.getElementById("livetvSearchInput");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        this.searchQuery = e.target.value;
        this.renderChannelList();
      });
    }

    // Category Tabs Bar
    const catBar = document.getElementById("livetvCatBar");
    if (catBar) {
      catBar.addEventListener("click", (e) => {
        const btn = e.target.closest(".livetv-cat-btn");
        if (!btn) return;
        catBar.querySelectorAll(".livetv-cat-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        this.activeCategory = btn.dataset.cat;
        if (catSelect) catSelect.value = this.activeCategory;
        this.renderChannelList();
      });
    }

    // Import Modal Trigger
    const importBtn = document.getElementById("livetvImportBtn");
    if (importBtn) importBtn.addEventListener("click", () => this.openImportModal());

    const closeBtn = document.getElementById("livetvModalClose");
    if (closeBtn) closeBtn.addEventListener("click", () => this.closeImportModal());

    const modal = document.getElementById("livetvImportModal");
    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) this.closeImportModal();
      });
    }

    // Modal Tabs
    document.querySelectorAll(".livetv-m-tab").forEach(tab => {
      tab.addEventListener("click", () => {
        document.querySelectorAll(".livetv-m-tab").forEach(t => t.classList.remove("active"));
        tab.classList.add("active");
        const tName = tab.dataset.tab;
        const panelSingle = document.getElementById("tabPanelSingle");
        const panelM3u = document.getElementById("tabPanelM3u");
        const panelManage = document.getElementById("tabPanelManage");
        if (panelSingle) panelSingle.style.display = tName === "single" ? "block" : "none";
        if (panelM3u) panelM3u.style.display = tName === "m3u" ? "block" : "none";
        if (panelManage) {
          panelManage.style.display = tName === "manage" ? "block" : "none";
          if (tName === "manage") this.renderManageList();
        }
      });
    });

    // Form Add Single Channel
    const formSingle = document.getElementById("formAddSingleChannel");
    if (formSingle) {
      formSingle.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("singleChannelName")?.value.trim();
        const url = document.getElementById("singleChannelUrl")?.value.trim();
        const cat = document.getElementById("singleChannelCat")?.value || "Sports";
        const res = document.getElementById("singleChannelRes")?.value || "1080p";
        const logo = document.getElementById("singleChannelLogo")?.value.trim();

        if (name && url) {
          this.addCustomChannel({
            name,
            streamUrl: url,
            category: cat,
            resolution: res,
            logo: logo || "",
            badge: "Custom M3U"
          });
          formSingle.reset();
          this.closeImportModal();
        }
      });
    }

    // Sample M3U Demo button (verified working channels & logos)
    const btnSample = document.getElementById("btnLoadSampleM3u");
    if (btnSample) {
      btnSample.addEventListener("click", () => {
        const rawEl = document.getElementById("m3uRawText");
        if (rawEl) {
          rawEl.value = `#EXTM3U
#EXTINF:-1 tvg-id="101" tvg-logo="https://xstreamcp-assets-msp.streamready.in/assets/LIVETV/LIVECHANNEL/LIVETV_LIVETVCHANNEL_DD_SPORTS_HD/images/LOGO_HD/LOGO_HD_image.png" group-title="Sports", DD Sports HD
https://mumbai-edge.smartplaytv.in/DDSportsHD/index.m3u8
#EXTINF:-1 tvg-id="102" tvg-logo="https://img10.hotstar.com/image/upload/f_auto/sources/r1/cms/prod/698/1782289770698-h.jpg" group-title="Tamil", Star Vijay HD
https://da86m1sqpm3o0.cloudfront.net/28072023/smil:starvijayuk.smil/playlist.m3u8
#EXTINF:-1 tvg-id="103" tvg-logo="https://dtil.tmsimg.com/assets/s143665_ld_h15_aa.png?lock=720x540" group-title="Tamil", Polimer TV HD
https://mumt04.tangotv.in/m18aqlK4POLIMERTV/index.m3u8`;
        }
      });
    }

    // Fetch M3U from URL
    const btnFetch = document.getElementById("btnFetchM3u");
    if (btnFetch) {
      btnFetch.addEventListener("click", async () => {
        const urlInput = document.getElementById("m3uPlaylistUrl");
        if (!urlInput || !urlInput.value.trim()) return alert("Please enter an M3U playlist URL.");
        btnFetch.textContent = "Fetching...";
        btnFetch.disabled = true;
        try {
          const res = await fetch(urlInput.value.trim());
          if (!res.ok) throw new Error("HTTP " + res.status);
          const text = await res.text();
          const channels = this.parseM3U(text);
          if (channels.length === 0) throw new Error("No valid channels found in M3U");
          channels.forEach(ch => this.addCustomChannel(ch));
          alert(`Imported ${channels.length} channels successfully!`);
          this.closeImportModal();
        } catch (err) {
          alert("Failed to fetch M3U playlist: " + err.message);
        } finally {
          btnFetch.textContent = "Fetch";
          btnFetch.disabled = false;
        }
      });
    }

    // Import from Raw Text
    const btnImport = document.getElementById("btnImportM3u");
    if (btnImport) {
      btnImport.addEventListener("click", () => {
        const rawText = document.getElementById("m3uRawText")?.value;
        if (!rawText || !rawText.trim()) return alert("Please paste M3U playlist text.");
        const channels = this.parseM3U(rawText);
        if (channels.length === 0) return alert("Could not parse any channels from input.");
        channels.forEach(ch => this.addCustomChannel(ch));
        alert(`Successfully imported ${channels.length} channels!`);
        this.closeImportModal();
      });
    }

    // Clear All Custom Channels
    const btnClearAll = document.getElementById("btnClearAllCustom");
    if (btnClearAll) {
      btnClearAll.addEventListener("click", () => {
        if (confirm("Delete all imported custom channels?")) {
          this.customChannels = [];
          this.saveCustomChannels();
          this.renderChannelList();
          this.renderManageList();
        }
      });
    }
  }

  openImportModal() {
    const modal = document.getElementById("livetvImportModal");
    if (modal) modal.style.display = "flex";
  }

  closeImportModal() {
    const modal = document.getElementById("livetvImportModal");
    if (modal) modal.style.display = "none";
  }

  renderManageList() {
    const listEl = document.getElementById("livetvManageList");
    if (!listEl) return;
    if (this.customChannels.length === 0) {
      listEl.innerHTML = `<div style="text-align:center;color:#71717a;padding:24px;font-size:12px;">No custom channels imported yet.</div>`;
      return;
    }
    listEl.innerHTML = this.customChannels.map(ch => `
      <div class="livetv-manage-item">
        <div style="flex:1;overflow:hidden;">
          <div style="font-weight:600;font-size:12.5px;color:#f4f4f5;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${this.escapeHtml(ch.name)}</div>
          <div style="font-size:11px;color:#a1a1aa;">${this.escapeHtml(ch.category)} • ${this.escapeHtml(ch.resolution || "HD")}</div>
        </div>
        <button class="livetv-m-play-btn" data-id="${this.escapeHtml(ch.id)}">Play</button>
        <button class="livetv-m-del-btn" data-id="${this.escapeHtml(ch.id)}">Delete</button>
      </div>
    `).join("");

    listEl.querySelectorAll(".livetv-m-play-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const ch = this.customChannels.find(c => c.id === btn.dataset.id);
        if (ch) {
          this.playChannel(ch);
          this.closeImportModal();
        }
      });
    });

    listEl.querySelectorAll(".livetv-m-del-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        this.removeCustomChannel(btn.dataset.id);
      });
    });
  }

  renderChannelList() {
    const listContainer = document.getElementById("livetvChannelList");
    if (!listContainer) return;

    const filtered = this.getFilteredChannels();
    if (filtered.length === 0) {
      listContainer.innerHTML = `
        <div style="text-align:center;padding:32px 16px;color:#a1a1aa;font-size:13px;">
          No live channels found matching criteria.
        </div>
      `;
      return;
    }

    listContainer.innerHTML = filtered.map(ch => {
      const isSelected = this.currentChannel && this.currentChannel.id === ch.id;
      const initials = this.getChannelInitials(ch.name);
      const rawLogo = String(ch.logo || "").replace(/&amp;/g, "&").trim();
      const isHttpLogo = /^https?:\/\//i.test(rawLogo) && !/ltsk-cdn\.s3/i.test(rawLogo);
      const logoHtml = isHttpLogo
        ? `<div class="livetv-channel-logo"><img src="${this.escapeHtml(rawLogo)}" alt="${this.escapeHtml(ch.name)}" loading="lazy" decoding="async" data-initials="${this.escapeHtml(initials)}" onerror="var p=this.parentElement;if(p){p.className='livetv-channel-logo livetv-channel-logo--badge';p.textContent=this.dataset.initials||'TV';}" /></div>`
        : `<div class="livetv-channel-logo livetv-channel-logo--badge">${this.escapeHtml(initials)}</div>`;

      const sourceLabel = ch.isCustom
        ? "Custom M3U"
        : (ch.source === "watched-livetv" ? "24/7 Live" : (ch.badge ? ch.badge.split("•")[0].trim() : "Live TV"));
      const subText = ch.genre || ch.category || "Live";

      return `
        <div class="livetv-channel-card ${isSelected ? 'selected' : ''}" data-id="${this.escapeHtml(ch.id)}">
          ${logoHtml}
          <div class="livetv-channel-details">
            <div class="livetv-channel-name">${this.escapeHtml(ch.name)} <span class="livetv-res-tag">(${this.escapeHtml(ch.resolution || "1080p")})</span></div>
            <div class="livetv-channel-sub">${this.escapeHtml(sourceLabel)} • ${this.escapeHtml(subText)}</div>
          </div>
          ${ch.isCustom ? `<button class="livetv-del-btn" data-id="${this.escapeHtml(ch.id)}" title="Delete channel">&times;</button>` : ''}
          <div class="livetv-channel-live-dot"></div>
        </div>
      `;
    }).join("");

    // Attach click events
    listContainer.querySelectorAll(".livetv-channel-card").forEach(card => {
      card.addEventListener("click", (e) => {
        if (e.target.closest(".livetv-del-btn")) return;
        const id = card.dataset.id;
        const ch = this.getAllChannels().find(c => c.id === id);
        if (ch) this.playChannel(ch);
      });
    });

    // Delete custom channel button click
    listContainer.querySelectorAll(".livetv-del-btn").forEach(delBtn => {
      delBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        this.removeCustomChannel(delBtn.dataset.id);
      });
    });
  }

  playChannel(channel) {
    if (!channel) return;
    this.currentChannel = channel;

    // Highlight card
    document.querySelectorAll(".livetv-channel-card").forEach(card => {
      if (card.dataset.id === channel.id) card.classList.add("selected");
      else card.classList.remove("selected");
    });

    // Update Header
    const header = document.getElementById("livetvPlayerHeader");
    const title = document.getElementById("livetvChannelTitle");
    const cat = document.getElementById("livetvChannelCat");
    const emptyState = document.getElementById("livetvEmptyState");
    const video = document.getElementById("livetvVideo");
    const embed = document.getElementById("livetvEmbedFrame");
    const loader = document.getElementById("livetvLoader");

    if (header) header.style.display = "flex";
    if (title) title.textContent = channel.name;
    if (cat) {
      const srcTag = channel.source === "watched-livetv" ? "24/7 Live" : (channel.badge || "Live TV");
      cat.textContent = srcTag + " • " + (channel.genre || channel.category);
    }
    if (emptyState) emptyState.style.display = "none";

    // Stream playback (clean HLS/DASH video OR ad-free /stream/sports proxy iframe)
    this.streamVideo(channel.streamUrl, video, loader, channel, embed);
  }

  streamVideo(url, videoEl, loaderEl, channel = null, embedEl = null, fallbackStep = 0, usedHlsProxy = false) {
    if (!videoEl && !embedEl) return;
    if (!embedEl && typeof document !== "undefined") {
      embedEl = document.getElementById("livetvEmbedFrame");
    }

    if (this.hlsInstance) {
      this.hlsInstance.destroy();
      this.hlsInstance = null;
    }
    if (this.shakaPlayer) {
      this.shakaPlayer.destroy();
      this.shakaPlayer = null;
    }

    if (loaderEl) {
      loaderEl.style.display = "flex";
      loaderEl.style.pointerEvents = "none";
      loaderEl.innerHTML = '<div class="spinner"></div><span>Connecting to live feed...</span>';
    }

    const hideLoader = () => {
      if (loaderEl) loaderEl.style.display = "none";
    };

    const pfx = (typeof window !== "undefined" && window.API_PREFIX) || "";
    const isDirectMedia = Boolean(url && (url.includes(".m3u8") || url.includes(".mpd") || url.includes(".mp4") || url.includes("/api/hls")));
    const shouldUseEmbed = Boolean(embedEl && url && ((channel && channel.isEmbed) || !isDirectMedia));

    // 0. Clean Ad-Free Proxy Iframe Mode (tim-streams 24/7 channels — zero sandbox, zero popups)
    if (shouldUseEmbed) {
      if (videoEl) {
        try { videoEl.pause(); } catch (e) {}
        videoEl.removeAttribute("src");
        videoEl.style.display = "none";
      }
      const streamControls = document.getElementById("livetvStreamControls");
      if (streamControls) {
        const qSel = document.getElementById("livetvQualitySelect");
        const aSel = document.getElementById("livetvAudioSelect");
        if (qSel) qSel.innerHTML = `<option value="-1">1080p Live Embed</option>`;
        if (aSel) aSel.style.display = "none";
      }

      const proxySrc = url.startsWith("/") ? url : `${pfx}/stream/sports?url=${encodeURIComponent(url)}`;
      if (embedEl.removeAttribute) embedEl.removeAttribute("sandbox");
      embedEl.style.display = "block";
      embedEl.onload = () => hideLoader();
      embedEl.onerror = () => {
        const nextUrl = fallbackStep === 0 ? channel?.backupUrl : (fallbackStep === 1 ? channel?.backupUrl2 : null);
        if (nextUrl && nextUrl !== url) {
          this.streamVideo(nextUrl, videoEl, loaderEl, channel, embedEl, fallbackStep + 1, false);
        } else {
          hideLoader();
        }
      };
      embedEl.src = proxySrc;
      if (this.loaderTimeout) clearTimeout(this.loaderTimeout);
      this.loaderTimeout = setTimeout(hideLoader, 2500);
      return;
    }

    // Video element mode
    if (embedEl) {
      embedEl.src = "about:blank";
      embedEl.style.display = "none";
    }
    if (!videoEl) return;
    videoEl.style.display = "block";

    videoEl.removeEventListener("playing", hideLoader);
    videoEl.removeEventListener("canplay", hideLoader);
    videoEl.removeEventListener("loadeddata", hideLoader);
    videoEl.addEventListener("playing", hideLoader);
    videoEl.addEventListener("canplay", hideLoader);
    videoEl.addEventListener("loadeddata", hideLoader);
    videoEl.addEventListener("timeupdate", () => {
      if (videoEl.currentTime > 0) hideLoader();
    });

    if (this.loaderTimeout) clearTimeout(this.loaderTimeout);
    this.loaderTimeout = setTimeout(() => {
      hideLoader();
    }, 2500);

    videoEl.onclick = () => {
      if (videoEl.paused) {
        videoEl.play().catch(() => {});
      }
      hideLoader();
    };

    const tryAutoplay = () => {
      const p = videoEl.play();
      if (p !== undefined) {
        p.catch(() => {
          videoEl.muted = true;
          videoEl.play().catch(e => console.warn("Live playback kickstart failed:", e));
        });
      }
    };

    const isAlreadyProxied = Boolean(url && url.includes("/api/hls?url="));
    const needsHlsProxy = (u) => {
      if (!u || u.includes("/api/hls?url=")) return false;
      return (
        u.startsWith("http://") ||
        u.includes("segment.yuppcdn.net") ||
        u.includes("86fdc85a.wurl.com") ||
        u.includes("488f4ce4.wurl.com") ||
        u.includes("d3arbp6l7f096k.cloudfront.net")
      );
    };

    let playbackUrl = url;
    let currentlyProxied = usedHlsProxy || isAlreadyProxied;
    if (playbackUrl && !playbackUrl.includes(".mpd") && needsHlsProxy(playbackUrl)) {
      playbackUrl = `${pfx}/api/hls?url=${encodeURIComponent(playbackUrl)}`;
      currentlyProxied = true;
    }

    // Multi-step verified fallback stream selector (zero dead CloudFront/pishow links)
    const fallbackStream = () => {
      let fallbackUrl = null;
      if (fallbackStep === 0 && channel && channel.backupUrl && channel.backupUrl !== url) {
        fallbackUrl = channel.backupUrl;
      } else if (fallbackStep <= 1 && channel && channel.backupUrl2 && channel.backupUrl2 !== url) {
        fallbackUrl = channel.backupUrl2;
      } else if (fallbackStep < 2) {
        if (channel && channel.category === "Sports") {
          fallbackUrl = "https://mumbai-edge.smartplaytv.in/DDSportsHD/index.m3u8";
        } else if (channel && channel.category === "Tamil") {
          fallbackUrl = "https://da86m1sqpm3o0.cloudfront.net/28072023/smil:starvijayuk.smil/playlist.m3u8";
        } else {
          fallbackUrl = "https://mumt04.tangotv.in/m18aqlK4GOLDMINES/index.m3u8";
        }
      }
      if (fallbackUrl && url !== fallbackUrl) {
        console.log("[LiveTV] Switching to verified fallback stream:", fallbackUrl);
        this.streamVideo(fallbackUrl, videoEl, loaderEl, channel, embedEl, fallbackStep + 1, false);
      } else {
        hideLoader();
      }
    };

    // 1. MPEG-DASH with ClearKey via Shaka Player
    if (playbackUrl && (playbackUrl.includes(".mpd") || playbackUrl.includes("/manifest.mpd")) && typeof window !== "undefined" && window.shaka) {
      const player = new window.shaka.Player(videoEl);
      this.shakaPlayer = player;

      if (channel && channel.clearkey) {
        const parts = channel.clearkey.split(":");
        if (parts.length === 2) {
          player.configure({
            drm: {
              clearKeys: {
                [parts[0]]: parts[1]
              }
            }
          });
        }
      }

      player.load(playbackUrl).then(() => {
        tryAutoplay();
      }).catch(err => {
        console.warn("[LiveTV] DASH stream error:", err);
        fallbackStream();
      });
      return;
    }

    // 2. HLS via Hls.js (with automatic /api/hls CORS proxy retry on network errors)
    if (window.Hls && window.Hls.isSupported()) {
      const hls = new window.Hls({
        enableWorker: true,
        lowLatencyMode: false,
        backBufferLength: 60,
        maxBufferLength: 30,
        maxMaxBufferLength: 60,
        maxBufferSize: 60 * 1000 * 1000,
        maxBufferHole: 0.5,
        manifestLoadingTimeOut: 10000,
        manifestLoadingMaxRetry: 3,
        levelLoadingTimeOut: 10000,
        levelLoadingMaxRetry: 3,
        fragLoadingTimeOut: 15000,
        fragLoadingMaxRetry: 3
      });
      this.hlsInstance = hls;
      hls.loadSource(playbackUrl);
      hls.attachMedia(videoEl);

      hls.on(window.Hls.Events.MANIFEST_PARSED, () => {
        tryAutoplay();

        const streamControls = document.getElementById("livetvStreamControls");
        const qualitySelect = document.getElementById("livetvQualitySelect");
        const audioSelect = document.getElementById("livetvAudioSelect");

        if (streamControls && qualitySelect) {
          if (hls.levels && hls.levels.length > 1) {
            qualitySelect.innerHTML = `<option value="-1">Auto (${hls.levels[hls.currentLevel]?.height || "HD"}p)</option>` +
              hls.levels.map((lvl, idx) => `<option value="${idx}">${lvl.height ? lvl.height + "p" : "Level " + (idx + 1)}</option>`).join("");
            qualitySelect.onchange = (e) => {
              hls.currentLevel = parseInt(e.target.value, 10);
            };
            streamControls.style.display = "flex";
          } else {
            qualitySelect.innerHTML = `<option value="-1">1080p HD</option>`;
            streamControls.style.display = "flex";
          }

          if (audioSelect && hls.audioTracks && hls.audioTracks.length > 1) {
            audioSelect.style.display = "block";
            audioSelect.innerHTML = hls.audioTracks.map((trk, idx) =>
              `<option value="${idx}" ${hls.audioTrack === idx ? 'selected' : ''}>${trk.name || trk.lang || "Audio " + (idx + 1)}</option>`
            ).join("");
            audioSelect.onchange = (e) => {
              hls.audioTrack = parseInt(e.target.value, 10);
            };
          } else if (audioSelect) {
            audioSelect.style.display = "none";
          }
        }
      });

      hls.on(window.Hls.Events.ERROR, (event, data) => {
        if (data.fatal) {
          switch (data.type) {
            case window.Hls.ErrorTypes.NETWORK_ERROR:
              if (!currentlyProxied && playbackUrl && /^https?:\/\//i.test(playbackUrl) && !playbackUrl.includes("/api/hls")) {
                const proxiedUrl = `${pfx}/api/hls?url=${encodeURIComponent(playbackUrl)}`;
                console.log("[LiveTV] Retrying stream via CORS /api/hls proxy:", proxiedUrl);
                this.streamVideo(proxiedUrl, videoEl, loaderEl, channel, embedEl, fallbackStep, true);
                return;
              }
              fallbackStream();
              break;
            case window.Hls.ErrorTypes.MEDIA_ERROR:
              hls.recoverMediaError();
              break;
            default:
              hls.destroy();
              this.hlsInstance = null;
              fallbackStream();
              break;
          }
        }
      });
    } else if (videoEl.canPlayType("application/vnd.apple.mpegurl")) {
      videoEl.src = playbackUrl;
      videoEl.addEventListener("loadedmetadata", () => {
        tryAutoplay();
      });
      videoEl.addEventListener("error", () => {
        if (!currentlyProxied && playbackUrl && /^https?:\/\//i.test(playbackUrl) && !playbackUrl.includes("/api/hls")) {
          const proxiedUrl = `${pfx}/api/hls?url=${encodeURIComponent(playbackUrl)}`;
          this.streamVideo(proxiedUrl, videoEl, loaderEl, channel, embedEl, fallbackStep, true);
          return;
        }
        fallbackStream();
      });
    } else {
      videoEl.src = playbackUrl;
      tryAutoplay();
    }
  }

  destroy() {
    if (this.hlsInstance) {
      this.hlsInstance.destroy();
      this.hlsInstance = null;
    }
    if (this.shakaPlayer) {
      this.shakaPlayer.destroy();
      this.shakaPlayer = null;
    }
    const embedEl = typeof document !== "undefined" ? document.getElementById("livetvEmbedFrame") : null;
    if (embedEl) {
      embedEl.src = "about:blank";
    }
  }
}

if (typeof window !== "undefined") {
  window.MovieshubLiveTV = MovieshubLiveTV;
}
