import { useState } from 'react'

const cakes = [
  { "id": 1,  "name": "Elegant Anniversary Cakes 2",  "flavor": "Rich Dark Ganache",   "theme": "Anniversary Cakes",    "image": "/All Cakes/Anniversary Cakes/503799503_722640247367977_9042435172518176674_n.jpg" },
  { "id": 2,  "name": "Elegant Anniversary Cakes 3",  "flavor": "Fresh Strawberry",     "theme": "Anniversary Cakes",    "image": "/All Cakes/Anniversary Cakes/506140949_713965968235405_5677857444211949879_n.jpg" },
  { "id": 3,  "name": "Elegant Anniversary Cakes 4",  "flavor": "Chocolate Mousse",     "theme": "Anniversary Cakes",    "image": "/All Cakes/Anniversary Cakes/506387818_714720668159935_6571593041590478712_n.jpg" },
  { "id": 4,  "name": "Elegant Anniversary Cakes 5",  "flavor": "Vanilla Bean",         "theme": "Anniversary Cakes",    "image": "/All Cakes/Anniversary Cakes/627882766_913586684939998_433094369396344257_n.jpg" },
  { "id": 5,  "name": "Elegant Birthday Cakes 6",     "flavor": "Red Velvet",           "theme": "Birthday Cakes",       "image": "/All Cakes/Birthday Cakes/491999465_676184758680193_6570415724629779588_n.jpg" },
  { "id": 6,  "name": "Elegant Birthday Cakes 7",     "flavor": "Classic Vanilla",      "theme": "Birthday Cakes",       "image": "/All Cakes/Birthday Cakes/493395103_676984985266837_2566977520207346844_n.jpg" },
  { "id": 7,  "name": "Elegant Birthday Cakes 8",     "flavor": "Rich Dark Ganache",    "theme": "Birthday Cakes",       "image": "/All Cakes/Birthday Cakes/494676459_680834661548536_5365909354088542973_n.jpg" },
  { "id": 8,  "name": "Elegant Birthday Cakes 9",     "flavor": "Fresh Strawberry",     "theme": "Birthday Cakes",       "image": "/All Cakes/Birthday Cakes/495178848_687441057554563_3417146099945924739_n.jpg" },
  { "id": 9,  "name": "Elegant Birthday Cakes 10",    "flavor": "Chocolate Mousse",     "theme": "Birthday Cakes",       "image": "/All Cakes/Birthday Cakes/496312801_706019272363408_6404971355766520928_n.jpg" },
  { "id": 10, "name": "Elegant Birthday Cakes 11",    "flavor": "Vanilla Bean",         "theme": "Birthday Cakes",       "image": "/All Cakes/Birthday Cakes/496724627_726635280301807_4928848529014193300_n.jpg" },
  { "id": 11, "name": "Elegant Birthday Cakes 12",    "flavor": "Red Velvet",           "theme": "Birthday Cakes",       "image": "/All Cakes/Birthday Cakes/497724803_692870243678311_8966247449784572450_n.jpg" },
  { "id": 12, "name": "Elegant Birthday Cakes 13",    "flavor": "Classic Vanilla",      "theme": "Birthday Cakes",       "image": "/All Cakes/Birthday Cakes/499264776_721124330852902_1261380119231187060_n.jpg" },
  { "id": 13, "name": "Elegant Birthday Cakes 14",    "flavor": "Rich Dark Ganache",    "theme": "Birthday Cakes",       "image": "/All Cakes/Birthday Cakes/499402964_696791409952861_5626980374932815375_n.jpg" },
  { "id": 14, "name": "Elegant Birthday Cakes 15",    "flavor": "Fresh Strawberry",     "theme": "Birthday Cakes",       "image": "/All Cakes/Birthday Cakes/499982556_697655449866457_2149558608353300354_n.jpg" },
  { "id": 15, "name": "Elegant Birthday Cakes 16",    "flavor": "Chocolate Mousse",     "theme": "Birthday Cakes",       "image": "/All Cakes/Birthday Cakes/503808147_707553452209990_6014366201906178735_n.jpg" },
  { "id": 16, "name": "Elegant Birthday Cakes 17",    "flavor": "Vanilla Bean",         "theme": "Birthday Cakes",       "image": "/All Cakes/Birthday Cakes/506300253_713964098235592_2650221789754198619_n.jpg" },
  { "id": 17, "name": "Elegant Birthday Cakes 18",    "flavor": "Red Velvet",           "theme": "Birthday Cakes",       "image": "/All Cakes/Birthday Cakes/506760827_722640294034639_4445308751069313322_n.jpg" },
  { "id": 18, "name": "Elegant Birthday Cakes 19",    "flavor": "Classic Vanilla",      "theme": "Birthday Cakes",       "image": "/All Cakes/Birthday Cakes/508347231_719642187667783_5180239676771727080_n.jpg" },
  { "id": 19, "name": "Elegant Birthday Cakes 20",    "flavor": "Rich Dark Ganache",    "theme": "Birthday Cakes",       "image": "/All Cakes/Birthday Cakes/515438133_736548605977141_5158669559790969902_n.jpg" },
  { "id": 20, "name": "Elegant Birthday Cakes 21",    "flavor": "Fresh Strawberry",     "theme": "Birthday Cakes",       "image": "/All Cakes/Birthday Cakes/515490875_735868562711812_3690911091741623190_n.jpg" },
  { "id": 21, "name": "Elegant Birthday Cakes 22",    "flavor": "Chocolate Mousse",     "theme": "Birthday Cakes",       "image": "/All Cakes/Birthday Cakes/515501516_753458547619480_2098176339716550392_n.jpg" },
  { "id": 22, "name": "Elegant Birthday Cakes 23",    "flavor": "Vanilla Bean",         "theme": "Birthday Cakes",       "image": "/All Cakes/Birthday Cakes/526745080_758422820456386_2128381404509160092_n.jpg" },
  { "id": 23, "name": "Elegant Birthday Cakes 24",    "flavor": "Red Velvet",           "theme": "Birthday Cakes",       "image": "/All Cakes/Birthday Cakes/527447192_757595227205812_4318171442951773635_n.jpg" },
  { "id": 24, "name": "Elegant Birthday Cakes 25",    "flavor": "Classic Vanilla",      "theme": "Birthday Cakes",       "image": "/All Cakes/Birthday Cakes/538044258_776111118687556_5624234946897743318_n.jpg" },
  { "id": 25, "name": "Elegant Birthday Cakes 26",    "flavor": "Rich Dark Ganache",    "theme": "Birthday Cakes",       "image": "/All Cakes/Birthday Cakes/545572619_787337647564903_6293295439716336525_n.jpg" },
  { "id": 26, "name": "Elegant Birthday Cakes 27",    "flavor": "Fresh Strawberry",     "theme": "Birthday Cakes",       "image": "/All Cakes/Birthday Cakes/549324490_818753981089936_7715617284829851690_n.jpg" },
  { "id": 27, "name": "Elegant Birthday Cakes 28",    "flavor": "Chocolate Mousse",     "theme": "Birthday Cakes",       "image": "/All Cakes/Birthday Cakes/552519134_800348509597150_2511137434763759332_n.jpg" },
  { "id": 28, "name": "Elegant Birthday Cakes 29",    "flavor": "Vanilla Bean",         "theme": "Birthday Cakes",       "image": "/All Cakes/Birthday Cakes/553051149_799419103023424_5558414192891930996_n.jpg" },
  { "id": 29, "name": "Elegant Birthday Cakes 30",    "flavor": "Red Velvet",           "theme": "Birthday Cakes",       "image": "/All Cakes/Birthday Cakes/556461835_806664325632235_3543058818031468368_n.jpg" },
  { "id": 30, "name": "Elegant Birthday Cakes 31",    "flavor": "Classic Vanilla",      "theme": "Birthday Cakes",       "image": "/All Cakes/Birthday Cakes/558634534_811304501834884_8889298935769224783_n.jpg" },
  { "id": 31, "name": "Elegant Birthday Cakes 32",    "flavor": "Rich Dark Ganache",    "theme": "Birthday Cakes",       "image": "/All Cakes/Birthday Cakes/558778041_811304848501516_2610118279405234605_n.jpg" },
  { "id": 32, "name": "Elegant Birthday Cakes 33",    "flavor": "Fresh Strawberry",     "theme": "Birthday Cakes",       "image": "/All Cakes/Birthday Cakes/558890192_811304768501524_3329782609879992535_n.jpg" },
  { "id": 33, "name": "Elegant Birthday Cakes 34",    "flavor": "Chocolate Mousse",     "theme": "Birthday Cakes",       "image": "/All Cakes/Birthday Cakes/561248787_818753967756604_2397874662196192722_n.jpg" },
  { "id": 34, "name": "Elegant Birthday Cakes 35",    "flavor": "Vanilla Bean",         "theme": "Birthday Cakes",       "image": "/All Cakes/Birthday Cakes/566240319_827748516857149_2869087827182954096_n.jpg" },
  { "id": 35, "name": "Elegant Birthday Cakes 36",    "flavor": "Red Velvet",           "theme": "Birthday Cakes",       "image": "/All Cakes/Birthday Cakes/571289867_832763969688937_7622388487168647575_n.jpg" },
  { "id": 36, "name": "Elegant Birthday Cakes 37",    "flavor": "Classic Vanilla",      "theme": "Birthday Cakes",       "image": "/All Cakes/Birthday Cakes/573076309_832018063096861_178449053086478266_n.jpg" },
  { "id": 37, "name": "Elegant Birthday Cakes 38",    "flavor": "Rich Dark Ganache",    "theme": "Birthday Cakes",       "image": "/All Cakes/Birthday Cakes/574942664_837332195898781_20805550510635474_n.jpg" },
  { "id": 38, "name": "Elegant Birthday Cakes 39",    "flavor": "Fresh Strawberry",     "theme": "Birthday Cakes",       "image": "/All Cakes/Birthday Cakes/576930203_836546905977310_164782021451475672_n.jpg" },
  { "id": 39, "name": "Elegant Birthday Cakes 40",    "flavor": "Chocolate Mousse",     "theme": "Birthday Cakes",       "image": "/All Cakes/Birthday Cakes/584438279_849992741299393_566890416338695894_n.jpg" },
  { "id": 40, "name": "Elegant Birthday Cakes 41",    "flavor": "Vanilla Bean",         "theme": "Birthday Cakes",       "image": "/All Cakes/Birthday Cakes/590216150_859283420370325_9006361583412931637_n.jpg" },
  { "id": 41, "name": "Elegant Birthday Cakes 42",    "flavor": "Red Velvet",           "theme": "Birthday Cakes",       "image": "/All Cakes/Birthday Cakes/640701449_927818950183438_1053084497308943774_n.jpg" },
  { "id": 42, "name": "Elegant Birthday Cakes 43",    "flavor": "Classic Vanilla",      "theme": "Birthday Cakes",       "image": "/All Cakes/Birthday Cakes/642366588_931947386437261_2022515586774200644_n.jpg" },
  { "id": 43, "name": "Elegant Birthday Cakes 44",    "flavor": "Rich Dark Ganache",    "theme": "Birthday Cakes",       "image": "/All Cakes/Birthday Cakes/646877604_935355849429748_8782918989186748937_n.jpg" },
  { "id": 44, "name": "Elegant Birthday Cakes 45",    "flavor": "Fresh Strawberry",     "theme": "Birthday Cakes",       "image": "/All Cakes/Birthday Cakes/658535164_956938540604812_6396690406509701439_n.jpg" },
  { "id": 45, "name": "Elegant Birthday Cakes 46",    "flavor": "Chocolate Mousse",     "theme": "Birthday Cakes",       "image": "/All Cakes/Birthday Cakes/666196473_962833623348637_6168826877123472307_n.jpg" },
  { "id": 46, "name": "Elegant Birthday Cakes 47",    "flavor": "Vanilla Bean",         "theme": "Birthday Cakes",       "image": "/All Cakes/Birthday Cakes/668587252_964378949860771_1519932823372382348_n.jpg" },
  { "id": 47, "name": "Elegant Cupcakes 48",          "flavor": "Red Velvet",           "theme": "Cupcakes",             "image": "/All Cakes/Cupcakes/494196829_710811331884202_9163298649472798223_n.jpg" },
  { "id": 48, "name": "Elegant Cupcakes 49",          "flavor": "Classic Vanilla",      "theme": "Cupcakes",             "image": "/All Cakes/Cupcakes/504252944_710811315217537_3520106755835659425_n.jpg" },
  { "id": 49, "name": "Elegant Cupcakes 50",          "flavor": "Rich Dark Ganache",    "theme": "Cupcakes",             "image": "/All Cakes/Cupcakes/504256180_710811291884206_4833377173079285087_n.jpg" },
  { "id": 50, "name": "Elegant Cupcakes 51",          "flavor": "Fresh Strawberry",     "theme": "Cupcakes",             "image": "/All Cakes/Cupcakes/505134732_710811218550880_1714169966690122641_n.jpg" },
  { "id": 51, "name": "Elegant Cupcakes 52",          "flavor": "Chocolate Mousse",     "theme": "Cupcakes",             "image": "/All Cakes/Cupcakes/660311703_956939433938056_5615062770597196070_n.jpg" },
  { "id": 52, "name": "Elegant Custom Theme Cakes 53","flavor": "Vanilla Bean",         "theme": "Custom Theme Cakes",   "image": "/All Cakes/Custom Theme Cakes/490565403_674309692201033_1054571203675861424_n.jpg" },
  { "id": 53, "name": "Elegant Custom Theme Cakes 54","flavor": "Red Velvet",           "theme": "Custom Theme Cakes",   "image": "/All Cakes/Custom Theme Cakes/492489110_690808877217781_8336738495405123849_n.jpg" },
  { "id": 54, "name": "Elegant Custom Theme Cakes 55","flavor": "Classic Vanilla",      "theme": "Custom Theme Cakes",   "image": "/All Cakes/Custom Theme Cakes/494598762_725993273699341_3721875836079438557_n.jpg" },
  { "id": 55, "name": "Elegant Custom Theme Cakes 56","flavor": "Rich Dark Ganache",    "theme": "Custom Theme Cakes",   "image": "/All Cakes/Custom Theme Cakes/506350781_713172204981448_6409114918480397296_n.jpg" },
  { "id": 56, "name": "Elegant Custom Theme Cakes 57","flavor": "Fresh Strawberry",     "theme": "Custom Theme Cakes",   "image": "/All Cakes/Custom Theme Cakes/508375249_718650797766922_2004362124830812067_n.jpg" },
  { "id": 57, "name": "Elegant Custom Theme Cakes 58","flavor": "Chocolate Mousse",     "theme": "Custom Theme Cakes",   "image": "/All Cakes/Custom Theme Cakes/517194836_740359935596008_7871129932265606866_n.jpg" },
  { "id": 58, "name": "Elegant Custom Theme Cakes 59","flavor": "Vanilla Bean",         "theme": "Custom Theme Cakes",   "image": "/All Cakes/Custom Theme Cakes/518269232_741151588850176_6450682789243742841_n.jpg" },
  { "id": 59, "name": "Elegant Custom Theme Cakes 60","flavor": "Red Velvet",           "theme": "Custom Theme Cakes",   "image": "/All Cakes/Custom Theme Cakes/519397583_746143805017621_9168038023185003010_n.jpg" },
  { "id": 60, "name": "Elegant Custom Theme Cakes 61","flavor": "Classic Vanilla",      "theme": "Custom Theme Cakes",   "image": "/All Cakes/Custom Theme Cakes/533248051_770195139279154_1164272275847266979_n.jpg" },
  { "id": 61, "name": "Elegant Custom Theme Cakes 62","flavor": "Rich Dark Ganache",    "theme": "Custom Theme Cakes",   "image": "/All Cakes/Custom Theme Cakes/534958088_771031889195479_2548057669920863190_n.jpg" },
  { "id": 62, "name": "Elegant Custom Theme Cakes 63","flavor": "Fresh Strawberry",     "theme": "Custom Theme Cakes",   "image": "/All Cakes/Custom Theme Cakes/536278933_771851269113541_5422325980734604559_n.jpg" },
  { "id": 63, "name": "Elegant Custom Theme Cakes 64","flavor": "Chocolate Mousse",     "theme": "Custom Theme Cakes",   "image": "/All Cakes/Custom Theme Cakes/548144389_792971020334899_2317820824509035905_n.jpg" },
  { "id": 64, "name": "Elegant Custom Theme Cakes 65","flavor": "Vanilla Bean",         "theme": "Custom Theme Cakes",   "image": "/All Cakes/Custom Theme Cakes/550751452_797698196528848_3015944323983414410_n.jpg" },
  { "id": 65, "name": "Elegant Custom Theme Cakes 66","flavor": "Red Velvet",           "theme": "Custom Theme Cakes",   "image": "/All Cakes/Custom Theme Cakes/551865014_798657626432905_966030167798711880_n.jpg" },
  { "id": 66, "name": "Elegant Custom Theme Cakes 67","flavor": "Classic Vanilla",      "theme": "Custom Theme Cakes",   "image": "/All Cakes/Custom Theme Cakes/555112554_802130569418944_334149266768653199_n.jpg" },
  { "id": 67, "name": "Elegant Custom Theme Cakes 68","flavor": "Rich Dark Ganache",    "theme": "Custom Theme Cakes",   "image": "/All Cakes/Custom Theme Cakes/557146525_811304868501514_1341231145575608739_n.jpg" },
  { "id": 68, "name": "Elegant Custom Theme Cakes 69","flavor": "Fresh Strawberry",     "theme": "Custom Theme Cakes",   "image": "/All Cakes/Custom Theme Cakes/558671569_811304815168186_462075659891278832_n.jpg" },
  { "id": 69, "name": "Elegant Custom Theme Cakes 70","flavor": "Chocolate Mousse",     "theme": "Custom Theme Cakes",   "image": "/All Cakes/Custom Theme Cakes/558766592_805742885724379_6205418491802324206_n.jpg" },
  { "id": 70, "name": "Elegant Custom Theme Cakes 71","flavor": "Vanilla Bean",         "theme": "Custom Theme Cakes",   "image": "/All Cakes/Custom Theme Cakes/561189815_826420546989946_2185825241403506412_n.jpg" },
  { "id": 71, "name": "Elegant Custom Theme Cakes 72","flavor": "Red Velvet",           "theme": "Custom Theme Cakes",   "image": "/All Cakes/Custom Theme Cakes/565799807_817906794507988_7247926770046014871_n.jpg" },
  { "id": 72, "name": "Elegant Custom Theme Cakes 73","flavor": "Classic Vanilla",      "theme": "Custom Theme Cakes",   "image": "/All Cakes/Custom Theme Cakes/571773005_830390289926305_4306525600495429015_n.jpg" },
  { "id": 73, "name": "Elegant Custom Theme Cakes 74","flavor": "Rich Dark Ganache",    "theme": "Custom Theme Cakes",   "image": "/All Cakes/Custom Theme Cakes/586287991_849176324714368_4775709384321765693_n.jpg" },
  { "id": 74, "name": "Elegant Custom Theme Cakes 75","flavor": "Fresh Strawberry",     "theme": "Custom Theme Cakes",   "image": "/All Cakes/Custom Theme Cakes/642167351_929532286678771_7258886521018531777_n.jpg" },
  { "id": 75, "name": "Elegant Custom Theme Cakes 76","flavor": "Chocolate Mousse",     "theme": "Custom Theme Cakes",   "image": "/All Cakes/Custom Theme Cakes/655796602_950147611283905_2239202974655836940_n.jpg" },
  { "id": 76, "name": "Elegant Custom Theme Cakes 77","flavor": "Vanilla Bean",         "theme": "Custom Theme Cakes",   "image": "/All Cakes/Custom Theme Cakes/657472230_955460457419287_871278676488626632_n.jpg" },
  { "id": 77, "name": "Elegant Custom Theme Cakes 78","flavor": "Red Velvet",           "theme": "Custom Theme Cakes",   "image": "/All Cakes/Custom Theme Cakes/658982983_958614007103932_8957808155086281896_n.jpg" },
  { "id": 78, "name": "Elegant Other 79",             "flavor": "Classic Vanilla",      "theme": "Other",                "image": "/All Cakes/Other/494351451_681905624774773_4644200187908163642_n.jpg" },
  { "id": 79, "name": "Elegant Other 80",             "flavor": "Rich Dark Ganache",    "theme": "Other",                "image": "/All Cakes/Other/495286556_690078640624138_2521619337776967806_n.jpg" },
  { "id": 80, "name": "Elegant Other 81",             "flavor": "Fresh Strawberry",     "theme": "Other",                "image": "/All Cakes/Other/497735975_691633277135341_2835511593007777803_n.jpg" },
  { "id": 81, "name": "Elegant Other 82",             "flavor": "Chocolate Mousse",     "theme": "Other",                "image": "/All Cakes/Other/514196339_731729139792421_7970386646228339174_n.jpg" },
  { "id": 82, "name": "Elegant Other 83",             "flavor": "Vanilla Bean",         "theme": "Other",                "image": "/All Cakes/Other/514208067_728560253442643_8338010696832715528_n.jpg" },
  { "id": 83, "name": "Elegant Other 84",             "flavor": "Red Velvet",           "theme": "Other",                "image": "/All Cakes/Other/514433549_729436356688366_8048317253522219818_n.jpg" },
  { "id": 84, "name": "Elegant Other 85",             "flavor": "Classic Vanilla",      "theme": "Other",                "image": "/All Cakes/Other/515441546_760705363561465_5921372012767377225_n.jpg" },
  { "id": 85, "name": "Elegant Other 86",             "flavor": "Rich Dark Ganache",    "theme": "Other",                "image": "/All Cakes/Other/515496870_755015940797074_1782210002964044706_n.jpg" },
  { "id": 86, "name": "Elegant Other 87",             "flavor": "Fresh Strawberry",     "theme": "Other",                "image": "/All Cakes/Other/515558437_735251156106886_6723754947177191621_n.jpg" },
  { "id": 87, "name": "Elegant Other 88",             "flavor": "Chocolate Mousse",     "theme": "Other",                "image": "/All Cakes/Other/518288158_742130158752319_7149250598706161009_n.jpg" },
  { "id": 88, "name": "Elegant Other 89",             "flavor": "Vanilla Bean",         "theme": "Other",                "image": "/All Cakes/Other/524056887_751776294454372_4594837945771040169_n.jpg" },
  { "id": 89, "name": "Elegant Other 90",             "flavor": "Red Velvet",           "theme": "Other",                "image": "/All Cakes/Other/524805531_752593951039273_1082316356258261633_n.jpg" },
  { "id": 90, "name": "Elegant Other 91",             "flavor": "Classic Vanilla",      "theme": "Other",                "image": "/All Cakes/Other/538802221_775249632107038_8348491020880453503_n.jpg" },
  { "id": 91, "name": "Elegant Other 92",             "flavor": "Rich Dark Ganache",    "theme": "Other",                "image": "/All Cakes/Other/558146894_812284678403533_33705217075293600_n.jpg" },
  { "id": 92, "name": "Elegant Other 93",             "flavor": "Fresh Strawberry",     "theme": "Other",                "image": "/All Cakes/Other/561960049_813201494978518_1315408842855945419_n.jpg" },
]

const filters = ["All","Anniversary Cakes","Birthday Cakes","Cupcakes","Custom Theme Cakes","Other"]

function Gallery() {
  const [activeFilter, setActiveFilter] = useState("All")
  const [selectedImage, setSelectedImage] = useState(null)

  const filteredCakes = activeFilter === "All" ? cakes : cakes.filter(cake => cake.theme === activeFilter)

  return (
    <div className="min-h-screen pb-24">

      {/* Hero Header */}
      <section className="inner-hero">
        <div className="absolute w-96 h-96 rounded-full border border-white/[0.05] -top-32 -right-20" aria-hidden="true" />
        <div className="absolute w-64 h-64 rounded-full border border-white/[0.05] -bottom-20 -left-12" aria-hidden="true" />
        <div className="absolute w-48 h-48 rounded-full border border-[#eebb99]/[0.07] top-8 right-[25%]" aria-hidden="true" />
        <div className="relative z-10">
          <span className="inline-block py-1 px-4 rounded-full bg-white/[0.10] text-[#eebb99] text-xs font-bold tracking-widest uppercase mb-5 border border-white/[0.10]">
            Our Portfolio
          </span>
          <h1 className="text-4xl lg:text-5xl font-serif font-bold text-white mb-5">Our Masterpieces</h1>
          <p className="text-lg text-[#d4b9a8] max-w-2xl mx-auto font-light">
            Browse through our collection of handcrafted, 100% eggless creations.
            Every cake is baked completely from scratch.
          </p>
        </div>
      </section>

      {/* Filter Buttons */}
      <section className="py-10 px-8">
        <div className="flex justify-center gap-3 flex-wrap max-w-3xl mx-auto">
          {filters.map(filter => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeFilter === filter
                  ? 'bg-[#4a3f35] text-white shadow-md shadow-[#4a3f35]/20'
                  : 'bg-white text-[#6e5d50] border border-[#d6cdbd] hover:border-[#9e705b] hover:text-[#9e705b] hover:shadow-sm'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </section>

      {/* Cake Grid */}
      <section className="px-8 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {filteredCakes.map(cake => (
            <div
              key={cake.id}
              className="cake-card group rounded-2xl overflow-hidden bg-white shadow-sm cursor-pointer"
              onClick={() => setSelectedImage(cake.image)}
            >
              <div className="h-72 overflow-hidden relative">
                <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors z-10" />
                <img
                  src={cake.image}
                  alt={cake.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-6 relative">
                <h3 className="text-xl font-serif font-bold text-[#3b2d24] mb-1">{cake.name}</h3>
                <p className="text-[#9e705b] text-sm font-medium tracking-wide mb-3">{cake.flavor}</p>
                <div className="inline-block px-3 py-1 bg-[#fdf5f2] text-[#8c6b5d] text-xs font-semibold rounded-full uppercase tracking-wider">
                  {cake.theme}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-5xl max-h-[90vh] w-full flex justify-center items-center">
            <button
              className="absolute -top-12 right-0 text-white hover:text-[#eebb99] text-4xl font-light transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              &times;
            </button>
            <img
              src={selectedImage}
              alt="Expanded cake"
              className="max-w-full max-h-[85vh] object-contain rounded-xl shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        </div>
      )}

    </div>
  )
}

export default Gallery
