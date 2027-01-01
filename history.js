// Daily Video History Log & Topic Registry
const PODCAST_HISTORY = [
  {
    "episode": 1,
    "topic": "Whispers in the Willow: Mastering Evocative Nature Vocabulary",
    "date": "2026-10-15T20:17:43.547653",
    "duration_sec": 1289.81,
    "duration_min": 21.5,
    "video_file": "podcast_ep1_20261015_195739.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 2,
    "topic": "The Scent of Old Books: Cultivating Vocabulary for Cozy Atmospheres",
    "date": "2026-10-16T19:57:31.093975",
    "duration_sec": 1270.44,
    "duration_min": 21.17,
    "video_file": "podcast_ep2_20261016_193747.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 3,
    "topic": "Velvet Nights & Luminous Language: Describing Celestial Wonders",
    "date": "2026-10-17T18:59:40.726828",
    "duration_sec": 1339.75,
    "duration_min": 22.33,
    "video_file": "podcast_ep3_20261017_183933.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 4,
    "topic": "The Art of the Hearth: Cozy Vocabulary for Winter's Embrace",
    "date": "2026-10-18T19:00:15.980208",
    "duration_sec": 1295.38,
    "duration_min": 21.59,
    "video_file": "podcast_ep4_20261018_184522.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 5,
    "topic": "Candlelight Tales: Painting Pictures with Evocative Adjectives",
    "date": "2026-10-19T21:31:33.536959",
    "duration_sec": 1299.89,
    "duration_min": 21.66,
    "video_file": "podcast_ep5_20261019_211120.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 6,
    "topic": "The Gentle Art of 'Show, Don't Tell': Painting Vivid Scenes with Sensory Details",
    "date": "2026-10-20T20:23:21.330063",
    "duration_sec": 1354.51,
    "duration_min": 22.58,
    "video_file": "podcast_ep6_20261020_200339.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 7,
    "topic": "Rivers of Reverie: Weaving Words for Calm & Flow",
    "date": "2026-10-21T20:36:19.046210",
    "duration_sec": 1392.07,
    "duration_min": 23.2,
    "video_file": "podcast_ep7_20261021_201620.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 8,
    "topic": "Sipping Stories: Vocabulary for Comforting Beverages & Warmth",
    "date": "2026-10-22T20:27:42.365059",
    "duration_sec": 1349.06,
    "duration_min": 22.48,
    "video_file": "podcast_ep8_20261022_201413.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 9,
    "topic": "The Language of Luminescence: Illuminating Your Descriptions with Light and Shadow",
    "date": "2026-10-23T20:20:28.623761",
    "duration_sec": 1397.23,
    "duration_min": 23.29,
    "video_file": "podcast_ep9_20261023_200011.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 10,
    "topic": "Echoes in the Attic: Unlocking Vocabulary for Nostalgia and Memory",
    "date": "2026-10-24T19:18:33.390752",
    "duration_sec": 1262.4,
    "duration_min": 21.04,
    "video_file": "podcast_ep10_20261024_185422.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 11,
    "topic": "Whispers of the Woods: Cultivating Vocabulary for Enchanted Forests",
    "date": "2026-10-25T19:37:44.397324",
    "duration_sec": 1417.32,
    "duration_min": 23.62,
    "video_file": "podcast_ep11_20261025_190909.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 12,
    "topic": "The Alchemy of Ambiance: Crafting Cozy Feelings with Sound and Scent Vocabulary",
    "date": "2026-10-26T21:28:09.426644",
    "duration_sec": 1289.81,
    "duration_min": 21.5,
    "video_file": "podcast_ep12_20261026_210658.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 13,
    "topic": "Midnight Bloom: Unlocking Poetic Language for Dreamy Nightscapes",
    "date": "2026-10-27T21:15:31.080846",
    "duration_sec": 1336.51,
    "duration_min": 22.28,
    "video_file": "podcast_ep13_20261027_204925.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 14,
    "topic": "Twilight's Embrace: Mastering Vocabulary for the Transition from Day to Night",
    "date": "2026-10-28T21:33:45.484966",
    "duration_sec": 1400.02,
    "duration_min": 23.33,
    "video_file": "podcast_ep14_20261028_211244.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 15,
    "topic": "The Weaver's Touch: Crafting Rich Narratives with Descriptive Verbs",
    "date": "2026-10-29T21:32:47.622558",
    "duration_sec": 1354.7,
    "duration_min": 22.58,
    "video_file": "podcast_ep15_20261029_211641.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 16,
    "topic": "Stardust & Silk: Weaving Words for Magical Textures and Feelings",
    "date": "2026-10-30T21:18:01.670790",
    "duration_sec": 1441.65,
    "duration_min": 24.03,
    "video_file": "podcast_ep16_20261030_205717.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 17,
    "topic": "Moonbeams & Muted Melodies: Evocative Language for Subtle Sounds",
    "date": "2026-10-31T20:30:12.331909",
    "duration_sec": 1358.18,
    "duration_min": 22.64,
    "video_file": "podcast_ep17_20261031_200954.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 18,
    "topic": "Flickering Embers & Fading Light: Crafting Vocabulary for Comforting Endings",
    "date": "2026-11-01T20:59:47.992729",
    "duration_sec": 1260.96,
    "duration_min": 21.02,
    "video_file": "podcast_ep18_20261101_204031.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 19,
    "topic": "Glimmering Gowns & Gossamer Whispers: Evocative Language for Elegant Evenings",
    "date": "2026-11-02T23:58:12.750720",
    "duration_sec": 1348.37,
    "duration_min": 22.47,
    "video_file": "podcast_ep19_20261102_233851.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 20,
    "topic": "The Quiet Art of 'Sondering': Expanding Vocabulary for Shared Human Experiences",
    "date": "2026-11-03T22:07:27.888148",
    "duration_sec": 1258.94,
    "duration_min": 20.98,
    "video_file": "podcast_ep20_20261103_215313.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 21,
    "topic": "The Symphony of Silence: Mastering Vocabulary for Tranquil Ambiance",
    "date": "2026-11-04T22:35:33.677543",
    "duration_sec": 1320.79,
    "duration_min": 22.01,
    "video_file": "podcast_ep21_20261104_221630.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 22,
    "topic": "The Lullaby of Lace: Unfurling Vocabulary for Delicate Details and Soft Textures",
    "date": "2026-11-05T22:54:57.980346",
    "duration_sec": 1245.31,
    "duration_min": 20.76,
    "video_file": "podcast_ep22_20261105_224015.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 23,
    "topic": "Whispers on the Water: Evocative Language for Calm Rivers and Serene Lakes",
    "date": "2026-11-06T22:00:23.261798",
    "duration_sec": 1304.28,
    "duration_min": 21.74,
    "video_file": "podcast_ep23_20261106_214124.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 24,
    "topic": "The Secret Language of Stillness: Mastering Vocabulary for Profound Peace",
    "date": "2026-11-07T20:41:24.281055",
    "duration_sec": 1297.7,
    "duration_min": 21.63,
    "video_file": "podcast_ep24_20261107_202230.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 25,
    "topic": "The Gardener's Glossary: Cultivating Rich Vocabulary for Tranquil Outdoor Spaces",
    "date": "2026-11-08T21:02:02.475854",
    "duration_sec": 1416.12,
    "duration_min": 23.6,
    "video_file": "podcast_ep25_20261108_204029.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 26,
    "topic": "Lingering Light & Luminous Lore: Crafting Vocabulary for Golden Hour Magic",
    "date": "2026-11-10T00:39:20.465160",
    "duration_sec": 1292.38,
    "duration_min": 21.54,
    "video_file": "podcast_ep26_20261110_002045.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 27,
    "topic": "Beneath the Boughs: Unlocking Vocabulary for Cozy Forest Retreats",
    "date": "2026-11-10T22:10:38.110906",
    "duration_sec": 1338.74,
    "duration_min": 22.31,
    "video_file": "podcast_ep27_20261110_215202.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 28,
    "topic": "The Weaver's Whisper: Crafting Character Through Subtle Descriptions",
    "date": "2026-11-11T23:12:42.168140",
    "duration_sec": 1261.15,
    "duration_min": 21.02,
    "video_file": "podcast_ep28_20261111_225301.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 29,
    "topic": "The Art of the Unspoken: Evocative Vocabulary for Subtle Emotions and Gentle Gestures",
    "date": "2026-11-12T22:35:08.344461",
    "duration_sec": 1462.68,
    "duration_min": 24.38,
    "video_file": "podcast_ep29_20261112_222121.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 30,
    "topic": "The Language of Gentle Rains: Evocative Vocabulary for Cozy Downpours",
    "date": "2026-11-13T22:16:01.231255",
    "duration_sec": 1266.41,
    "duration_min": 21.11,
    "video_file": "podcast_ep30_20261113_220410.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 31,
    "topic": "The Gentle Alchemy of 'Hygge' Vocabulary: Cultivating Contentment in Your Words",
    "date": "2026-11-14T21:05:44.195387",
    "duration_sec": 1346.73,
    "duration_min": 22.45,
    "video_file": "podcast_ep31_20261114_205017.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 32,
    "topic": "The Whispering Wind: Unlocking Vocabulary for Gentle Breezes and Their Melodies",
    "date": "2026-11-15T21:22:52.841590",
    "duration_sec": 1232.62,
    "duration_min": 20.54,
    "video_file": "podcast_ep32_20261115_210814.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 33,
    "topic": "Ethereal Evenings: Unlocking Vocabulary for Dreamy Atmospheres",
    "date": "2026-11-17T00:35:23.972028",
    "duration_sec": 1371.69,
    "duration_min": 22.86,
    "video_file": "podcast_ep33_20261117_002123.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 34,
    "topic": "The Luminescent Labyrinth: Navigating Vocabulary for Intricate & Enchanting Interiors",
    "date": "2026-11-17T23:57:36.577957",
    "duration_sec": 1392.1,
    "duration_min": 23.2,
    "video_file": "podcast_ep34_20261117_233552.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 35,
    "topic": "The Gilded Glossary: Polishing Your Prose with Words of Refined Elegance",
    "date": "2026-11-18T23:16:01.733857",
    "duration_sec": 1290.36,
    "duration_min": 21.51,
    "video_file": "podcast_ep35_20261118_225941.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 36,
    "topic": "Velvet Nights & Starry Slumber: Vocabulary for Deep Rest & Tranquil Dreams",
    "date": "2026-11-19T23:26:56.062877",
    "duration_sec": 1285.7,
    "duration_min": 21.43,
    "video_file": "podcast_ep36_20261119_230823.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 37,
    "topic": "The Quiet Art of 'Hiraeth': Unlocking Vocabulary for Nostalgia and Longing for Home",
    "date": "2026-11-20T22:59:13.469293",
    "duration_sec": 1298.33,
    "duration_min": 21.64,
    "video_file": "podcast_ep37_20261120_224413.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 38,
    "topic": "Candlelit Comforts: Vocabulary for Cozy Hearthside Moments",
    "date": "2026-11-21T22:04:17.764246",
    "duration_sec": 1336.94,
    "duration_min": 22.28,
    "video_file": "podcast_ep38_20261121_214525.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 39,
    "topic": "The Language of Lingering Dusk: Mastering Vocabulary for the Fading Light",
    "date": "2026-11-22T22:11:55.603248",
    "duration_sec": 1356.6,
    "duration_min": 22.61,
    "video_file": "podcast_ep39_20261122_215542.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 40,
    "topic": "The Language of Gentle Touches: Unlocking Vocabulary for Subtle Physical Sensations",
    "date": "2026-11-24T03:11:43.912348",
    "duration_sec": 1274.54,
    "duration_min": 21.24,
    "video_file": "podcast_ep40_20261124_025851.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 41,
    "topic": "The Lullaby of Lunar Light: Evocative Language for Celestial Calm",
    "date": "2026-11-25T01:09:17.549886",
    "duration_sec": 1271.62,
    "duration_min": 21.19,
    "video_file": "podcast_ep41_20261125_005650.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 42,
    "topic": "Whispers of the Waning Moon: Evocative Vocabulary for Subtle Shifts in Light and Mood",
    "date": "2026-11-26T00:49:35.055176",
    "duration_sec": 1266.74,
    "duration_min": 21.11,
    "video_file": "podcast_ep42_20261126_003343.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 43,
    "topic": "The Scent of Serenity: Unlocking Vocabulary for Olfactory Immersion",
    "date": "2026-11-27T01:00:25.126826",
    "duration_sec": 1261.73,
    "duration_min": 21.03,
    "video_file": "podcast_ep43_20261127_004218.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 44,
    "topic": "The Whispering Hearth: Cultivating Vocabulary for Cozy Interior Atmospheres",
    "date": "2026-11-28T00:20:17.292331",
    "duration_sec": 1250.57,
    "duration_min": 20.84,
    "video_file": "podcast_ep44_20261128_000849.mp4",
    "platform": "None"
  },
  {
    "episode": 45,
    "topic": "The Gentle Art of 'Aurorium': Crafting Vocabulary for Soft, Diffused Light and Its Emotional Resonance",
    "date": "2026-11-28T22:48:45.340992",
    "duration_sec": 1191.43,
    "duration_min": 19.86,
    "video_file": "podcast_ep45_20261128_223135.mp4",
    "platform": "None"
  },
  {
    "episode": 46,
    "topic": "The Ebb and Flow of Emotion: Mastering Nuanced Vocabulary for Inner Landscapes",
    "date": "2026-11-29T23:02:03.387794",
    "duration_sec": 1229.06,
    "duration_min": 20.48,
    "video_file": "podcast_ep46_20261129_224647.mp4",
    "platform": "None"
  },
  {
    "episode": 47,
    "topic": "The Gentle Art of 'Solitude Bloom': Cultivating Vocabulary for Self-Nourishment and Inner Peace",
    "date": "2026-12-01T07:19:47.949488",
    "duration_sec": 1303.25,
    "duration_min": 21.72,
    "video_file": "podcast_ep47_20261201_070856.mp4",
    "platform": "None"
  },
  {
    "episode": 48,
    "topic": "The Gossamer Grammar of Gentle Narratives: Weaving Subtlety into Your Stories",
    "date": "2026-12-02T14:15:29.201876",
    "duration_sec": 1295.23,
    "duration_min": 21.59,
    "video_file": "podcast_ep48_20261202_140019.mp4",
    "platform": "None"
  },
  {
    "episode": 49,
    "topic": "The Whispering Old Lighthouse",
    "date": "2026-12-03T18:55:32.142366",
    "duration_sec": 1397.69,
    "duration_min": 23.29,
    "video_file": "podcast_ep49_20261203_184310.mp4",
    "platform": "None"
  },
  {
    "episode": 50,
    "topic": "The Gentle Art of 'Komorebi': Capturing Fleeting Sunlight Through Leaves",
    "date": "2026-12-04T23:38:33.429442",
    "duration_sec": 1251.38,
    "duration_min": 20.86,
    "video_file": "podcast_ep50_20261204_232420.mp4",
    "platform": "None"
  },
  {
    "episode": 51,
    "topic": "The Alchemy of Ambiance: Crafting Vocabulary for Cozy Transitional Moments",
    "date": "2026-12-05T22:57:52.933408",
    "duration_sec": 1249.37,
    "duration_min": 20.82,
    "video_file": "podcast_ep51_20261205_224454.mp4",
    "platform": "None"
  },
  {
    "episode": 52,
    "topic": "The Gentle Murmur of Memories: Evocative Vocabulary for Nostalgic Recollections",
    "date": "2026-12-06T23:10:44.107414",
    "duration_sec": 1340.69,
    "duration_min": 22.34,
    "video_file": "podcast_ep52_20261206_225146.mp4",
    "platform": "None"
  },
  {
    "episode": 53,
    "topic": "The Language of Quiet Delights: Unlocking Vocabulary for Small Joys and Subtle Pleasures",
    "date": "2026-12-08T05:34:29.230347",
    "duration_sec": 1221.41,
    "duration_min": 20.36,
    "video_file": "podcast_ep53_20261208_051637.mp4",
    "platform": "None"
  },
  {
    "episode": 54,
    "topic": "The Hush of Hidden Worlds: Vocabulary for Secret Gardens and Whispering Libraries",
    "date": "2026-12-09T02:16:40.379096",
    "duration_sec": 1222.85,
    "duration_min": 20.38,
    "video_file": "podcast_ep54_20261209_015941.mp4",
    "platform": "None"
  },
  {
    "episode": 55,
    "topic": "The Sylvan Symphony: Unlocking Vocabulary for Enchanting Woodland Whispers",
    "date": "2026-12-10T06:32:28.319864",
    "duration_sec": 1245.84,
    "duration_min": 20.76,
    "video_file": "podcast_ep55_20261210_062108.mp4",
    "platform": "None"
  },
  {
    "episode": 56,
    "topic": "The Glimmering Glossary of Gentle Gestures: Unlocking Nuance in Silent Communication",
    "date": "2026-12-11T08:26:05.875673",
    "duration_sec": 1277.02,
    "duration_min": 21.28,
    "video_file": "podcast_ep56_20261211_080837.mp4",
    "platform": "None"
  },
  {
    "episode": 57,
    "topic": "The Luminous Tapestry: Weaving Vocabulary for Enchanting Evening Skies",
    "date": "2026-12-12T08:30:11.902754",
    "duration_sec": 1245.79,
    "duration_min": 20.76,
    "video_file": "podcast_ep57_20261212_081855.mp4",
    "platform": "None"
  },
  {
    "episode": 58,
    "topic": "The Stillness Between Breaths: Vocabulary for Profound Quiet and Inner Calm",
    "date": "2026-12-13T06:46:47.670809",
    "duration_sec": 1248.02,
    "duration_min": 20.8,
    "video_file": "podcast_ep58_20261213_063228.mp4",
    "platform": "None"
  },
  {
    "episode": 59,
    "topic": "The Antique Clockmaker's Workshop",
    "date": "2026-12-14T06:50:22.431964",
    "duration_sec": 1281.21,
    "duration_min": 21.35,
    "video_file": "podcast_ep59_20261214_063558.mp4",
    "platform": "None"
  },
  {
    "episode": 60,
    "topic": "The Gentle Art of 'Umbra': Mastering Vocabulary for Enchanting Shadows and Subtle Mystery",
    "date": "2026-12-15T13:08:57.349283",
    "duration_sec": 1278.98,
    "duration_min": 21.32,
    "video_file": "podcast_ep60_20261215_125410.mp4",
    "platform": "None"
  },
  {
    "episode": 61,
    "topic": "The Lullaby of Loam: Unlocking Vocabulary for Earthy Comforts & Gentle Growth",
    "date": "2026-12-16T08:00:35.720278",
    "duration_sec": 1265.09,
    "duration_min": 21.08,
    "video_file": "podcast_ep61_20261216_074442.mp4",
    "platform": "None"
  },
  {
    "episode": 62,
    "topic": "The Glimmering Glossary of Gentle Ripples: Mastering Vocabulary for Serene Waterways",
    "date": "2026-12-16T23:20:03.941014",
    "duration_sec": 1164.53,
    "duration_min": 19.41,
    "video_file": "podcast_ep62_20261216_230942.mp4",
    "platform": "None"
  },
  {
    "episode": 63,
    "topic": "The Quiet Hum of Hearth & Home: Vocabulary for Comforting Domesticity",
    "date": "2026-12-17T20:59:30.085220",
    "duration_sec": 1283.9,
    "duration_min": 21.4,
    "video_file": "podcast_ep63_20261217_204050.mp4",
    "platform": "None"
  },
  {
    "episode": 64,
    "topic": "The Weaver's Whisper: Crafting Vocabulary for Intricate Textures & Tactile Delights",
    "date": "2026-12-18T20:55:12.970571",
    "duration_sec": 1239.1,
    "duration_min": 20.65,
    "video_file": "podcast_ep64_20261218_204033.mp4",
    "platform": "None"
  },
  {
    "episode": 65,
    "topic": "A Midnight Walk Through the Old Town",
    "date": "2026-12-19T20:13:35.509807",
    "duration_sec": 1401.02,
    "duration_min": 23.35,
    "video_file": "podcast_ep65_20261219_195503.mp4",
    "platform": "None"
  },
  {
    "episode": 66,
    "topic": "The Secret Garden on the Hillside",
    "date": "2026-12-20T20:31:27.353548",
    "duration_sec": 1401.82,
    "duration_min": 23.36,
    "video_file": "podcast_ep66_20261220_201306.mp4",
    "platform": "None"
  },
  {
    "episode": 67,
    "topic": "The Alchemy of Auras: Unlocking Vocabulary for Subtle Energetic Ambiance",
    "date": "2026-12-21T23:24:07.280077",
    "duration_sec": 1194.74,
    "duration_min": 19.91,
    "video_file": "podcast_ep67_20261221_231020.mp4",
    "platform": "None"
  },
  {
    "episode": 68,
    "topic": "The Language of Lingering Twilight: Evocative Words for the Hour Between Day and Night",
    "date": "2026-12-22T21:51:32.658065",
    "duration_sec": 1263.69,
    "duration_min": 21.06,
    "video_file": "podcast_ep68_20261222_213644.mp4",
    "platform": "None"
  },
  {
    "episode": 69,
    "topic": "The Lingering Melody of Silence: Mastering Vocabulary for Tranquil Respite",
    "date": "2026-12-23T21:39:22.310953",
    "duration_sec": 1139.28,
    "duration_min": 18.99,
    "video_file": "podcast_ep69_20261223_212619.mp4",
    "platform": "None"
  },
  {
    "episode": 70,
    "topic": "The Gentle Art of 'Chronos Whisper': Unlocking Vocabulary for the Passage of Time",
    "date": "2026-12-24T21:36:26.235547",
    "duration_sec": 1202.09,
    "duration_min": 20.03,
    "video_file": "podcast_ep70_20261224_212309.mp4",
    "platform": "None"
  },
  {
    "episode": 71,
    "topic": "The Starlight Weaver: Crafting Vocabulary for Celestial Dreams",
    "date": "2026-12-25T21:38:19.686757",
    "duration_sec": 1181.86,
    "duration_min": 19.7,
    "video_file": "podcast_ep71_20261225_212450.mp4",
    "platform": "None"
  },
  {
    "episode": 72,
    "topic": "The Ethereal Echo: Vocabulary for Fading Sounds and Lingering Impressions",
    "date": "2026-12-26T20:31:37.225245",
    "duration_sec": 1188.43,
    "duration_min": 19.81,
    "video_file": "podcast_ep72_20261226_201456.mp4",
    "platform": "None"
  },
  {
    "episode": 73,
    "topic": "The Lumina Bloom: Vocabulary for Soft, Shifting Light in Nature",
    "date": "2026-12-27T21:04:21.418815",
    "duration_sec": 1147.27,
    "duration_min": 19.12,
    "video_file": "podcast_ep73_20261227_205108.mp4",
    "platform": "None"
  },
  {
    "episode": 74,
    "topic": "The Velvet Murmur: Vocabulary for Soft Sounds and Soothing Ambiance",
    "date": "2026-12-29T00:57:32.722666",
    "duration_sec": 1168.73,
    "duration_min": 19.48,
    "video_file": "podcast_ep74_20261229_004218.mp4",
    "platform": "None"
  },
  {
    "episode": 75,
    "topic": "The Gentle Alchemy of 'Chiaroscuro': Painting with Light and Shadow in English",
    "date": "2026-12-29T22:34:37.575848",
    "duration_sec": 1190.04,
    "duration_min": 19.83,
    "video_file": "podcast_ep75_20261229_221755.mp4",
    "platform": "None"
  },
  {
    "episode": 76,
    "topic": "The Luminescence of Lunar Gardens: Vocabulary for Nocturnal Beauty",
    "date": "2026-12-30T22:34:11.377859",
    "duration_sec": 1371.65,
    "duration_min": 22.86,
    "video_file": "podcast_ep76_20261230_221606.mp4",
    "platform": "None"
  },
  {
    "episode": 77,
    "topic": "The Gossamer Glow: Unlocking Vocabulary for Subtle Illumination & Inner Radiance",
    "date": "2026-12-31T22:11:57.612822",
    "duration_sec": 1374.43,
    "duration_min": 22.91,
    "video_file": "podcast_ep77_20261231_220029.mp4",
    "platform": "None"
  },
  {
    "episode": 78,
    "topic": "The Whispering Willow's Wisdom: Unlocking Vocabulary for Gentle Resilience and Quiet Strength",
    "date": "2027-01-01T22:34:47.711052",
    "duration_sec": 1411.37,
    "duration_min": 23.52,
    "video_file": "podcast_ep78_20270101_222239.mp4",
    "platform": "None"
  }
];
if (typeof module !== 'undefined' && module.exports) { module.exports = PODCAST_HISTORY; }
if (typeof window !== 'undefined') { window.PODCAST_HISTORY = PODCAST_HISTORY; }
