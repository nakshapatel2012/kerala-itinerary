const placesPart1 = [
    {
        id: "fort-kochi",
        name: "Fort Kochi",
        destination: "kochi",
        day: "Day 1",
        type: "heritage quarter",
        core: true,
        lat: 9.967569,
        lon: 76.2421901,
        overview:
            "Fort Kochi is the atmospheric old quarter where Portuguese, Dutch, Jewish, and British influences all sit inside a walkable seaside grid.",
        deepDive:
            "The appeal is not one monument but the whole fabric of the neighborhood: tiled roofs, fading mansions, art cafes, church facades, and the Arabian Sea constantly at the edge of the frame.",
        idealWindow: "Late afternoon to dusk",
        timeNeeded: "2-3 hours on foot",
        proTip:
            "Start near the waterfront, catch the fishing-net stretch at sunset, then drift inward toward the smaller lanes and cafes."
    },
    {
        id: "chinese-fishing-nets",
        name: "Chinese Fishing Nets",
        destination: "kochi",
        day: "Day 1",
        type: "waterfront icon",
        core: true,
        lat: 9.9681914,
        lon: 76.2421678,
        overview:
            "These cantilevered shore nets are Kochi's most recognizable visual signature and a direct reminder of the city's long maritime trading history.",
        deepDive:
            "What makes them memorable is the setting more than the mechanics: huge timber frames leaning over the water, evening silhouettes, and a shoreline that becomes very photogenic at golden hour.",
        idealWindow: "Sunset",
        timeNeeded: "30-45 minutes",
        proTip:
            "Pair this with a slow beach walk rather than treating it like a stand-alone stop."
    },
    {
        id: "mattancherry-palace",
        name: "Mattancherry Palace",
        destination: "kochi",
        day: "Day 2",
        type: "museum palace",
        core: true,
        lat: 9.9583508,
        lon: 76.2591812,
        overview:
            "Also called the Dutch Palace, this compact palace-museum is one of the best places in Kochi to connect royal Cochin history with colonial intervention.",
        deepDive:
            "Inside, the draw is the mural work and the layered architectural story: a Portuguese-built structure later renovated by the Dutch, now holding courtly artifacts and painted mythological scenes.",
        idealWindow: "Morning",
        timeNeeded: "45-60 minutes",
        proTip:
            "Visit before the synagogue and Jew Town so the whole Mattancherry cluster works as one tight heritage circuit."
    },
    {
        id: "paradesi-synagogue",
        name: "Paradesi Synagogue",
        destination: "kochi",
        day: "Day 2",
        type: "religious heritage",
        core: true,
        lat: 9.9574827,
        lon: 76.2593018,
        overview:
            "The Paradesi Synagogue anchors Kochi's Jewish heritage story and remains one of the city's most distinctive historical spaces.",
        deepDive:
            "Its interior reputation rests on details: hand-painted floor tiles, brass lamps, antique chandeliers, and the sense that this small room once sat inside a globally connected trading world.",
        idealWindow: "Morning to late morning",
        timeNeeded: "30-45 minutes",
        proTip:
            "Dress modestly and check opening rules before you go; this stop works best as part of the Mattancherry walk."
    },
    {
        id: "jew-town",
        name: "Jew Town",
        destination: "kochi",
        day: "Day 2",
        type: "heritage street",
        core: true,
        lat: 9.9562732,
        lon: 76.2601161,
        overview:
            "Jew Town is a slow, texture-rich street experience built around spice warehouses, antique stores, and some of Kochi's most layered trading-era architecture.",
        deepDive:
            "Even if you are not shopping, it is worth the walk for the atmosphere: weathered facades, warehouse doors, and the strong sense that this was once one of the city's key commercial arteries.",
        idealWindow: "Late morning",
        timeNeeded: "45-60 minutes",
        proTip:
            "Come after the palace and synagogue, then use a cafe or spice shop stop as a natural break before driving out."
    },
    {
        id: "marine-drive-kochi",
        name: "Marine Drive Kochi",
        destination: "kochi",
        day: "Day 2",
        type: "urban waterfront",
        core: false,
        approximate: true,
        lat: 9.981635,
        lon: 76.276486,
        overview:
            "Marine Drive is the modern Ernakulam counterpart to Fort Kochi: a city-front promenade with open water views and a more local evening rhythm.",
        deepDive:
            "It is not a heritage stop; it is a change of mood. The promenade, ferries, skyline, and casual crowd make it useful if you want a cleaner urban waterfront before leaving Kochi.",
        idealWindow: "Evening",
        timeNeeded: "30-60 minutes",
        proTip:
            "Use it only if you have time after the heritage circuit; it works better as a mood stop than a must-do."
    },
    {
        id: "santa-cruz-cathedral",
        name: "Santa Cruz Cathedral Basilica",
        destination: "kochi",
        day: "Day 1",
        type: "cathedral",
        core: false,
        lat: 9.9648102,
        lon: 76.2427674,
        overview:
            "Santa Cruz is one of Fort Kochi's strongest architectural stops, with a facade and interior that feel far grander than the street scale around it.",
        deepDive:
            "The basilica stands out for its painted interiors and Indo-European church styling. It adds depth to the Fort Kochi walk because it shows how religious architecture shaped the colonial quarter.",
        idealWindow: "Late afternoon",
        timeNeeded: "20-30 minutes",
        proTip:
            "Slip this into the Fort Kochi walk rather than making a dedicated detour."
    },
    {
        id: "alleppey-backwaters",
        name: "Alleppey Backwaters",
        destination: "alleppey",
        day: "Day 2-3",
        type: "backwater network",
        core: true,
        lat: 9.4981,
        lon: 76.3388,
        overview:
            "The backwaters are the core reason to stop in Alleppey: canals, paddy fields, lagoons, and village life unfolding at a floating pace.",
        deepDive:
            "This is less about ticking viewpoints and more about the feeling of the landscape. You are moving through a living water system where fishing nets, church towers, tiny jetties, and coconut groves keep appearing along the banks.",
        idealWindow: "From houseboat check-in through sunrise next day",
        timeNeeded: "One full afternoon and overnight",
        proTip:
            "Do not dilute this with too many shore stops. The houseboat itself is the attraction."
    },
    {
        id: "alleppey-beach",
        name: "Alleppey Beach",
        destination: "alleppey",
        day: "Day 4",
        type: "beachfront",
        core: false,
        lat: 9.4843775,
        lon: 76.3194978,
        overview:
            "Alleppey Beach gives you a quick sea-facing reset after the quiet inland water channels of the houseboat route.",
        deepDive:
            "The old pier remains and broad beachfront make it a different visual from the backwaters. It is not the main draw of Alleppey, but it works as a final stop if checkout is early and the road is cooperating.",
        idealWindow: "Early morning",
        timeNeeded: "20-40 minutes",
        proTip:
            "Keep this optional. It is the first thing to cut if you want an easier drive to Thekkady."
    },
    {
        id: "marari-beach",
        name: "Marari Beach",
        destination: "alleppey",
        day: "Day 3",
        type: "quiet beach",
        core: false,
        lat: 9.6031803,
        lon: 76.2979937,
        overview:
            "Marari is the quieter beach alternative near Alleppey, known more for an unhurried fishing-village atmosphere than for activity.",
        deepDive:
            "This is the place to choose if you want shore time without the more public feel of Alappuzha Beach. It trades spectacle for calm and open space.",
        idealWindow: "Late afternoon",
        timeNeeded: "1-2 hours",
        proTip:
            "Pick Marari only if you decide to leave the houseboat rhythm for a while; otherwise stay with the water circuit."
    },
    {
        id: "vembanad-lake",
        name: "Vembanad Lake",
        destination: "alleppey",
        day: "Day 2-3",
        type: "lake landscape",
        core: true,
        approximate: true,
        lat: 9.6175,
        lon: 76.394,
        overview:
            "Vembanad is Kerala's longest lake and the broader water body that gives the Alleppey-Kumarakom backwater system its scale.",
        deepDive:
            "Thinking about the trip in lake terms helps: the houseboat channels are not isolated canals, they are part of a huge wetland geography with birdlife, fishing routes, and low-lying settlements built around the water.",
        idealWindow: "Houseboat cruising hours",
        timeNeeded: "Seen as part of the backwater stay",
        proTip:
            "Do not chase a separate stop just for the lake. Enjoy it as the open-water chapter inside the houseboat run."
    },
    {
        id: "pathiramanal-island",
        name: "Pathiramanal Island",
        destination: "alleppey",
        day: "Day 3",
        type: "birding island",
        core: false,
        lat: 9.618332,
        lon: 76.3847134,
        overview:
            "Pathiramanal is a tiny island stop in the Vembanad system, best known as a birding and wetland detour rather than a major sightseeing landmark.",
        deepDive:
            "Its value lies in the ecological feel: reed edges, low vegetation, migratory-bird associations, and a sense of stepping into the quieter side of the backwater environment.",
        idealWindow: "Morning",
        timeNeeded: "1-2 hours if accessible in your boat plan",
        proTip:
            "Treat this as an optional add-on only if your houseboat or local boat route naturally includes it."
    }
];
const placesPart2 = [
    {
        id: "periyar-wildlife-sanctuary",
        name: "Periyar Wildlife Sanctuary",
        destination: "thekkady",
        day: "Day 5",
        type: "wildlife reserve",
        core: true,
        lat: 9.5771973,
        lon: 77.1798687,
        overview:
            "Periyar is the flagship Thekkady experience: protected forest, reservoir edges, and the possibility of seeing elephants and other wildlife in a dramatic setting.",
        deepDive:
            "The sanctuary works because the landscape itself is cinematic. Even on a quiet wildlife day, the mix of forested slopes, mist, and water gives the safari a sense of depth that is hard to recreate elsewhere on the route.",
        idealWindow: "Early morning",
        timeNeeded: "Half day",
        proTip:
            "Pre-book the boat slot. Wildlife sightings vary, but the setting is rewarding even when the animals stay elusive."
    },
    {
        id: "periyar-lake",
        name: "Periyar Lake",
        destination: "thekkady",
        day: "Day 5",
        type: "lake safari",
        core: true,
        lat: 9.5407351,
        lon: 77.1998501,
        overview:
            "Periyar Lake is the water body that turns the safari into a visual experience: dead tree trunks rising from the water, forest walls, and long sightlines for spotting movement.",
        deepDive:
            "The lake is not separate from the reserve; it is the stage that lets you read the reserve. The open water creates the contrast that makes forest-edge wildlife easier to notice.",
        idealWindow: "Morning boat safari",
        timeNeeded: "Part of the safari",
        proTip:
            "Sit where you can scan both shoreline and open water; the experience is about patient looking, not speed."
    },
    {
        id: "elephant-junction",
        name: "Elephant Junction",
        destination: "thekkady",
        day: "Day 5",
        type: "animal interaction zone",
        core: false,
        lat: 9.618189,
        lon: 77.1468452,
        overview:
            "Elephant Junction is an optional Thekkady stop for visitors who want a closer, activity-style encounter rather than a purely wild one.",
        deepDive:
            "It is very different from Periyar. The value here is controlled access and family-friendly interaction, but it should be approached with discretion because welfare standards matter more than the novelty of contact.",
        idealWindow: "Late morning or afternoon",
        timeNeeded: "45-60 minutes",
        proTip:
            "Go only if you are comfortable with the setup and have checked current welfare practices."
    },
    {
        id: "kadathanadan-kalari-centre",
        name: "Kadathanadan Kalari Centre",
        destination: "thekkady",
        day: "Day 5",
        type: "cultural performance",
        core: true,
        approximate: true,
        lat: 9.6047,
        lon: 77.1607,
        overview:
            "This performance stop gives Thekkady an evening cultural counterpoint to the morning wildlife slot.",
        deepDive:
            "Kalari and Kathakali venues in Thekkady work well because they turn the day from landscape-based sightseeing into something performative and local. It adds shape to the itinerary instead of ending the day passively.",
        idealWindow: "Evening",
        timeNeeded: "1 hour",
        proTip:
            "Book a show time that does not force you to rush dinner or the return to your hotel."
    },
    {
        id: "spice-plantations",
        name: "Spice Plantations",
        destination: "thekkady",
        day: "Day 4",
        type: "plantation belt",
        core: true,
        approximate: true,
        lat: 9.6039,
        lon: 77.1628,
        overview:
            "Thekkady's spice plantations explain why the air, shops, and food around Kumily feel different from the rest of the trip.",
        deepDive:
            "A plantation walk is useful because it turns abstract spice names into a physical landscape. Pepper vines, cardamom, clove, cinnamon, and nutmeg stop being shelf items and become part of the terrain around you.",
        idealWindow: "Late afternoon or evening",
        timeNeeded: "45-90 minutes",
        proTip:
            "A guided walk is better than a fast shopping stop; the point is understanding the growing environment, not only buying spices."
    },
    {
        id: "mangala-devi-temple",
        name: "Mangala Devi Temple",
        destination: "thekkady",
        day: "Day 5-6",
        type: "remote hill temple",
        core: false,
        approximate: true,
        lat: 9.5845,
        lon: 77.2145,
        overview:
            "Mangala Devi Temple is the most remote optional stop in the Thekkady set, known for its highland setting more than for quick access.",
        deepDive:
            "Its appeal comes from location: deep in the hill-border landscape with expansive views and a stronger sense of pilgrimage and remoteness than the town-area attractions.",
        idealWindow: "Morning, if access is open",
        timeNeeded: "Half day",
        proTip:
            "Check access rules first. This is not a casual detour and should be attempted only if the logistics are in your favor."
    }
];
const placesPart3 = [
    {
        id: "eravikulam-national-park",
        name: "Eravikulam National Park",
        destination: "munnar",
        day: "Day 7",
        type: "national park",
        core: true,
        lat: 10.1374139,
        lon: 77.0585613,
        overview:
            "Eravikulam is Munnar's headline stop: rolling shola-grassland terrain, high-altitude air, and one of the strongest protected-landscape experiences in south India.",
        deepDive:
            "The park feels different from the tea slopes because it is wilder and more open. It is also associated with the Nilgiri tahr, which gives the visit a distinctive ecological identity instead of just another viewpoint outing.",
        idealWindow: "Morning",
        timeNeeded: "2-3 hours",
        proTip:
            "Start early and check park operations in advance. This is the attraction most likely to shape the rest of your Munnar day."
    },
    {
        id: "mattupetty-dam",
        name: "Mattupetty Dam",
        destination: "munnar",
        day: "Day 7",
        type: "dam and lake",
        core: true,
        lat: 10.1064969,
        lon: 77.1226287,
        overview:
            "Mattupetty is one of the easiest Munnar stops to enjoy because it combines lake views, mountain framing, and roadside accessibility.",
        deepDive:
            "It works best as part of a scenic corridor rather than a destination on its own. The reservoir, boating options, and layered hills help break up a day of park visits and viewpoints.",
        idealWindow: "Late morning",
        timeNeeded: "45-60 minutes",
        proTip:
            "Club it with Echo Point or Top Station instead of bouncing back toward town."
    },
    {
        id: "top-station",
        name: "Top Station",
        destination: "munnar",
        day: "Day 8",
        type: "high viewpoint",
        core: true,
        lat: 10.0940175,
        lon: 77.0968576,
        overview:
            "Top Station is one of the highest and most atmospheric lookout points around Munnar, known for giant valley views and early light.",
        deepDive:
            "This stop is about scale. The cliff-edge perspective and layered cloud movement make it feel more dramatic than the closer-in viewpoints nearer Munnar town.",
        idealWindow: "Sunrise or early morning",
        timeNeeded: "45-75 minutes",
        proTip:
            "Keep sunrise optional, not compulsory. Visibility matters more than the clock."
    },
    {
        id: "echo-point",
        name: "Echo Point",
        destination: "munnar",
        day: "Day 8",
        type: "viewpoint",
        core: true,
        lat: 10.1207524,
        lon: 77.1517388,
        overview:
            "Echo Point is a playful scenic stop where a bend in the landscape and water creates strong visual openness and the familiar acoustic trick.",
        deepDive:
            "The place works because it is easy and scenic at the same time. You get the lake-edge atmosphere, mountain layering, and a quick stop that suits families or slower-paced mornings.",
        idealWindow: "Morning",
        timeNeeded: "30-45 minutes",
        proTip:
            "Pair it with Mattupetty or Top Station for a smooth route instead of visiting it on a separate outing."
    },
    {
        id: "attukal-waterfalls",
        name: "Attukal Waterfalls",
        destination: "munnar",
        day: "Day 7-8",
        type: "waterfall",
        core: false,
        lat: 10.0517234,
        lon: 77.057588,
        overview:
            "Attukal is Munnar's quick waterfall stop, best after rain or in greener months when the flow is fuller and the surrounding slopes feel more alive.",
        deepDive:
            "Its strength is accessibility and mood rather than raw scale. It gives you a break from viewpoints and adds motion and sound to an otherwise panorama-heavy destination.",
        idealWindow: "Late morning or afternoon",
        timeNeeded: "30-45 minutes",
        proTip:
            "Go only if the weather has been favorable; in drier periods it becomes more of a scenic pause than a major sight."
    },
    {
        id: "kolukkumalai-tea-estate",
        name: "Kolukkumalai Tea Estate",
        destination: "munnar",
        day: "Day 8",
        type: "high tea estate",
        core: false,
        approximate: true,
        lat: 10.1077,
        lon: 77.2495,
        overview:
            "Kolukkumalai is one of the most adventurous optional add-ons near Munnar, known for high-altitude tea terrain and sunrise-driven jeep access.",
        deepDive:
            "This is where the tea-country image becomes rawer and more rugged. The roads are rough, the viewpoints are wide, and the estate atmosphere feels less polished and more elemental than town-side tea stops.",
        idealWindow: "Sunrise to early morning",
        timeNeeded: "Half day",
        proTip:
            "Choose this only if you want one high-effort scenic experience. It is not the easiest stop in the Munnar set."
    },
    {
        id: "tea-museum",
        name: "Tea Museum",
        destination: "munnar",
        day: "Day 7",
        type: "industry museum",
        core: false,
        lat: 10.0942253,
        lon: 77.0506536,
        overview:
            "The Tea Museum gives Munnar context. Instead of only seeing slopes and photo points, you get the story of how tea shaped the region's economy and identity.",
        deepDive:
            "It is especially useful after or before tea-estate viewpoints because it explains the machinery, processing, and plantation legacy behind the scenery.",
        idealWindow: "Afternoon",
        timeNeeded: "45-60 minutes",
        proTip:
            "Use it when you want one indoor stop in the middle of a weather-sensitive mountain day."
    },
    {
        id: "blossom-park",
        name: "Blossom Park",
        destination: "munnar",
        day: "Day 6-7",
        type: "town park",
        core: false,
        approximate: true,
        lat: 10.0868,
        lon: 77.0593,
        overview:
            "Blossom Park is the easy-going town-side green break in Munnar, suitable when you want something softer than another drive to a high viewpoint.",
        deepDive:
            "It is not a signature landscape stop, but it helps if your group wants a flatter stroll, open lawns, and a change from the road-heavy mountain circuit.",
        idealWindow: "Evening",
        timeNeeded: "30-60 minutes",
        proTip:
            "Keep it as a buffer attraction for a tired evening or a slow start."
    }
];
const placesPart4 = [
    {
        id: "kodaikanal-lake",
        name: "Kodaikanal Lake",
        destination: "kodaikanal",
        day: "Day 9",
        type: "lakefront",
        core: true,
        lat: 10.234003,
        lon: 77.4865229,
        overview:
            "Kodaikanal Lake is the easiest way to enter Kodai's mood: cool air, boating, cycling loops, and a compact town center organized around water.",
        deepDive:
            "Because arrival day is long, the lake is a smart first stop. It gives you atmosphere without demanding energy and introduces the more intimate scale of Kodaikanal compared with Munnar.",
        idealWindow: "Evening",
        timeNeeded: "1-2 hours",
        proTip:
            "Do not try to stack too much around it on arrival day. A walk, a pedal boat, and nearby food are enough."
    },
    {
        id: "coakers-walk",
        name: "Coaker's Walk",
        destination: "kodaikanal",
        day: "Day 10",
        type: "cliff promenade",
        core: true,
        lat: 10.230139,
        lon: 77.4940083,
        overview:
            "Coaker's Walk is one of Kodai's simplest pleasures: a paved cliff-edge promenade with broad valley views and changing light.",
        deepDive:
            "It works because it is low-effort and high-payoff. You are not committing to a trek or a rough drive, just an elegant walk with serious drop-off scenery.",
        idealWindow: "Morning",
        timeNeeded: "30-45 minutes",
        proTip:
            "Go early for clearer visibility and a gentler crowd."
    },
    {
        id: "pillar-rocks",
        name: "Pillar Rocks",
        destination: "kodaikanal",
        day: "Day 10",
        type: "rock viewpoint",
        core: true,
        lat: 10.2237908,
        lon: 77.4766901,
        overview:
            "Pillar Rocks is one of Kodaikanal's most dramatic lookout points, built around three huge vertical granite columns rising above the valley.",
        deepDive:
            "The site succeeds when the weather cooperates. Mist gives it atmosphere, but too much cloud can erase the rock forms completely, so timing and luck matter here.",
        idealWindow: "Late morning on a clear day",
        timeNeeded: "30-45 minutes",
        proTip:
            "If visibility is bad, move on and return later rather than waiting too long."
    },
    {
        id: "bryant-park",
        name: "Bryant Park",
        destination: "kodaikanal",
        day: "Day 10",
        type: "botanical garden",
        core: true,
        lat: 10.230574,
        lon: 77.4924033,
        overview:
            "Bryant Park is the tidy, floral counterweight to Kodai's cliffs and viewpoints.",
        deepDive:
            "Its value is pacing. After lake edges and lookouts, the garden offers a slower horticultural stop inside town, with enough structure and greenery to feel restorative rather than repetitive.",
        idealWindow: "Afternoon",
        timeNeeded: "30-60 minutes",
        proTip:
            "Use it as the gentler stop between scenic viewpoints and food breaks."
    },
    {
        id: "guna-caves",
        name: "Guna Caves",
        destination: "kodaikanal",
        day: "Day 10",
        type: "pine forest viewpoint",
        core: false,
        approximate: true,
        lat: 10.2248,
        lon: 77.4741,
        overview:
            "Guna Caves is less about cave exploration now and more about the dramatic pine-forest setting and the mystery attached to the site.",
        deepDive:
            "The surrounding landscape is what makes it memorable: dark roots, plunging crevices, cinematic woodland atmosphere, and proximity to some of Kodai's best cliff scenery.",
        idealWindow: "Morning or afternoon",
        timeNeeded: "30-45 minutes",
        proTip:
            "Treat it as a scenic forest stop. Access restrictions can change, so do not build the day around going deep inside."
    },
    {
        id: "dolphins-nose",
        name: "Dolphin's Nose",
        destination: "kodaikanal",
        day: "Day 10",
        type: "trek viewpoint",
        core: false,
        lat: 10.2090447,
        lon: 77.487211,
        overview:
            "Dolphin's Nose is one of Kodai's more active viewpoint options, rewarding a short approach with a jutting rock outlook into the valleys.",
        deepDive:
            "Compared with Coaker's Walk, this feels less polished and more adventurous. It is a better fit if your group wants a hint of a hike rather than purely drive-up scenery.",
        idealWindow: "Morning",
        timeNeeded: "1-2 hours",
        proTip:
            "Wear shoes with grip and keep this optional if the day is wet or the group prefers easy-access stops."
    },
    {
        id: "silver-cascade-falls",
        name: "Silver Cascade Falls",
        destination: "kodaikanal",
        day: "Day 9-10",
        type: "roadside waterfall",
        core: false,
        lat: 10.2419935,
        lon: 77.510299,
        overview:
            "Silver Cascade is the classic quick waterfall stop on the approach to Kodaikanal.",
        deepDive:
            "It is not a long-visit destination, but it gives the Kodai route a strong arrival marker: a cool roadside waterfall that signals you are entering hill-station terrain.",
        idealWindow: "En route during daylight",
        timeNeeded: "15-20 minutes",
        proTip:
            "Use it as a brief photo stop, not a major block in the day."
    },
    {
        id: "green-valley-view",
        name: "Green Valley View",
        destination: "kodaikanal",
        day: "Day 10",
        type: "lookout",
        core: false,
        lat: 10.2099861,
        lon: 77.4761063,
        overview:
            "Green Valley View is one of Kodai's wider, deeper valley outlooks and works best when the weather is clear enough to reveal the drop.",
        deepDive:
            "It is a classic Kodai viewpoint in the sense that the payoff is atmospheric rather than architectural. Clouds and wind shape the experience as much as the landform itself.",
        idealWindow: "Morning or late afternoon with clear skies",
        timeNeeded: "20-30 minutes",
        proTip:
            "Visit it in the same cluster as Pillar Rocks or Guna Caves to avoid backtracking."
    },
    {
        id: "meenakshi-amman-temple",
        name: "Meenakshi Amman Temple",
        destination: "madurai",
        day: "Day 11",
        type: "temple complex",
        core: true,
        lat: 9.9195433,
        lon: 78.1188334,
        overview:
            "Meenakshi Temple is the defining Madurai stop and one of the great Dravidian temple complexes in India.",
        deepDive:
            "Its power lies in scale and density: towering gopurams, carved surfaces, layered mandapams, ritual movement, and the feeling that the temple is still the beating center of the city rather than a frozen monument.",
        idealWindow: "Afternoon into evening",
        timeNeeded: "1.5-2.5 hours",
        proTip:
            "Give this the biggest share of your Madurai time. The city can be compressed, but the temple should not be rushed."
    },
    {
        id: "thirumalai-nayakkar-mahal",
        name: "Thirumalai Nayakkar Mahal",
        destination: "madurai",
        day: "Day 11",
        type: "palace",
        core: false,
        approximate: true,
        lat: 9.9118,
        lon: 78.123,
        overview:
            "This palace is Madurai's major secular heritage counterpoint to the temple: arcs, domes, courtyards, and the memory of Nayak-era royal power.",
        deepDive:
            "If Meenakshi is about living devotion and urban intensity, the mahal is about spatial drama. The oversized columns and open court give you a very different reading of the city's past.",
        idealWindow: "Afternoon",
        timeNeeded: "45-60 minutes",
        proTip:
            "Choose this if you want one non-temple heritage stop. It pairs well with the temple because the architecture contrasts sharply."
    },
    {
        id: "vandiyur-mariamman-teppakulam",
        name: "Vandiyur Mariamman Teppakulam",
        destination: "madurai",
        day: "Day 11",
        type: "temple tank",
        core: false,
        approximate: true,
        lat: 9.9185,
        lon: 78.1455,
        overview:
            "Teppakulam is a huge temple tank and one of Madurai's most spatially surprising urban landmarks.",
        deepDive:
            "The attraction here is scale and openness. After the dense lanes around Meenakshi Temple, the geometry of the tank and its central mandapa feels almost monumental in a completely different way.",
        idealWindow: "Late afternoon",
        timeNeeded: "20-30 minutes",
        proTip:
            "Go only if you still have city time after the temple and meal plans."
    },
    {
        id: "gandhi-memorial-museum",
        name: "Gandhi Memorial Museum",
        destination: "madurai",
        day: "Day 11",
        type: "history museum",
        core: false,
        lat: 9.9298787,
        lon: 78.1386083,
        overview:
            "The Gandhi Memorial Museum broadens Madurai beyond temples by giving the city a national-history angle.",
        deepDive:
            "It is useful if your group likes interpretive spaces. Rather than focusing on local royalty or religion, it places the visit inside the freedom movement and Gandhi's life story.",
        idealWindow: "Afternoon",
        timeNeeded: "45-60 minutes",
        proTip:
            "Pick this over the palace if your group prefers political history to architecture."
    },
    {
        id: "alagar-kovil",
        name: "Alagar Kovil",
        destination: "madurai",
        day: "Day 11",
        type: "hill temple",
        core: false,
        lat: 10.0748335,
        lon: 78.2134356,
        overview:
            "Alagar Kovil sits outside central Madurai in a greener setting, making it the most excursion-like option in the Madurai group.",
        deepDive:
            "Its appeal comes from the hill-fringe atmosphere and the shift away from dense city streets. If you have enough time, it offers a calmer spiritual setting than the downtown temple complex.",
        idealWindow: "Morning or late afternoon",
        timeNeeded: "2-3 hours including travel",
        proTip:
            "Because your Madurai window is short, this is best kept as an optional extra rather than a default inclusion."
    }
];

window.tripData = {
    meta: {
        title: "Kerala Itinerary Atlas",
        dateRange: "11-22 May",
        tripLabel: "Kochi to Madurai over 12 days",
        summary:
            "A slow-start Kerala road trip with backwaters, wildlife, highland viewpoints, and a final Madurai culture day."
    },
    travelRules: [
        "Keep Day 1 in Kochi relaxed because arrival is around noon.",
        "Time the Alleppey houseboat for early afternoon boarding and a full overnight backwater run.",
        "Start drive days early so Thekkady, Munnar, Kodaikanal, and Madurai do not feel compressed.",
        "Shift all Madurai sightseeing to 21 May because the departure morning should stay empty."
    ],
    destinations: [
        {
            id: "kochi",
            name: "Kochi",
            dayRange: "Days 1-2",
            travelFromPrevious: "Arrival stop",
            focus: "heritage quarter + waterfront",
            intro:
                "Kochi is the soft landing for the trip: colonial streets, sea-air walks, and enough cafe energy to make a noon-arrival day feel useful without becoming hectic.",
            strategy:
                "Use Day 1 for Fort Kochi, the shorefront, and sunset. Keep Day 2 for Mattancherry, Jew Town, and any final city stop before heading to Alleppey.",
            foodPicks: ["Kashi Art Cafe", "Fusion Bay", "Dhe Puttu", "Seagull Restaurant", "Dal Roti"],
            center: { lat: 9.967569, lon: 76.2421901 },
            accent: "#d66544"
        },
        {
            id: "alleppey",
            name: "Alleppey",
            dayRange: "Days 2-4",
            travelFromPrevious: "Kochi to Alleppey: about 1.5-2 hours",
            focus: "houseboat + beach + lagoon",
            intro:
                "Alleppey shifts the pace from urban heritage to water. This is the leg for houseboat time, backwater village views, and a lighter beach stop before the hill-country climb.",
            strategy:
                "Board the houseboat by early afternoon, treat Day 3 as a full water day, and keep the Day 4 beach stop optional if the drive to Thekkady feels long.",
            foodPicks: ["Thaff Delicacy", "Cafe Catamaran", "Halais Restaurant", "Indian Coffee House Alleppey"],
            center: { lat: 9.4981, lon: 76.3388 },
            accent: "#208e98"
        },
        {
            id: "thekkady",
            name: "Thekkady",
            dayRange: "Days 4-6",
            travelFromPrevious: "Alleppey to Thekkady: about 4-5 hours",
            focus: "wildlife + spice belt",
            intro:
                "Thekkady is where the trip turns greener and denser. Periyar gives you the flagship safari experience, while the rest of the area is about spice estates, martial-arts performances, and hill-border viewpoints.",
            strategy:
                "Pre-book the Periyar boat safari, keep the plantation visit for the evening, and use optional sites only if the travel day leaves you energy.",
            foodPicks: ["Grandma's Cafe Thekkady", "Spice Garden Restaurant", "Ebony's Cafe", "Athidhi Restaurant"],
            center: { lat: 9.594, lon: 77.161 },
            accent: "#587d3d"
        },
        {
            id: "munnar",
            name: "Munnar",
            dayRange: "Days 6-9",
            travelFromPrevious: "Thekkady to Munnar: about 4-5 hours",
            focus: "tea country + high viewpoints",
            intro:
                "Munnar is the big landscape chapter of the trip: high meadows, tea slopes, cloud breaks, and lookout points that work best when you spread them over two proper days.",
            strategy:
                "Use one day for Eravikulam, Mattupetty, and the tea corridor. Keep the other for sunrise-viewpoint territory like Top Station and Echo Point.",
            foodPicks: ["Rapsy Restaurant", "Saravana Bhavan Munnar", "Cafe 1988", "SN Restaurant Munnar", "Hotel Gurubhavan"],
            center: { lat: 10.0892, lon: 77.0595 },
            accent: "#8b9e4a"
        },
        {
            id: "kodaikanal",
            name: "Kodaikanal",
            dayRange: "Days 9-11",
            travelFromPrevious: "Munnar to Kodaikanal: about 6-7 hours",
            focus: "lake town + cliff walks",
            intro:
                "Kodaikanal changes the hill-station mood. Munnar is expansive and tea-heavy; Kodai is tighter, moodier, and better for easy walks, overlooks, and cafe breaks around town.",
            strategy:
                "Keep arrival evening light with the lake, then cluster the view-based stops together on the full day so you are not zig-zagging across the plateau.",
            foodPicks: ["Astoria Veg Restaurant", "Tava Vegetarian Restaurant", "Cloud Street", "Pastry Corner Kodaikanal", "Hilltop Inn"],
            center: { lat: 10.2381, lon: 77.4892 },
            accent: "#986038"
        },
        {
            id: "madurai",
            name: "Madurai",
            dayRange: "Days 11-12",
            travelFromPrevious: "Kodaikanal to Madurai: about 4 hours",
            focus: "temple city + final food run",
            intro:
                "Madurai is a compressed but rewarding finish. Instead of spreading it across two days, the itinerary smartly gives the city one concentrated sightseeing window and leaves the departure morning untouched.",
            strategy:
                "Do the temple, palace or museum, a market walk, and dinner on 21 May. Stay close to the airport or station for the early departure next morning.",
            foodPicks: ["Murugan Idli Shop", "Amma Mess", "Kumar Mess", "Jigarthanda Shop Famous", "Sree Sabarees"],
            center: { lat: 9.9195433, lon: 78.1188334 },
            accent: "#c54845"
        }
    ],
    days: [
        {
            dayNumber: 1,
            label: "Day 1",
            date: "11 May",
            base: "Kochi",
            route: "Arrival at noon",
            mood: "Light, walkable, no-rush start",
            plan: ["Arrive around 12 PM", "Hotel check-in and lunch", "Fort Kochi walk", "Chinese fishing nets", "Sunset by the beach"],
            note: "Skip museums on arrival day. This is the buffer that keeps the rest of the trip from feeling overpacked."
        },
        {
            dayNumber: 2,
            label: "Day 2",
            date: "12 May",
            base: "Kochi to Alleppey",
            route: "City heritage to houseboat",
            mood: "Morning sights, then straight to the water",
            plan: ["Mattancherry Palace", "Paradesi Synagogue", "Leave for Alleppey by noon", "Houseboat check-in by about 1 PM"],
            note: "The houseboat timing matters. Early afternoon boarding gives you the best version of the backwater experience."
        },
        {
            dayNumber: 3,
            label: "Day 3",
            date: "13 May",
            base: "Alleppey",
            route: "Backwater day",
            mood: "Slow and scenic",
            plan: ["Full backwater experience", "Houseboat overnight stay"],
            note: "Treat this as the calmest day of the trip. Do not over-schedule shore activities."
        },
        {
            dayNumber: 4,
            label: "Day 4",
            date: "14 May",
            base: "Alleppey to Thekkady",
            route: "Water to forest edge",
            mood: "Checkout plus a long inland drive",
            plan: ["Houseboat checkout around 9 AM", "Optional stop at Alleppey Beach", "Drive to Thekkady", "Evening spice plantation visit"],
            note: "The beach stop should stay optional. If the road feels slow, skip it without guilt."
        },
        {
            dayNumber: 5,
            label: "Day 5",
            date: "15 May",
            base: "Thekkady",
            route: "Wildlife and culture",
            mood: "Early start, relaxed afternoon",
            plan: ["Periyar Wildlife Sanctuary boat safari", "Relax or cafe time", "Evening cultural show"],
            note: "Book the safari early. It is the one part of Thekkady you do not want to leave to chance."
        },
        {
            dayNumber: 6,
            label: "Day 6",
            date: "16 May",
            base: "Thekkady to Munnar",
            route: "Scenic mountain transfer",
            mood: "Road day with rest on arrival",
            plan: ["Drive to Munnar", "Check in", "Rest and keep the evening light"],
            note: "This is a recovery day before the most viewpoint-heavy stretch of the journey."
        },
        {
            dayNumber: 7,
            label: "Day 7",
            date: "17 May",
            base: "Munnar",
            route: "National park and dam belt",
            mood: "Core mountain day",
            plan: ["Eravikulam National Park", "Mattupetty Dam", "Tea plantations"],
            note: "Front-load the park and dam while the light is clearer and the traffic is lighter."
        },
        {
            dayNumber: 8,
            label: "Day 8",
            date: "18 May",
            base: "Munnar",
            route: "Viewpoint day",
            mood: "Sunrise optional, scenery mandatory",
            plan: ["Top Station", "Echo Point"],
            note: "Keep sunrise flexible. Cloud cover can decide whether you go early or later."
        },
        {
            dayNumber: 9,
            label: "Day 9",
            date: "19 May",
            base: "Munnar to Kodaikanal",
            route: "Long cross-hill transfer",
            mood: "Travel-heavy with one easy stop",
            plan: ["Long drive to Kodaikanal", "Kodaikanal Lake in the evening"],
            note: "Do not add extra sightseeing on arrival. The lake is enough after a long road day."
        },
        {
            dayNumber: 10,
            label: "Day 10",
            date: "20 May",
            base: "Kodaikanal",
            route: "Classic Kodai circuit",
            mood: "Viewpoint and garden day",
            plan: ["Coaker's Walk", "Pillar Rocks", "Bryant Park"],
            note: "This is the best day to add one or two optional Kodai viewpoints if the weather stays open."
        },
        {
            dayNumber: 11,
            label: "Day 11",
            date: "21 May",
            base: "Kodaikanal to Madurai",
            route: "Hill descent into temple city",
            mood: "Focused city finish",
            plan: ["Leave around 7 AM", "Reach Madurai by about 11 AM", "Meenakshi Temple", "Local markets and dinner"],
            note: "Madurai sightseeing belongs entirely on this day because the next morning is a direct departure."
        },
        {
            dayNumber: 12,
            label: "Day 12",
            date: "22 May",
            base: "Madurai departure",
            route: "Exit day",
            mood: "No sightseeing",
            plan: ["Direct transfer to airport or railway station"],
            note: "Keeping the final morning empty is one of the strongest planning choices in the itinerary."
        }
    ],
    places: [...placesPart1, ...placesPart2, ...placesPart3, ...placesPart4]
};
