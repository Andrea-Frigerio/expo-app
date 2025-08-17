import React, { useState, useEffect } from 'react';
import { Search, MapPin, X } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { useWeather } from '../hooks/useWeather';

interface CitySearchProps {
  onCitySelect?: (city: string) => void;
  className?: string;
}

const CitySearch: React.FC<CitySearchProps> = ({ onCitySelect, className = '' }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedCities, setSelectedCities] = useState<string[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const { getWeatherByCity } = useWeather();

  // Predefined cities with their coordinates
  const availableCities = [
    // Norway
    'Oslo', 'Bergen', 'Trondheim', 'Stavanger', 'Tromsø', 'Kristiansand', 'Drammen', 'Fredrikstad',
    'Sandnes', 'Bodø', 'Ålesund', 'Tønsberg', 'Moss', 'Haugesund', 'Sandefjord', 'Arendal',
    // Sweden
    'Stockholm', 'Gothenburg', 'Malmö', 'Uppsala', 'Västerås', 'Örebro', 'Linköping', 'Helsingborg',
    'Jönköping', 'Norrköping', 'Lund', 'Umeå', 'Gävle', 'Borås', 'Södertälje', 'Eskilstuna',
    // Denmark
    'Copenhagen', 'Aarhus', 'Odense', 'Aalborg', 'Esbjerg', 'Randers', 'Kolding', 'Horsens',
    'Vejle', 'Roskilde', 'Herning', 'Silkeborg', 'Næstved', 'Fredericia', 'Viborg', 'Køge',
    // Finland
    'Helsinki', 'Tampere', 'Turku', 'Oulu', 'Espoo', 'Vantaa', 'Lahti', 'Kuopio',
    'Jyväskylä', 'Pori', 'Lappeenranta', 'Vaasa', 'Kotka', 'Joensuu', 'Hämeenlinna', 'Porvoo',
    // Iceland
    'Reykjavik', 'Kópavogur', 'Hafnarfjörður', 'Akureyri', 'Reykjanesbær', 'Garðabær', 'Mosfellsbær', 'Árborg',
    // United Kingdom
    'London', 'Manchester', 'Birmingham', 'Glasgow', 'Edinburgh', 'Liverpool', 'Leeds', 'Sheffield',
    'Bristol', 'Cardiff', 'Belfast', 'Newcastle', 'Brighton', 'Oxford', 'Cambridge', 'York',
    'Nottingham', 'Bradford', 'Coventry', 'Leicester', 'Stoke-on-Trent', 'Wolverhampton', 'Plymouth', 'Southampton',
    'Reading', 'Derby', 'Portsmouth', 'Luton', 'Newcastle upon Tyne', 'Preston', 'Sunderland', 'Norwich',
    // Ireland
    'Dublin', 'Cork', 'Galway', 'Limerick', 'Waterford', 'Kilkenny', 'Sligo', 'Dundalk',
    'Drogheda', 'Bray', 'Navan', 'Ennis', 'Tralee', 'Carlow', 'Newbridge', 'Portlaoise',
    // France
    'Paris', 'Marseille', 'Lyon', 'Toulouse', 'Nice', 'Nantes', 'Strasbourg', 'Montpellier',
    'Bordeaux', 'Lille', 'Rennes', 'Reims', 'Saint-Étienne', 'Toulon', 'Le Havre', 'Grenoble',
    'Dijon', 'Angers', 'Saint-Denis', 'Le Mans', 'Aix-en-Provence', 'Brest', 'Nîmes', 'Tours',
    'Limoges', 'Clermont-Ferrand', 'Villeurbanne', 'Amiens', 'Metz', 'Besançon', 'Perpignan', 'Orléans',
    // Germany
    'Berlin', 'Munich', 'Hamburg', 'Cologne', 'Frankfurt', 'Stuttgart', 'Düsseldorf', 'Dortmund',
    'Essen', 'Leipzig', 'Bremen', 'Dresden', 'Hannover', 'Nuremberg', 'Duisburg', 'Bochum',
    'Wuppertal', 'Bielefeld', 'Bonn', 'Mannheim', 'Karlsruhe', 'Wiesbaden', 'Münster', 'Gelsenkirchen',
    'Augsburg', 'Braunschweig', 'Aachen', 'Kiel', 'Halle', 'Magdeburg', 'Freiburg', 'Krefeld',
    // Netherlands
    'Amsterdam', 'Rotterdam', 'The Hague', 'Utrecht', 'Eindhoven', 'Tilburg', 'Groningen', 'Almere',
    'Breda', 'Nijmegen', 'Enschede', 'Haarlem', 'Arnhem', 'Zaanstad', 'Amersfoort', 'Apeldoorn',
    'Den Bosch', 'Zwolle', 'Leiden', 'Maastricht', 'Leeuwarden', 'Venlo', 'Helmond', 'Deventer',
    'Malden',
    // Belgium
    'Brussels', 'Antwerp', 'Ghent', 'Charleroi', 'Liège', 'Bruges', 'Namur', 'Leuven',
    'Mons', 'Aalst', 'Mechelen', 'La Louvière', 'Kortrijk', 'Hasselt', 'Ostend', 'Tournai',
    // Switzerland
    'Zurich', 'Geneva', 'Basel', 'Bern', 'Lausanne', 'Winterthur', 'St. Gallen', 'Lucerne',
    'Lugano', 'Biel', 'Thun', 'Köniz', 'Chur', 'Fribourg', 'Schaffhausen', 'Vernier',
    // Austria
    'Vienna', 'Graz', 'Linz', 'Salzburg', 'Innsbruck', 'Klagenfurt', 'Villach', 'Wels',
    'Sankt Pölten', 'Dornbirn', 'Wiener Neustadt', 'Steyr', 'Feldkirch', 'Bregenz', 'Leoben', 'Wolfsberg',
    // Spain
    'Madrid', 'Barcelona', 'Valencia', 'Seville', 'Zaragoza', 'Málaga', 'Murcia', 'Palma',
    'Las Palmas', 'Bilbao', 'Alicante', 'Córdoba', 'Valladolid', 'Vigo', 'Gijón', 'L\'Hospitalet',
    'A Coruña', 'Oviedo', 'Móstoles', 'Alcalá de Henares', 'Fuenlabrada', 'Leganés', 'Getafe', 'Alcorcón',
    // Portugal
    'Lisbon', 'Porto', 'Vila Nova de Gaia', 'Amadora', 'Braga', 'Funchal', 'Coimbra', 'Setúbal',
    'Almada', 'Agualva-Cacém', 'Queluz', 'Funchal', 'Vila Franca de Xira', 'Maia', 'Gondomar', 'Guimarães',
    // Italy
    'Rome', 'Milan', 'Naples', 'Turin', 'Palermo', 'Genoa', 'Bologna', 'Florence',
    'Bari', 'Catania', 'Venice', 'Verona', 'Messina', 'Padua', 'Trieste', 'Brescia',
    'Taranto', 'Prato', 'Modena', 'Reggio Emilia', 'Parma', 'Perugia', 'Livorno', 'Ravenna',
    // Greece
    'Athens', 'Thessaloniki', 'Patras', 'Piraeus', 'Larissa', 'Heraklion', 'Peristeri', 'Kallithea',
    'Acharnes', 'Kalamaria', 'Nikaia', 'Glyfada', 'Volos', 'Ilioupoli', 'Keratsini', 'Evosmos',
    // Poland
    'Warsaw', 'Kraków', 'Łódź', 'Wrocław', 'Poznań', 'Gdańsk', 'Szczecin', 'Bydgoszcz',
    'Lublin', 'Katowice', 'Białystok', 'Gdynia', 'Częstochowa', 'Radom', 'Sosnowiec', 'Toruń',
    // Czech Republic
    'Prague', 'Brno', 'Ostrava', 'Plzen', 'Liberec', 'Olomouc', 'Ústí nad Labem', 'České Budějovice',
    'Hradec Králové', 'Pardubice', 'Zlín', 'Havířov', 'Kladno', 'Most', 'Opava', 'Frýdek-Místek',
    // Hungary
    'Budapest', 'Debrecen', 'Szeged', 'Miskolc', 'Pécs', 'Győr', 'Nyíregyháza', 'Kecskemét',
    'Székesfehérvár', 'Szombathely', 'Szolnok', 'Tatabánya', 'Kaposvár', 'Érd', 'Veszprém', 'Békéscsaba',
    // Romania
    'Bucharest', 'Cluj-Napoca', 'Timișoara', 'Iași', 'Constanța', 'Craiova', 'Galați', 'Ploiești',
    'Brașov', 'Brăila', 'Oradea', 'Bacău', 'Pitești', 'Arad', 'Sibiu', 'Târgu Mureș',
    // Bulgaria
    'Sofia', 'Plovdiv', 'Varna', 'Burgas', 'Ruse', 'Stara Zagora', 'Pleven', 'Sliven',
    'Dobrich', 'Shumen', 'Pernik', 'Yambol', 'Haskovo', 'Pazardzhik', 'Blagoevgrad', 'Veliko Tarnovo',
    // Croatia
    'Zagreb', 'Split', 'Rijeka', 'Osijek', 'Zadar', 'Slavonski Brod', 'Pula', 'Sesvete',
    'Karlovac', 'Varaždin', 'Šibenik', 'Sisak', 'Vinkovci', 'Velika Gorica', 'Dubrovnik', 'Bjelovar',
    // Serbia
    'Belgrade', 'Novi Sad', 'Niš', 'Kragujevac', 'Subotica', 'Zrenjanin', 'Pančevo', 'Čačak',
    'Kraljevo', 'Novi Pazar', 'Kragujevac', 'Leskovac', 'Užice', 'Vranje', 'Valjevo', 'Šabac',
    // Ukraine
    'Kyiv', 'Kharkiv', 'Odesa', 'Dnipro', 'Donetsk', 'Zaporizhzhia', 'Lviv', 'Kryvyi Rih',
    'Mykolaiv', 'Mariupol', 'Luhansk', 'Vinnytsia', 'Simferopol', 'Sevastopol', 'Kherson', 'Poltava',
    // Russia
    'Moscow', 'Saint Petersburg', 'Novosibirsk', 'Yekaterinburg', 'Kazan', 'Nizhny Novgorod', 'Chelyabinsk', 'Samara',
    'Omsk', 'Rostov-on-Don', 'Ufa', 'Krasnoyarsk', 'Perm', 'Voronezh', 'Volgograd', 'Saratov',
    // Turkey
    'Istanbul', 'Ankara', 'Izmir', 'Bursa', 'Antalya', 'Adana', 'Konya', 'Gaziantep',
    'Kayseri', 'Mersin', 'Diyarbakır', 'Şanlıurfa', 'Eskişehir', 'Denizli', 'Samsun', 'Malatya',
    // Estonia
    'Tallinn', 'Tartu', 'Narva', 'Pärnu', 'Kohtla-Järve', 'Viljandi', 'Rakvere', 'Sillamäe',
    // Latvia
    'Riga', 'Daugavpils', 'Liepāja', 'Jelgava', 'Jūrmala', 'Ventspils', 'Rēzekne', 'Valmiera',
    // Lithuania
    'Vilnius', 'Kaunas', 'Klaipėda', 'Šiauliai', 'Panevėžys', 'Alytus', 'Marijampolė', 'Mažeikiai',
    // Slovakia
    'Bratislava', 'Košice', 'Prešov', 'Žilina', 'Banská Bystrica', 'Nitra', 'Trnava', 'Trenčín',
    // Slovenia
    'Ljubljana', 'Maribor', 'Celje', 'Kranj', 'Velenje', 'Koper', 'Novo Mesto', 'Ptuj',
    // Bosnia and Herzegovina
    'Sarajevo', 'Banja Luka', 'Tuzla', 'Zenica', 'Mostar', 'Bijeljina', 'Prijedor', 'Brčko',
    // Montenegro
    'Podgorica', 'Nikšić', 'Herceg Novi', 'Bar', 'Cetinje', 'Budva', 'Berane', 'Pljevlja',
    // North Macedonia
    'Skopje', 'Bitola', 'Kumanovo', 'Prilep', 'Tetovo', 'Veles', 'Štip', 'Ohrid',
    // Albania
    'Tirana', 'Durrës', 'Vlorë', 'Elbasan', 'Shkodër', 'Fier', 'Korçë', 'Berat',
    // Kosovo
    'Pristina', 'Prizren', 'Peja', 'Mitrovica', 'Gjakova', 'Gjilan', 'Ferizaj', 'Podujeva',
    // Moldova
    'Chișinău', 'Tiraspol', 'Bălți', 'Bender', 'Rîbnița', 'Cahul', 'Ungheni', 'Soroca',
    // Luxembourg
    'Luxembourg City', 'Esch-sur-Alzette', 'Differdange', 'Dudelange', 'Ettelbruck', 'Diekirch', 'Wiltz', 'Grevenmacher',
    // Malta
    'Valletta', 'Birkirkara', 'Mosta', 'Qormi', 'Żabbar', 'Sliema', 'San Ġwann', 'Naxxar',
    // Cyprus
    'Nicosia', 'Limassol', 'Larnaca', 'Paphos', 'Famagusta', 'Kyrenia', 'Aradippou', 'Latsia',
    // Iceland (additional cities)
    'Húsavík', 'Selfoss', 'Akranes', 'Hveragerði', 'Ísafjörður', 'Egilsstaðir', 'Höfn', 'Sauðárkrókur',
    // Faroe Islands
    'Tórshavn', 'Klaksvík', 'Runavík', 'Eystur', 'Fuglafjørður', 'Vágur', 'Vestmanna', 'Sørvágur',
    // Greenland
    'Nuuk', 'Sisimiut', 'Ilulissat', 'Qaqortoq', 'Aasiaat', 'Maniitsoq', 'Paamiut', 'Uummannaq',
    // Andorra
    'Andorra la Vella', 'Escaldes-Engordany', 'Encamp', 'Sant Julià de Lòria', 'La Massana', 'Canillo', 'Ordino',
    // Monaco
    'Monaco', 'Monte Carlo', 'La Condamine', 'Fontvieille',
    // San Marino
    'San Marino', 'Serravalle', 'Borgo Maggiore', 'Domagnano', 'Fiorentino', 'Acquaviva', 'Faetano', 'Montegiardino',
    // Liechtenstein
    'Vaduz', 'Schaan', 'Triesen', 'Balzers', 'Eschen', 'Mauren', 'Triesenberg', 'Ruggell',
    // Vatican City
    'Vatican City',
    // United States
    'New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix', 'Philadelphia', 'San Antonio', 'San Diego',
    'Dallas', 'San Jose', 'Austin', 'Jacksonville', 'Fort Worth', 'Columbus', 'Charlotte', 'San Francisco',
    'Indianapolis', 'Seattle', 'Denver', 'Washington', 'Boston', 'El Paso', 'Nashville', 'Detroit',
    'Oklahoma City', 'Portland', 'Las Vegas', 'Memphis', 'Louisville', 'Baltimore', 'Milwaukee', 'Albuquerque',
    'Tucson', 'Fresno', 'Sacramento', 'Atlanta', 'Kansas City', 'Long Beach', 'Colorado Springs', 'Raleigh',
    'Miami', 'Virginia Beach', 'Omaha', 'Oakland', 'Minneapolis', 'Tulsa', 'Arlington', 'Tampa',
    'New Orleans', 'Wichita', 'Cleveland', 'Bakersfield', 'Aurora', 'Anaheim', 'Honolulu', 'Santa Ana',
    // Canada
    'Toronto', 'Vancouver', 'Montreal', 'Calgary', 'Edmonton', 'Ottawa', 'Winnipeg', 'Quebec City',
    'Hamilton', 'Kitchener', 'London', 'Victoria', 'Halifax', 'Oshawa', 'Windsor', 'Saskatoon',
    'St. Catharines', 'Regina', 'St. John\'s', 'Kelowna', 'Barrie', 'Sherbrooke', 'Guelph', 'Kingston',
    // Mexico
    'Mexico City', 'Guadalajara', 'Monterrey', 'Puebla', 'Tijuana', 'Ciudad Juárez', 'León', 'Zapopan',
    'Acapulco', 'Tlalnepantla', 'Mérida', 'Chihuahua', 'San Luis Potosí', 'Aguascalientes', 'Hermosillo', 'Saltillo',
    // Brazil
    'São Paulo', 'Rio de Janeiro', 'Brasília', 'Salvador', 'Fortaleza', 'Belo Horizonte', 'Manaus', 'Curitiba',
    'Recife', 'Porto Alegre', 'Belém', 'Goiânia', 'Guarulhos', 'Campinas', 'Nova Iguaçu', 'São Gonçalo',
    // Argentina
    'Buenos Aires', 'Córdoba', 'Rosario', 'Mendoza', 'San Miguel de Tucumán', 'La Plata', 'Mar del Plata', 'Salta',
    // Chile
    'Santiago', 'Valparaíso', 'Concepción', 'La Serena', 'Antofagasta', 'Temuco', 'Viña del Mar', 'Talca',
    // Colombia
    'Bogotá', 'Medellín', 'Cali', 'Barranquilla', 'Cartagena', 'Cúcuta', 'Bucaramanga', 'Pereira',
    // Peru
    'Lima', 'Arequipa', 'Trujillo', 'Chiclayo', 'Piura', 'Iquitos', 'Cusco', 'Chimbote',
    // Venezuela
    'Caracas', 'Maracaibo', 'Valencia', 'Barquisimeto', 'Maracay', 'Ciudad Guayana', 'Petare', 'Maturín',
    // Japan
    'Tokyo', 'Osaka', 'Kyoto', 'Yokohama', 'Nagoya', 'Sapporo', 'Kobe', 'Fukuoka',
    'Kawasaki', 'Hiroshima', 'Kitakyushu', 'Sendai', 'Chiba', 'Sakai', 'Niigata', 'Hamamatsu',
    // South Korea
    'Seoul', 'Busan', 'Incheon', 'Daegu', 'Daejeon', 'Gwangju', 'Suwon', 'Ulsan',
    'Changwon', 'Seongnam', 'Goyang', 'Bucheon', 'Ansan', 'Jeonju', 'Anyang', 'Pohang',
    // China
    'Beijing', 'Shanghai', 'Guangzhou', 'Shenzhen', 'Tianjin', 'Chongqing', 'Chengdu', 'Nanjing',
    'Wuhan', 'Xi\'an', 'Hangzhou', 'Dongguan', 'Foshan', 'Shenyang', 'Harbin', 'Jinan',
    // Taiwan
    'Taipei', 'Kaohsiung', 'Taichung', 'Tainan', 'Taoyuan', 'Hsinchu', 'Keelung', 'Chiayi',
    // Hong Kong
    'Hong Kong', 'Kowloon', 'New Territories',
    // Singapore
    'Singapore',
    // Malaysia
    'Kuala Lumpur', 'George Town', 'Ipoh', 'Shah Alam', 'Johor Bahru', 'Malacca City', 'Alor Setar', 'Miri',
    // Thailand
    'Bangkok', 'Chiang Mai', 'Pattaya', 'Hat Yai', 'Udon Thani', 'Khon Kaen', 'Nakhon Ratchasima', 'Chiang Rai',
    // Vietnam
    'Ho Chi Minh City', 'Hanoi', 'Da Nang', 'Hai Phong', 'Can Tho', 'Bien Hoa', 'Hue', 'Nha Trang',
    // Philippines
    'Manila', 'Quezon City', 'Davao City', 'Caloocan', 'Cebu City', 'Zamboanga City', 'Antipolo', 'Pasig',
    // Indonesia
    'Jakarta', 'Surabaya', 'Bandung', 'Medan', 'Semarang', 'Palembang', 'Makassar', 'Tangerang',
    // India
    'Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai', 'Kolkata', 'Ahmedabad', 'Pune',
    'Jaipur', 'Surat', 'Lucknow', 'Kanpur', 'Nagpur', 'Indore', 'Thane', 'Bhopal',
    // Pakistan
    'Karachi', 'Lahore', 'Faisalabad', 'Rawalpindi', 'Multan', 'Hyderabad', 'Gujranwala', 'Peshawar',
    // Bangladesh
    'Dhaka', 'Chittagong', 'Khulna', 'Rajshahi', 'Sylhet', 'Barisal', 'Rangpur', 'Mymensingh',
    // Sri Lanka
    'Colombo', 'Gampaha', 'Kalutara', 'Kandy', 'Matale', 'Nuwara Eliya', 'Galle', 'Matara',
    // Nepal
    'Kathmandu', 'Pokhara', 'Lalitpur', 'Bharatpur', 'Biratnagar', 'Birgunj', 'Dharan', 'Butwal',
    // Australia
    'Sydney', 'Melbourne', 'Brisbane', 'Perth', 'Adelaide', 'Gold Coast', 'Newcastle', 'Canberra',
    'Sunshine Coast', 'Wollongong', 'Hobart', 'Geelong', 'Townsville', 'Cairns', 'Toowoomba', 'Darwin',
    // New Zealand
    'Auckland', 'Wellington', 'Christchurch', 'Hamilton', 'Tauranga', 'Napier-Hastings', 'Dunedin', 'Palmerston North',
    // South Africa
    'Johannesburg', 'Cape Town', 'Durban', 'Pretoria', 'Port Elizabeth', 'Bloemfontein', 'East London', 'Kimberley',
    // Egypt
    'Cairo', 'Alexandria', 'Giza', 'Shubra El Kheima', 'Port Said', 'Suez', 'Luxor', 'Mansoura',
    // Nigeria
    'Lagos', 'Kano', 'Ibadan', 'Kaduna', 'Port Harcourt', 'Benin City', 'Maiduguri', 'Zaria',
    // Kenya
    'Nairobi', 'Mombasa', 'Kisumu', 'Nakuru', 'Eldoret', 'Thika', 'Malindi', 'Kitale',
    // Ethiopia
    'Addis Ababa', 'Dire Dawa', 'Mekelle', 'Gondar', 'Bahir Dar', 'Dessie', 'Jimma', 'Jijiga',
    // Ghana
    'Accra', 'Kumasi', 'Tamale', 'Sekondi-Takoradi', 'Ashaiman', 'Cape Coast', 'Obuasi', 'Tema',
    // Morocco
    'Casablanca', 'Rabat', 'Fez', 'Marrakech', 'Agadir', 'Tangier', 'Meknes', 'Oujda',
    // Algeria
    'Algiers', 'Oran', 'Constantine', 'Annaba', 'Batna', 'Blida', 'Sétif', 'Chlef',
    // Tunisia
    'Tunis', 'Sfax', 'Sousse', 'Ettadhamen', 'Kairouan', 'Gabès', 'Ariana', 'Gafsa',
    // UAE
    'Dubai', 'Abu Dhabi', 'Sharjah', 'Al Ain', 'Ajman', 'Ras Al Khaimah', 'Fujairah', 'Umm Al Quwain',
    // Saudi Arabia
    'Riyadh', 'Jeddah', 'Mecca', 'Medina', 'Dammam', 'Taif', 'Tabuk', 'Buraidah',
    // Qatar
    'Doha', 'Al Wakrah', 'Al Khor', 'Al Rayyan', 'Umm Salal', 'Al Daayen', 'Al Shamal', 'Al Gharafa',
    // Kuwait
    'Kuwait City', 'Salmiya', 'Jahra', 'Kuwait City', 'Farwaniya', 'Mubarak Al-Kabeer', 'Ahmadi', 'Hawalli',
    // Bahrain
    'Manama', 'Muharraq', 'Riffa', 'Hamad Town', 'A\'ali', 'Isa Town', 'Sitra', 'Budaiya',
    // Oman
    'Muscat', 'Salalah', 'Sohar', 'Nizwa', 'Sur', 'Ibri', 'Saham', 'Barka',
    // Jordan
    'Amman', 'Zarqa', 'Irbid', 'Al Salt', 'Al Aqabah', 'Madaba', 'Al Karak', 'Al Tafilah',
    // Lebanon
    'Beirut', 'Tripoli', 'Sidon', 'Tyre', 'Nabatieh', 'Jounieh', 'Zahle', 'Baalbek',
    // Israel
    'Tel Aviv', 'Jerusalem', 'Haifa', 'Rishon LeZion', 'Petah Tikva', 'Ashdod', 'Netanya', 'Beer Sheva',
    // Iran
    'Tehran', 'Mashhad', 'Isfahan', 'Tabriz', 'Shiraz', 'Kerman', 'Yazd', 'Qom',
    // Iraq
    'Baghdad', 'Basra', 'Mosul', 'Erbil', 'Sulaymaniyah', 'Najaf', 'Karbala', 'Kirkuk',
    // Syria
    'Damascus', 'Aleppo', 'Homs', 'Hama', 'Latakia', 'Raqqa', 'Deir ez-Zor', 'Idlib',
    // Yemen
    'Sana\'a', 'Aden', 'Taiz', 'Hodeidah', 'Ibb', 'Dhamar', 'Al Mukalla', 'Zinjibar',
    // Afghanistan
    'Kabul', 'Kandahar', 'Herat', 'Mazar-i-Sharif', 'Kunduz', 'Jalalabad', 'Ghazni', 'Balkh',
    // Kazakhstan
    'Almaty', 'Nur-Sultan', 'Shymkent', 'Aktobe', 'Karaganda', 'Taraz', 'Pavlodar', 'Oskemen',
    // Uzbekistan
    'Tashkent', 'Samarkand', 'Namangan', 'Andijan', 'Bukhara', 'Nukus', 'Qarshi', 'Kokand',
    // Kyrgyzstan
    'Bishkek', 'Osh', 'Jalal-Abad', 'Karakol', 'Talas', 'Naryn', 'Balykchy', 'Tokmok',
    // Tajikistan
    'Dushanbe', 'Khujand', 'Kulob', 'Qurghonteppa', 'Istaravshan', 'Vahdat', 'Tursunzoda', 'Konibodom',
    // Turkmenistan
    'Ashgabat', 'Türkmenabat', 'Daşoguz', 'Mary', 'Balkanabat', 'Bayramaly', 'Türkmenbaşy', 'Tejen',
    // Azerbaijan
    'Baku', 'Ganja', 'Sumqayit', 'Mingachevir', 'Lankaran', 'Saatly', 'Quba', 'Shaki',
    // Georgia
    'Tbilisi', 'Kutaisi', 'Batumi', 'Rustavi', 'Zugdidi', 'Gori', 'Poti', 'Khashuri',
    // Armenia
    'Yerevan', 'Gyumri', 'Vanadzor', 'Vagharshapat', 'Abovyan', 'Kapan', 'Hrazdan', 'Ijevan',
    // Mongolia
    'Ulaanbaatar', 'Erdenet', 'Darkhan', 'Choibalsan', 'Mörön', 'Nalaikh', 'Khovd', 'Ölgii',
    // North Korea
    'Pyongyang', 'Hamhung', 'Chongjin', 'Nampo', 'Sinuiju', 'Wonsan', 'Sariwon', 'Haeju',
    // Myanmar
    'Yangon', 'Mandalay', 'Naypyidaw', 'Bago', 'Mawlamyine', 'Pathein', 'Meiktila', 'Myitkyina',
    // Cambodia
    'Phnom Penh', 'Battambang', 'Siem Reap', 'Sihanoukville', 'Kampong Cham', 'Kampong Thom', 'Kampot', 'Kratie',
    // Laos
    'Vientiane', 'Luang Prabang', 'Pakse', 'Savannakhet', 'Thakhek', 'Xam Neua', 'Luang Namtha', 'Phonsavan',
    // Brunei
    'Bandar Seri Begawan', 'Kuala Belait', 'Seria', 'Tutong', 'Bangar', 'Labi', 'Sukang', 'Lumut',
    // East Timor
    'Dili', 'Baucau', 'Maliana', 'Liquiçá', 'Aileu', 'Lospalos', 'Same', 'Suai',
    // Papua New Guinea
    'Port Moresby', 'Lae', 'Mount Hagen', 'Madang', 'Goroka', 'Kokopo', 'Mendi', 'Kimbe',
    // Fiji
    'Suva', 'Lautoka', 'Nadi', 'Labasa', 'Ba', 'Levuka', 'Sigatoka', 'Tavua',
    // Vanuatu
    'Port Vila', 'Luganville', 'Norsup', 'Sola', 'Lakatoro', 'Isangel', 'Lénakel', 'Saratamata',
    // New Caledonia
    'Nouméa', 'Mont-Dore', 'Dumbéa', 'Païta', 'Lifou', 'Maré', 'Ouvéa', 'Tiga',
    // French Polynesia
    'Papeete', 'Faaa', 'Punaauia', 'Pirae', 'Mahina', 'Paea', 'Papara', 'Teva I Uta',
    // Samoa
    'Apia', 'Salelologa', 'Asau', 'Safotulafai', 'Safotu', 'Satupa\'itea', 'Falealupo', 'Gataivai',
    // Tonga
    'Nuku\'alofa', 'Neiafu', 'Pangai', 'Ohonua', 'Hihifo', 'Kolovai', 'Vaini', 'Tatakamotonga',
    // Cook Islands
    'Avarua', 'Arutanga', 'Amuri', 'Matavera', 'Titikaveka', 'Ngatangiia', 'Takuvaine', 'Rarotonga',
    // Niue
    'Alofi', 'Hakupu', 'Avatele', 'Mutalau', 'Tamakautoga', 'Liku', 'Lakepa', 'Tuapa',
    // Tokelau
    'Atafu', 'Nukunonu', 'Fakaofo', 'Nukunonu', 'Atafu', 'Fakaofo', 'Nukunonu', 'Atafu',
    // Tuvalu
    'Funafuti', 'Vaiaku', 'Fongafale', 'Alapi', 'Senala', 'Fakaifou', 'Lofeagai', 'Tekavatoetoe',
    // Kiribati
    'South Tarawa', 'Betio', 'Bairiki', 'Bikenibeu', 'Teaoraereke', 'Eita', 'Banraeaba', 'Taborio',
    // Marshall Islands
    'Majuro', 'Ebeye', 'Arno', 'Jaluit', 'Wotje', 'Aur', 'Maloelap', 'Ailuk',
    // Micronesia
    'Palikir', 'Weno', 'Kolonia', 'Tofol', 'Lelu', 'Madolenihmw', 'Kitti', 'Sokehs',
    // Palau
    'Ngerulmud', 'Koror', 'Melekeok', 'Ngaraard', 'Ngarchelong', 'Ngardmau', 'Ngaremlengui', 'Ngatpang',
    // Nauru
    'Yaren', 'Denigomodu', 'Meneng', 'Anabar', 'Anibare', 'Boe', 'Buada', 'Ijuw',
    // Solomon Islands
    'Honiara', 'Gizo', 'Auki', 'Kirakira', 'Buala', 'Tulagi', 'Taro', 'Lata',
    // Samoa
    'Apia', 'Salelologa', 'Asau', 'Safotulafai', 'Safotu', 'Satupa\'itea', 'Falealupo', 'Gataivai',
    // Tonga
    'Nuku\'alofa', 'Neiafu', 'Pangai', 'Ohonua', 'Hihifo', 'Kolovai', 'Vaini', 'Tatakamotonga',
    // Cook Islands
    'Avarua', 'Arutanga', 'Amuri', 'Matavera', 'Titikaveka', 'Ngatangiia', 'Takuvaine', 'Rarotonga',
    // Niue
    'Alofi', 'Hakupu', 'Avatele', 'Mutalau', 'Tamakautoga', 'Liku', 'Lakepa', 'Tuapa',
    // Tokelau
    'Atafu', 'Nukunonu', 'Fakaofo', 'Nukunonu', 'Atafu', 'Fakaofo', 'Nukunonu', 'Atafu',
    // Tuvalu
    'Funafuti', 'Vaiaku', 'Fongafale', 'Alapi', 'Senala', 'Fakaifou', 'Lofeagai', 'Tekavatoetoe',
    // Kiribati
    'South Tarawa', 'Betio', 'Bairiki', 'Bikenibeu', 'Teaoraereke', 'Eita', 'Banraeaba', 'Taborio',
    // Marshall Islands
    'Majuro', 'Ebeye', 'Arno', 'Jaluit', 'Wotje', 'Aur', 'Maloelap', 'Ailuk',
    // Micronesia
    'Palikir', 'Weno', 'Kolonia', 'Tofol', 'Lelu', 'Madolenihmw', 'Kitti', 'Sokehs',
    // Palau
    'Ngerulmud', 'Koror', 'Melekeok', 'Ngaraard', 'Ngarchelong', 'Ngardmau', 'Ngaremlengui', 'Ngatpang',
    // Nauru
    'Yaren', 'Denigomodu', 'Meneng', 'Anabar', 'Anibare', 'Boe', 'Buada', 'Ijuw',
    // Solomon Islands
    'Honiara', 'Gizo', 'Auki', 'Kirakira', 'Buala', 'Tulagi', 'Taro', 'Lata'
  ];

  // Filter cities based on search term
  useEffect(() => {
    if (searchTerm.trim() === '') {
      setSuggestions([]);
      setShowSuggestions(false);
      setIsSearching(false);
      return;
    }

    setIsSearching(true);
    
    // Add a small delay to show the searching state
    const timer = setTimeout(() => {
      const filtered = availableCities.filter(city =>
        city.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setSuggestions(filtered.slice(0, 5)); // Show max 5 suggestions
      setShowSuggestions(filtered.length > 0);
      setIsSearching(false);
    }, 150);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  const handleCitySelect = async (city: string) => {
    if (!selectedCities.includes(city)) {
      setSelectedCities(prev => [...prev, city]);
      onCitySelect?.(city);
      
      try {
        await getWeatherByCity(city);
      } catch (error) {
        console.error('Failed to get weather for city:', error);
      }
    }
    
    setSearchTerm('');
    setShowSuggestions(false);
  };

  const removeCity = (cityToRemove: string) => {
    setSelectedCities(prev => prev.filter(city => city !== cityToRemove));
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && suggestions.length > 0) {
      handleCitySelect(suggestions[0]);
    }
  };

  return (
    <div className={`relative ${className}`}>
      {/* Search Input */}
      <div className="relative">
        <Search className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 transition-colors duration-200 ${
          searchTerm ? 'text-cyan-400' : 'text-gray-400'
        }`} />
        <Input
          type="text"
          placeholder="Search for a city..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onKeyPress={handleKeyPress}
          className={`pl-10 pr-4 py-2 bg-white/10 backdrop-blur-sm border-white/20 text-white placeholder-gray-400 focus:ring-2 focus:ring-cyan-400 transition-all duration-200 ${
            searchTerm ? 'ring-2 ring-cyan-400/50' : ''
          }`}
        />
        {searchTerm && (
          <button
            onClick={() => setSearchTerm('')}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
            title="Clear search"
          >
            <X className="w-4 h-4" />
          </button>
        )}
        {isSearching && (
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
            <div className="w-4 h-4 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin"></div>
          </div>
        )}
      </div>

      {/* Suggestions Dropdown */}
      {showSuggestions && (
        <Card className="absolute top-full left-0 right-0 mt-1 z-50 bg-white/10 backdrop-blur-sm border-white/20 shadow-lg animate-in fade-in-0 slide-in-from-top-1 duration-200">
          <CardContent className="p-2">
            {suggestions.length > 0 ? (
              <>
                <div className="px-2 py-1 text-xs text-white/60 border-b border-white/10 mb-2">
                  Found {suggestions.length} city{suggestions.length !== 1 ? 'ies' : ''}
                </div>
                {suggestions.map((city) => (
                  <button
                    key={city}
                    onClick={() => handleCitySelect(city)}
                    className="w-full text-left px-3 py-2 hover:bg-white/10 rounded-md text-white flex items-center gap-2 transition-colors"
                  >
                    <MapPin className="w-4 h-4 text-cyan-400" />
                    {city}
                  </button>
                ))}
              </>
            ) : (
              <div className="px-3 py-2 text-white/60 text-sm">
                No cities found matching "{searchTerm}"
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Selected Cities */}
      {selectedCities.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2 animate-in fade-in-0 slide-in-from-bottom-2 duration-300">
          {selectedCities.map((city) => (
            <Badge
              key={city}
              variant="secondary"
              className="bg-cyan-500/20 text-cyan-200 hover:bg-cyan-500/30 cursor-pointer flex items-center gap-1 transition-all duration-200 hover:scale-105"
              onClick={() => removeCity(city)}
            >
              <MapPin className="w-3 h-3" />
              {city}
              <X className="w-3 h-3 ml-1" />
            </Badge>
          ))}
        </div>
      )}

      {/* Popular Cities - Only show when not searching and no cities selected */}
      {selectedCities.length === 0 && !searchTerm && !showSuggestions && (
        <div className="mt-4 animate-in fade-in-0 slide-in-from-bottom-2 duration-300">
          <p className="text-white/70 text-sm mb-2">Popular cities:</p>
          <div className="flex flex-wrap gap-2">
            {['Oslo', 'London', 'New York', 'Tokyo', 'Sydney'].map((city) => (
              <Button
                key={city}
                variant="outline"
                size="sm"
                onClick={() => handleCitySelect(city)}
                className="bg-white/10 border-white/20 text-white hover:bg-white/20 transition-all duration-200 hover:scale-105"
              >
                {city}
              </Button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default CitySearch; 