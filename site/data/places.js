/* Preview pins for the navigational map. Coordinates are approximate
   town or landmark points so the map can be divided and clicked.
   An editor confirms a pin before it is official in the ledger. */
const PLACES = [
  { name: "Galle Face Green", province: "Western", district: "Colombo", lat: 6.9271, lng: 79.8428, vehicle: "Any vehicle to the promenade, then on foot", line: "Oceanfront lawn in the city. Walk it late afternoon." },
  { name: "Gangaramaya", province: "Western", district: "Colombo", lat: 6.9167, lng: 79.8564, vehicle: "Any vehicle, then on foot", line: "Temple on Beira Lake. Dress for a temple." },
  { name: "Kelaniya Raja Maha Vihara", province: "Western", district: "Colombo", lat: 6.9531, lng: 79.9219, vehicle: "Car, tuk-tuk, or bus", line: "Sacred temple on the Kelani River, in Colombo District." },
  { name: "Negombo beach", province: "Western", district: "Gampaha", lat: 7.2084, lng: 79.8358, vehicle: "Car, tuk-tuk, bus, or train to Negombo", line: "Beach and lagoon town by the airport. Swim about December to April." },
  { name: "Muthurajawela", province: "Western", district: "Gampaha", lat: 7.116, lng: 79.845, vehicle: "Car or tuk-tuk to the boat landing", line: "Mangrove marsh. The visit is by boat, not a swim." },
  { name: "Kalutara Chaitya", province: "Western", district: "Kalutara", lat: 6.5864, lng: 79.9607, vehicle: "Any vehicle on the Galle road", line: "White stupa beside the Kalu Ganga bridge. You can walk inside." },
  { name: "Bentota beach", province: "Western", district: "Kalutara", lat: 6.4259, lng: 79.9956, vehicle: "Car, tuk-tuk, or train to Bentota", line: "Beach and river mouth. Ask about the current before swimming." },
  { name: "Pahiyangala", province: "Western", district: "Kalutara", lat: 6.603, lng: 80.217, vehicle: "Car or tuk-tuk, then steps on foot", line: "Fa-Hien cave at Bulathsinhala. A shrine on a prehistoric floor." },

  { name: "Temple of the Tooth", province: "Central", district: "Kandy", lat: 7.2936, lng: 80.6413, vehicle: "Car, bus, or train to Kandy, then on foot", line: "The tooth relic, by the lake. The Esala Perahera fills the city." },
  { name: "Peradeniya Gardens", province: "Central", district: "Kandy", lat: 7.2714, lng: 80.5954, vehicle: "Car, tuk-tuk, or bus", line: "Botanic gardens in a bend of the Mahaweli." },
  { name: "Sigiriya", province: "Central", district: "Matale", lat: 7.957, lng: 80.7603, vehicle: "Car, van, or bus to the car park, then on foot", line: "The lion rock. Go at opening. The midday stone is severe." },
  { name: "Dambulla cave temple", province: "Central", district: "Matale", lat: 7.8567, lng: 80.6492, vehicle: "Car, van, or bus, then a climb on foot", line: "Painted caves on the rock. Shoes off, shoulders covered." },
  { name: "Meemure", province: "Central", district: "Matale", lat: 7.4306, lng: 80.845, vehicle: "Van or four-wheel drive. Small car, no", line: "Village under Lakegala. Last stretch from Hunnasgiriya is narrow." },
  { name: "Nuwara Eliya", province: "Central", district: "Nuwara Eliya", lat: 6.9497, lng: 80.7891, vehicle: "Car, van, or bus. Nights are cold", line: "Hill station. Gregory Lake and Victoria Park are in town." },
  { name: "Horton Plains, World's End", province: "Central", district: "Nuwara Eliya", lat: 6.8065, lng: 80.8025, vehicle: "Car or van to the gate, then on foot", line: "Montane grassland and a cliff. Start early, before the cloud." },

  { name: "Galle Fort", province: "Southern", district: "Galle", lat: 6.0267, lng: 80.217, vehicle: "Any vehicle to the gate, then on foot", line: "UNESCO walled town. Walk the ramparts at the end of the day." },
  { name: "Unawatuna", province: "Southern", district: "Galle", lat: 6.0097, lng: 80.248, vehicle: "Car, tuk-tuk, or bus", line: "The bay east of the fort. Busy from December to April." },
  { name: "Mirissa", province: "Southern", district: "Matara", lat: 5.9483, lng: 80.458, vehicle: "Car, tuk-tuk, or bus", line: "Whale-watching harbour and the headland. Boats leave early." },
  { name: "Matara Star Fort", province: "Southern", district: "Matara", lat: 5.9487, lng: 80.547, vehicle: "Any vehicle, then on foot", line: "Small Dutch star fort across the Nilwala from the main rampart." },
  { name: "Dondra Head", province: "Southern", district: "Matara", lat: 5.922, lng: 80.589, vehicle: "Car or tuk-tuk", line: "Southernmost point. The lighthouse climb is not always open." },
  { name: "Yala, Tissamaharama gate", province: "Southern", district: "Hambantota", lat: 6.279, lng: 81.287, vehicle: "Jeep inside the park. Car only as far as town", line: "Block I is the crowded leopard park. Be on the track at opening." },
  { name: "Tangalle beach", province: "Southern", district: "Hambantota", lat: 6.024, lng: 80.797, vehicle: "Car or tuk-tuk", line: "Long beach, less built than Mirissa. Ask before you swim." },

  { name: "Jaffna Fort", province: "Northern", district: "Jaffna", lat: 9.6615, lng: 80.0077, vehicle: "Car, bus, or train to Jaffna, then on foot", line: "Dutch walls on the lagoon edge of the town." },
  { name: "Nallur Kovil", province: "Northern", district: "Jaffna", lat: 9.6742, lng: 80.0294, vehicle: "Tuk-tuk or on foot from the fort", line: "Main Hindu temple of the peninsula. Festival in July and August." },
  { name: "Delft Island", province: "Northern", district: "Jaffna", lat: 9.513, lng: 79.695, vehicle: "Car to Kurikadduwan, then the ferry", line: "Coral walls and wild ponies. Confirm the return boat before you explore." },
  { name: "Kilinochchi", province: "Northern", district: "Kilinochchi", lat: 9.3803, lng: 80.377, vehicle: "Car or bus on the A9", line: "Town on the road to Jaffna. Iranamadu tank is the wide water nearby." },
  { name: "Mannar Fort", province: "Northern", district: "Mannar", lat: 8.978, lng: 79.905, vehicle: "Car, bus, or train", line: "Low Dutch fort by the causeway. The baobab is in town." },
  { name: "Talaimannar", province: "Northern", district: "Mannar", lat: 9.106, lng: 79.729, vehicle: "Car or bus to the end of the island", line: "Pier looking toward Adam's Bridge. Stay on the public shore." },
  { name: "Vavuniya", province: "Northern", district: "Vavuniya", lat: 8.7514, lng: 80.4971, vehicle: "Car, bus, or train", line: "Junction town. Madukanda temple is the short stop." },
  { name: "Mullaitivu beach", province: "Northern", district: "Mullaitivu", lat: 9.267, lng: 80.814, vehicle: "Car. No lifeguard", line: "Fishing beach. The war ended on the Nanthikadal shore nearby." },

  { name: "Koneswaram", province: "Eastern", district: "Trincomalee", lat: 8.5814, lng: 81.2456, vehicle: "Car or tuk-tuk through Fort Frederick, then on foot", line: "Shiva temple on Swami Rock. The fort is still a military ground." },
  { name: "Nilaveli", province: "Eastern", district: "Trincomalee", lat: 8.69, lng: 81.19, vehicle: "Car or tuk-tuk. Boat to Pigeon Island", line: "Long beach north of town. Sea is kinder about May to September." },
  { name: "Pasikudah", province: "Eastern", district: "Batticaloa", lat: 7.927, lng: 81.561, vehicle: "Car or van", line: "Shallow reef bay. Kalkudah, next door, is the quieter water." },
  { name: "Batticaloa Fort", province: "Eastern", district: "Batticaloa", lat: 7.712, lng: 81.701, vehicle: "Car, bus, or tuk-tuk, then on foot", line: "Small fort on the island in the lagoon." },
  { name: "Arugam Bay", province: "Eastern", district: "Ampara", lat: 6.84, lng: 81.836, vehicle: "Car or van. The point is a surf beach", line: "Use the town as a door to Kudumbigala, Kumana, and Gal Oya." },
  { name: "Gal Oya, Inginiyagala", province: "Eastern", district: "Ampara", lat: 7.216, lng: 81.535, vehicle: "Car to the boat landing. Do not swim", line: "Boat safari on Senanayake Samudra. Elephants in the water are luck." },

  { name: "Yapahuwa", province: "North Western", district: "Kurunegala", lat: 7.816, lng: 80.312, vehicle: "Car or van, then a short steep climb", line: "Thirteenth-century rock capital. The carved stair is the reason." },
  { name: "Kurunegala", province: "North Western", district: "Kurunegala", lat: 7.4863, lng: 80.3647, vehicle: "Car, bus, or train", line: "Elephant Rock above the lake. The old capitals sit in different directions." },
  { name: "Kalpitiya", province: "North Western", district: "Puttalam", lat: 8.233, lng: 79.766, vehicle: "Car or van. Boat for the reef and dolphins", line: "Kudawa is the boat point for Bar Reef. Few lifeguards on the ocean side." },
  { name: "Wilpattu", province: "North Western", district: "Puttalam", lat: 8.45, lng: 80.05, vehicle: "Jeep inside the park", line: "Dry-zone park shared with Anuradhapura. Stay on the track." },

  { name: "Sri Maha Bodhi", province: "North Central", district: "Anuradhapura", lat: 8.3447, lng: 80.3973, vehicle: "Car, bus, or train, then on foot", line: "The sacred bodhi tree. White cloth, bare feet." },
  { name: "Mihintale", province: "North Central", district: "Anuradhapura", lat: 8.3506, lng: 80.5164, vehicle: "Car or tuk-tuk, then the stair on foot", line: "The mountain where Buddhism was received. Packed at Poson." },
  { name: "Ritigala", province: "North Central", district: "Anuradhapura", lat: 8.116, lng: 80.652, vehicle: "Car to the archaeological gate, then on foot", line: "Forest monastery. The mountain above the signs is a closed reserve." },
  { name: "Gal Vihara", province: "North Central", district: "Polonnaruwa", lat: 7.9658, lng: 81.0052, vehicle: "Bicycle or car inside the ancient city", line: "Four rock-cut Buddhas. The finest stone figures in the city." },
  { name: "Minneriya", province: "North Central", district: "Polonnaruwa", lat: 8.04, lng: 80.9, vehicle: "Jeep inside the park", line: "Elephant gathering when the tank is low, often about June to September." },

  { name: "Ella", province: "Uva", district: "Badulla", lat: 6.8667, lng: 81.0466, vehicle: "Train or car. Walks are on foot", line: "The famous ridge town. Haputale is the quieter stop on the same line." },
  { name: "Nine Arch Bridge", province: "Uva", district: "Badulla", lat: 6.8769, lng: 81.0606, vehicle: "Tuk-tuk or on foot from Ella. Do not stand on the bridge", line: "The viaduct in the tea. Step off the railway when a horn sounds." },
  { name: "Haputale", province: "Uva", district: "Badulla", lat: 6.7656, lng: 80.9526, vehicle: "Train or car", line: "Ridge town for Lipton's Seat, Adisham, and the road toward Diyaluma." },
  { name: "Diyaluma", province: "Uva", district: "Badulla", lat: 6.733, lng: 81.031, vehicle: "Car to the roadside fall. The lip is on foot, and dangerous", line: "People have died at the upper pools. Stay back from the drop." },
  { name: "Kataragama", province: "Uva", district: "Monaragala", lat: 6.4135, lng: 81.3322, vehicle: "Car, van, or bus", line: "Sacred town of Kataragama Deviyo. It is in Monaragala, not Hambantota." },
  { name: "Buduruwagala", province: "Uva", district: "Monaragala", lat: 6.638, lng: 81.246, vehicle: "Car or tuk-tuk, then a short walk", line: "Seven rock-cut figures near Wellawaya. Shoes off at the carvings." },

  { name: "Ratnapura", province: "Sabaragamuwa", district: "Ratnapura", lat: 6.6828, lng: 80.3992, vehicle: "Car or bus", line: "Gem city. Buy nothing from a stranger on the street." },
  { name: "Bopath Ella", province: "Sabaragamuwa", district: "Ratnapura", lat: 6.801, lng: 80.369, vehicle: "Car or tuk-tuk, then a short walk", line: "Fall shaped like a bo leaf. A flash flood can arrive in minutes." },
  { name: "Adam's Peak", province: "Sabaragamuwa", district: "Ratnapura", lat: 6.8096, lng: 80.4994, vehicle: "Car to Dalhousie or Palabaddala, then the stair on foot", line: "Night climb in season, about December to May. The summit is a shrine." },
  { name: "Sinharaja, Kudawa", province: "Sabaragamuwa", district: "Ratnapura", lat: 6.417, lng: 80.42, vehicle: "Car or jeep on the unsealed approach. Walk with a guide", line: "Main rainforest gate. Leeches. Other gates are in Galle and Matara." },
  { name: "Pinnawala", province: "Sabaragamuwa", district: "Kegalle", lat: 7.3005, lng: 80.3872, vehicle: "Car, van, or bus", line: "Captive elephant herd by the river. Wild elephants are at Udawalawe and Minneriya." },
  { name: "Kitulgala", province: "Sabaragamuwa", district: "Kegalle", lat: 6.989, lng: 80.428, vehicle: "Car or van. Raft only with a licensed operator", line: "Kelani River. Belilena cave is the prehistoric site above the village." }
];

const DISTRICT_PROVINCE = {
  Colombo: "Western",
  Gampaha: "Western",
  Kalutara: "Western",
  Kandy: "Central",
  Matale: "Central",
  "Nuwara Eliya": "Central",
  Galle: "Southern",
  Matara: "Southern",
  Hambantota: "Southern",
  Jaffna: "Northern",
  Kilinochchi: "Northern",
  Mannar: "Northern",
  Vavuniya: "Northern",
  Mullaitivu: "Northern",
  Batticaloa: "Eastern",
  Ampara: "Eastern",
  Trincomalee: "Eastern",
  Kurunegala: "North Western",
  Puttalam: "North Western",
  Anuradhapura: "North Central",
  Polonnaruwa: "North Central",
  Badulla: "Uva",
  Monaragala: "Uva",
  Ratnapura: "Sabaragamuwa",
  Kegalle: "Sabaragamuwa"
};

const PROVINCE_COLOUR = {
  Western: "#1E5463",
  Central: "#2F6A4C",
  Southern: "#9C3B28",
  Northern: "#8A6230",
  Eastern: "#3D6B8C",
  "North Western": "#5C4A3A",
  "North Central": "#5E4A6E",
  Uva: "#2E6B58",
  Sabaragamuwa: "#7A4E2D"
};
