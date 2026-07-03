// nepal-address-selector-enhanced.js
class NepalAddressSelector {
    constructor(containerId, onAddressChange = null) {
        this.container = document.getElementById(containerId);
        this.onAddressChange = onAddressChange;
        this.currentStep = 'province';
        this.selectedProvince = null;
        this.selectedDistrict = null;
        this.selectedMunicipality = null;
        this.selectedWard = null;
        this.selectedTole = null;
        this.customLocation = null;
        this.additionalAddressText = '';
        this.exactLocationDetails = null;
        
        // Complete Nepal data structure
        this.nepalData = this.getCompleteNepalData();
        
        this.init();
    }

    getCompleteNepalData() {
        return {
            provinces: [
                { id: 1, name: "Province 1" },
                { id: 2, name: "Province 2" },
                { id: 3, name: "Bagmati Province" },
                { id: 4, name: "Gandaki Province" },
                { id: 5, name: "Lumbini Province" },
                { id: 6, name: "Karnali Province" },
                { id: 7, name: "Sudurpashchim Province" }
            ],
            districts: {
                1: ["Bhojpur", "Dhankuta", "Ilam", "Jhapa", "Khotang", "Morang", "Okhaldhunga", "Panchthar", "Sankhuwasabha", "Solukhumbu", "Sunsari", "Taplejung", "Terhathum", "Udayapur"],
                2: ["Parsa", "Bara", "Rautahat", "Sarlahi", "Dhanusha", "Siraha", "Mahottari", "Saptari"],
                3: ["Sindhuli", "Ramechhap", "Dolakha", "Bhaktapur", "Dhading", "Kathmandu", "Kavrepalanchok", "Lalitpur", "Nuwakot", "Rasuwa", "Sindhupalchok", "Chitwan", "Makwanpur"],
                4: ["Baglung", "Gorkha", "Kaski", "Lamjung", "Manang", "Mustang", "Myagdi", "Nawalpur", "Parbat", "Syangja", "Tanahun"],
                5: ["Kapilvastu", "Parasi", "Rupandehi", "Arghakhanchi", "Gulmi", "Palpa", "Dang", "Pyuthan", "Rolpa", "Eastern Rukum", "Banke", "Bardiya"],
                6: ["Western Rukum", "Salyan", "Dolpa", "Humla", "Jumla", "Kalikot", "Mugu", "Surkhet", "Dailekh", "Jajarkot"],
                7: ["Kailali", "Achham", "Doti", "Bajhang", "Bajura", "Kanchanpur", "Dadeldhura", "Baitadi", "Darchula"]
            },
            municipalities: this.getAllMunicipalities(),
            wards: this.getAllWards(),
            toles: this.getAllToles()
        };
    }

    getAllMunicipalities() {
        return {
            // Province 1
            "Bhojpur": ["Bhojpur Municipality", "Shadananda Municipality", "Tyamke Maiyunm Rural Municipality", "Pauwadungma Rural Municipality", "Arun Rural Municipality", "Salpasilichho Rural Municipality", "Hatuwagadhi Rural Municipality"],
            "Dhankuta": ["Dhankuta Municipality", "Pakhribas Municipality", "Mahalaxmi Municipality", "Khalsa Chhintang Sahidbhumi Rural Municipality", "Chhathar Jorpati Rural Municipality", "Chaubise Rural Municipality"],
            "Ilam": ["Ilam Municipality", "Deumai Municipality", "Mai Municipality", "Suryodaya Municipality", "Phakphokthum Rural Municipality", "Mai Jogmai Rural Municipality", "Chulachuli Rural Municipality", "Rong Rural Municipality", "Sandakpur Rural Municipality"],
            "Jhapa": ["Bhadrapur Municipality", "Birtamod Municipality", "Damak Municipality", "Arjundhara Municipality", "Kankai Municipality", "Shivasatakshi Municipality", "Gauradaha Municipality", "Mechinagar Municipality", "Buddhashanti Rural Municipality", "Kachankawal Rural Municipality", "Haldibari Rural Municipality", "Barhadashi Rural Municipality", "Jhapa Rural Municipality", "Gaurigunj Rural Municipality", "Kamal Rural Municipality"],
            "Khotang": ["Diktel Rupakot Majhuwagadhi Municipality", "Halesi Tuwachung Municipality", "Khotehang Rural Municipality", "Diprung Chuichumma Rural Municipality", "Ainselukhark Rural Municipality", "Rawabesi Rural Municipality", "Sakela Rural Municipality", "Barahapokhari Rural Municipality", "Kepilasgadhi Rural Municipality", "Jantedhunga Rural Municipality", "Lamidanda Rural Municipality"],
            "Morang": ["Biratnagar Metropolitan City", "Sundar Haraicha Municipality", "Belbari Municipality", "Pathari Shanischare Municipality", "Rangeli Municipality", "Urlabari Municipality", "Ratuwamai Municipality", "Sunawarshi Municipality", "Letang Municipality", "Budhiganga Rural Municipality", "Dhanpalthan Rural Municipality", "Kanepokhari Rural Municipality", "Katahari Rural Municipality", "Gramthan Rural Municipality", "Jahada Rural Municipality", "Miklajung Rural Municipality", "Kerabari Rural Municipality"],
            "Okhaldhunga": ["Siddhicharan Municipality", "Manebhanjyang Rural Municipality", "Champadevi Rural Municipality", "Sunkoshi Rural Municipality", "Molung Rural Municipality", "Chishankhugadhi Rural Municipality", "Khijidemba Rural Municipality"],
            "Panchthar": ["Phidim Municipality", "Hilihang Rural Municipality", "Kummayak Rural Municipality", "Miklajung Rural Municipality", "Tumbewa Rural Municipality", "Yangwarak Rural Municipality", "Falelung Rural Municipality", "Falgunanda Rural Municipality"],
            "Sankhuwasabha": ["Khandbari Municipality", "Chainpur Municipality", "Dharmadevi Municipality", "Panchakhapan Municipality", "Madi Municipality", "Silichong Municipality", "Bhotkhola Rural Municipality", "Chichila Rural Municipality", "Sabhapokhari Rural Municipality", "Makalu Rural Municipality", "Sisuwa Rural Municipality"],
            "Solukhumbu": ["Solududhakunda Municipality", "Dudhakaushika Rural Municipality", "Necha Salyan Rural Municipality", "Dudhkoshi Rural Municipality", "Maha Kulung Rural Municipality", "Sotang Rural Municipality", "Khumbu Pasang Lhamu Rural Municipality", "Likhu Pike Rural Municipality"],
            "Sunsari": ["Itahari Sub-Metropolitan City", "Dharan Sub-Metropolitan City", "Inaruwa Municipality", "Duhabi Municipality", "Ramdhuni Municipality", "Barahachhetra Municipality", "Koshi Rural Municipality", "Harinagara Rural Municipality", "Bhokraha Rural Municipality", "Dewanganj Rural Municipality", "Gadhi Rural Municipality"],
            "Taplejung": ["Phungling Municipality", "Aathrai Triveni Rural Municipality", "Sidingwa Rural Municipality", "Phaktanglung Rural Municipality", "Mikkwakhola Rural Municipality", "Maiwakhola Rural Municipality", "Yangwarak Rural Municipality", "Sirijangha Rural Municipality"],
            "Terhathum": ["Myanglung Municipality", "Laligurans Municipality", "Aathrai Rural Municipality", "Chhathar Rural Municipality", "Phedap Rural Municipality", "Menchayam Rural Municipality"],
            "Udayapur": ["Triyuga Municipality", "Chaudandigadhi Municipality", "Katari Municipality", "Belaka Municipality", "Udayapurgadhi Rural Municipality", "Rautamai Rural Municipality", "Tapli Rural Municipality"],

            // Province 2
            "Parsa": ["Birgunj Metropolitan City", "Bahudarmai Municipality", "Parsagadhi Municipality", "Pokhariya Municipality", "Bindabasini Rural Municipality", "Dhobini Rural Municipality", "Chhipaharmai Rural Municipality", "Jagarnathpur Rural Municipality", "Jirabhawani Rural Municipality", "Kalikamai Rural Municipality", "Paterwa Sugauli Rural Municipality", "Sakhuwa Prasauni Rural Municipality", "Thori Rural Municipality"],
            "Bara": ["Kalaiya Sub-Metropolitan City", "Jitpur Simara Sub-Metropolitan City", "Kolhabi Municipality", "Nijgadh Municipality", "Mahagadhimai Municipality", "Simraungadh Municipality", "Pacharauta Municipality", "Pheta Rural Municipality", "Bishrampur Rural Municipality", "Prasauni Rural Municipality", "Adarsh Kotwal Rural Municipality", "Karaiyamai Rural Municipality", "Devtal Rural Municipality", "Baragadhi Rural Municipality", "Suwarna Rural Municipality"],
            "Rautahat": ["Gaur Municipality", "Chandrapur Municipality", "Garuda Municipality", "Baudhimai Municipality", "Rajpur Farhadawa Municipality", "Rajdevi Municipality", "Gadhimai Municipality", "Brindaban Municipality", "Ishanath Municipality", "Katahariya Municipality", "Madhav Narayan Municipality", "Maulapur Municipality", "Dewahi Gonahi Municipality", "Durga Bhagwati Rural Municipality", "Yamunamai Rural Municipality", "Phatuwa Bijayapur Municipality", "Gujara Municipality"],
            "Sarlahi": ["Malangawa Municipality", "Balara Municipality", "Hariwan Municipality", "Ishworpur Municipality", "Lalbandi Municipality", "Bagmati Municipality", "Kabilasi Municipality", "Chakraghatta Rural Municipality", "Chandranagar Rural Municipality", "Dhankaul Rural Municipality", "Brahmapuri Rural Municipality", "Ramnagar Rural Municipality", "Basbariya Rural Municipality", "Haripurwa Municipality", "Barahathawa Municipality", "Godaita Municipality", "Haripur Municipality"],
            "Dhanusha": ["Janakpur Sub-Metropolitan City", "Chhireshwarnath Municipality", "Ganeshman Charnath Municipality", "Dhanusadham Municipality", "Mithila Municipality", "Sahidnagar Municipality", "Aurahi Municipality", "Bateshwar Rural Municipality", "Bideha Municipality", "Dhanauji Rural Municipality", "Janaknandini Rural Municipality", "Lakshminya Rural Municipality", "Mukhiyapatti Musharniya Rural Municipality", "Nagarain Municipality", "Sabaila Municipality"],
            "Siraha": ["Lahan Municipality", "Siraha Municipality", "Dhangadhimai Municipality", "Golbazar Municipality", "Mirchaiya Municipality", "Kalyanpur Municipality", "Karjanha Municipality", "Sukhipur Municipality", "Bhagwanpur Rural Municipality", "Aurahi Rural Municipality", "Bishnupur Rural Municipality", "Bariyarpatti Rural Municipality", "Lakshmipur Patari Rural Municipality", "Naraha Rural Municipality", "Sakhuwanankarkatti Rural Municipality", "Arnama Rural Municipality"],
            "Mahottari": ["Jaleshwar Municipality", "Bardibas Municipality", "Gaushala Municipality", "Aurahi Municipality", "Balawa Municipality", "Loharpatti Municipality", "Manara Shiswa Municipality", "Matihani Municipality", "Ramgopalpur Municipality", "Ekdara Rural Municipality", "Mahottari Rural Municipality", "Pipara Rural Municipality", "Samsi Rural Municipality", "Sonama Rural Municipality"],
            "Saptari": ["Rajbiraj Municipality", "Dakneshwari Municipality", "Hanumannagar Kankalini Municipality", "Khadak Municipality", "Shambhunath Municipality", "Bodebarsain Municipality", "Surunga Municipality", "Kanchanrup Municipality", "Rupani Municipality", "Agnisair Krishna Savaran Rural Municipality", "Balan-Bihul Rural Municipality", "Chhinnamasta Rural Municipality", "Mahadeva Rural Municipality", "Rajanpur Rural Municipality", "Tirahut Rural Municipality"],

            // Bagmati Province
            "Sindhuli": ["Kamalamai Municipality", "Dudhauli Municipality", "Sunkoshi Rural Municipality", "Hariharpurgadhi Rural Municipality", "Tinpatan Rural Municipality", "Marin Rural Municipality", "Golanjor Rural Municipality", "Phikkal Rural Municipality"],
            "Ramechhap": ["Manthali Municipality", "Ramechhap Municipality", "Umakunda Rural Municipality", "Khandadevi Rural Municipality", "Gokulganga Rural Municipality", "Doramba Rural Municipality", "Sunapati Rural Municipality"],
            "Dolakha": ["Bhimeshwar Municipality", "Jiri Municipality", "Kalinchok Rural Municipality", "Gaurishankar Rural Municipality", "Bigu Rural Municipality", "Baiteshwor Rural Municipality", "Shailung Rural Municipality", "Tamakoshi Rural Municipality"],
            "Bhaktapur": ["Bhaktapur Municipality", "Madhyapur Thimi Municipality", "Suryabinayak Municipality", "Changunarayan Municipality"],
            "Dhading": ["Nilkantha Municipality", "Dhunibesi Municipality", "Khaniyabas Rural Municipality", "Ganga Jamuna Rural Municipality", "Galchi Rural Municipality", "Jwalamukhi Rural Municipality", "Siddhalek Rural Municipality", "Thakre Rural Municipality", "Tripurasundari Rural Municipality", "Benighat Rorang Rural Municipality", "Rubi Valley Rural Municipality"],
            "Kathmandu": ["Kathmandu Metropolitan City", "Kageshwari Manohara Municipality", "Budhanilkantha Municipality", "Tokha Municipality", "Gokarneshwar Municipality", "Chandragiri Municipality", "Tarakeshwar Municipality", "Dakshinkali Municipality", "Nagarkot Municipality", "Kirtipur Municipality", "Shankharapur Municipality"],
            "Kavrepalanchok": ["Panauti Municipality", "Banepa Municipality", "Dhulikhel Municipality", "Mandandeupur Municipality", "Namobuddha Municipality", "Panchkhal Municipality", "Bethanchowk Rural Municipality", "Bhumlu Rural Municipality", "Chauri Deurali Rural Municipality", "Temal Rural Municipality", "Mahabharat Rural Municipality", "Roshi Rural Municipality"],
            "Lalitpur": ["Lalitpur Metropolitan City", "Mahalaxmi Municipality", "Godawari Municipality", "Konjyosom Rural Municipality", "Bagmati Rural Municipality", "Mahankal Rural Municipality"],
            "Nuwakot": ["Bidur Municipality", "Belkotgadhi Municipality", "Kakani Rural Municipality", "Kispang Rural Municipality", "Tadi Rural Municipality", "Dupcheshwar Rural Municipality", "Panchakanya Rural Municipality", "Likhu Rural Municipality", "Tarkeshwar Rural Municipality", "Suryagadhi Rural Municipality", "Myagang Rural Municipality"],
            "Rasuwa": ["Amachodingmo Rural Municipality", "Gosaikunda Rural Municipality", "Naukunda Rural Municipality", "Uttargaya Rural Municipality", "Kalika Rural Municipality"],
            "Sindhupalchok": ["Chautara Sangachokgadhi Municipality", "Barhabise Municipality", "Melamchi Municipality", "Indrawati Rural Municipality", "Jugal Rural Municipality", "Panchpokhari Thangpal Rural Municipality", "Bhotekoshi Rural Municipality", "Lisangkhu Pakhar Rural Municipality", "Sunkoshi Rural Municipality", "Helambu Rural Municipality", "Tripurasundari Rural Municipality"],
            "Chitwan": ["Bharatpur Metropolitan City", "Ratnanagar Municipality", "Rapti Municipality", "Khairhani Municipality", "Kalika Municipality", "Madi Municipality", "Ishworpur Municipality"],
            "Makwanpur": ["Hetauda Sub-Metropolitan City", "Thaha Municipality", "Bhimphedi Rural Municipality", "Makwanpurgadhi Rural Municipality", "Manahari Rural Municipality", "Raksirang Rural Municipality", "Bakaiya Rural Municipality", "Bagmati Rural Municipality", "Kailash Rural Municipality", "Indrasarowar Rural Municipality"],

            // Gandaki Province
            "Baglung": ["Baglung Municipality", "Galkot Municipality", "Jaimini Municipality", "Dhorpatan Municipality", "Bareng Rural Municipality", "Khathekhola Rural Municipality", "Taman Khola Rural Municipality", "Tara Khola Rural Municipality", "Nisikhola Rural Municipality", "Badigad Rural Municipality"],
            "Gorkha": ["Gorkha Municipality", "Palungtar Municipality", "Sulikot Rural Municipality", "Siranchowk Rural Municipality", "Ajirkot Rural Municipality", "Tsum Nubri Rural Municipality", "Dharche Rural Municipality", "Bhimsen Thapa Rural Municipality", "Gandaki Rural Municipality", "Chum Nubri Rural Municipality"],
            "Kaski": ["Pokhara Metropolitan City", "Annapurna Rural Municipality", "Machhapuchchhre Rural Municipality", "Madi Rural Municipality", "Rupa Rural Municipality"],
            "Lamjung": ["Besisahar Municipality", "Madhya Nepal Municipality", "Rainas Municipality", "Sundarbazar Municipality", "Dordi Rural Municipality", "Dudhpokhari Rural Municipality", "Kwolasothar Rural Municipality", "Marsyangdi Rural Municipality"],
            "Manang": ["Chame Rural Municipality", "Nashong Rural Municipality", "Narpa Bhumi Rural Municipality", "Manang Ngisyang Rural Municipality"],
            "Mustang": ["Gharpajhong Rural Municipality", "Thasang Rural Municipality", "Lomanthang Rural Municipality", "Dalome Rural Municipality", "Lo-Ghekar Damodarkunda Rural Municipality"],
            "Myagdi": ["Beni Municipality", "Annapurna Rural Municipality", "Dhawalagiri Rural Municipality", "Mangala Rural Municipality", "Malika Rural Municipality", "Raghuganga Rural Municipality"],
            "Nawalpur": ["Kawasoti Municipality", "Gaindakot Municipality", "Madhyabindu Municipality", "Devchuli Municipality", "Baudikali Rural Municipality", "Bulingtar Rural Municipality", "Binayi Triveni Rural Municipality", "Hupsekot Rural Municipality"],
            "Parbat": ["Kushma Municipality", "Phalewas Municipality", "Jaljala Rural Municipality", "Paiyun Rural Municipality", "Bihadi Rural Municipality", "Mahashila Rural Municipality"],
            "Syangja": ["Putalibazar Municipality", "Bhimad Municipality", "Waling Municipality", "Galyang Municipality", "Chapakot Municipality", "Bhirkot Municipality", "Kaligandaki Rural Municipality", "Arjun Chaupari Rural Municipality", "Aandhikhola Rural Municipality", "Phedikhola Rural Municipality", "Harinas Rural Municipality"],
            "Tanahun": ["Damauli Municipality", "Bhanu Municipality", "Shuklagandaki Municipality", "Bhimad Municipality", "Byas Municipality", "Rishing Rural Municipality", "Ghiring Rural Municipality", "Devghat Rural Municipality", "Bandipur Rural Municipality", "Aanbukhaireni Rural Municipality"],

            // Lumbini Province
            "Kapilvastu": ["Kapilbastu Municipality", "Banganga Municipality", "Buddhabhumi Municipality", "Shivaraj Municipality", "Krishnanagar Municipality", "Maharajgunj Municipality", "Mayadevi Rural Municipality", "Yashodhara Rural Municipality", "Suddhodhan Rural Municipality", "Bijayanagar Rural Municipality"],
            "Parasi": ["Ramgram Municipality", "Sunwal Municipality", "Susta Rural Municipality", "Palhi Nandan Rural Municipality", "Pratappur Rural Municipality", "Sarawal Rural Municipality"],
            "Rupandehi": ["Butwal Sub-Metropolitan City", "Devdaha Municipality", "Lumbini Sanskritik Municipality", "Sainamaina Municipality", "Siddharthanagar Municipality", "Tilottama Municipality", "Gaidahawa Rural Municipality", "Kanchan Rural Municipality", "Kotahimai Rural Municipality", "Marchawari Rural Municipality", "Mayadevi Rural Municipality", "Omsatiya Rural Municipality", "Rohini Rural Municipality", "Sammarimai Rural Municipality", "Suddhodhan Rural Municipality", "Siyari Rural Municipality"],
            "Arghakhanchi": ["Sandhikharka Municipality", "Bhumikasthan Municipality", "Shitganga Municipality", "Chhatradev Rural Municipality", "Panini Rural Municipality", "Malarani Rural Municipality"],
            "Gulmi": ["Resunga Municipality", "Musikot Municipality", "Kaligandaki Rural Municipality", "Gulmi Darbar Rural Municipality", "Madane Rural Municipality", "Chandrakot Rural Municipality", "Malika Rural Municipality", "Chhatrakot Rural Municipality", "Isma Rural Municipality", "Ruru Rural Municipality", "Satyawati Rural Municipality", "Dhurkot Rural Municipality"],
            "Palpa": ["Tansen Municipality", "Rampur Municipality", "Rainadevi Chhahara Rural Municipality", "Rambha Rural Municipality", "Purbakhola Rural Municipality", "Nisdi Rural Municipality", "Mathagadhi Rural Municipality", "Bagnaskali Rural Municipality", "Tinahu Rural Municipality", "Ribdikot Rural Municipality"],
            "Dang": ["Ghorahi Sub-Metropolitan City", "Tulsipur Sub-Metropolitan City", "Lamahi Municipality", "Bangalachuli Rural Municipality", "Dangisharan Rural Municipality", "Rajpur Rural Municipality", "Rapti Rural Municipality", "Gadhawa Rural Municipality", "Babai Rural Municipality", "Shantinagar Rural Municipality"],
            "Pyuthan": ["Pyuthan Municipality", "Sworgadwary Municipality", "Mandavi Rural Municipality", "Sarumarani Rural Municipality", "Mallarani Rural Municipality", "Airawati Rural Municipality", "Naubahini Rural Municipality", "Jhimruk Rural Municipality", "Gaumukhi Rural Municipality"],
            "Rolpa": ["Rolpa Municipality", "Runtigadhi Rural Municipality", "Lungri Rural Municipality", "Sunil Smriti Rural Municipality", "Sunchhahari Rural Municipality", "Thawang Rural Municipality", "Triveni Rural Municipality", "Madi Rural Municipality", "Ganga Dev Rural Municipality", "Pariwartan Rural Municipality"],
            "Eastern Rukum": ["Rukum Sani Rural Municipality", "Putha Uttarganga Rural Municipality", "Bhume Rural Municipality", "Sisne Rural Municipality"],
            "Banke": ["Nepalgunj Sub-Metropolitan City", "Kohalpur Municipality", "Narainapur Rural Municipality", "Duduwa Rural Municipality", "Janaki Rural Municipality", "Khajura Rural Municipality", "Rapti Sonari Rural Municipality", "Baijanath Rural Municipality"],
            "Bardiya": ["Gulariya Municipality", "Rajapur Municipality", "Madhuwan Municipality", "Basgadhi Municipality", "Barbardiya Municipality", "Badhaiyatal Rural Municipality", "Geruwa Rural Municipality", "Thakurbaba Municipality"],

            // Karnali Province
            "Western Rukum": ["Musikot Municipality", "Chaurjahari Municipality", "Aathbiskot Municipality", "Banfikot Rural Municipality", "Sani Bheri Rural Municipality", "Triveni Rural Municipality"],
            "Salyan": ["Shaarda Municipality", "Bagchaur Municipality", "Bangad Kupinde Municipality", "Kalimati Rural Municipality", "Darma Rural Municipality", "Kapurkot Rural Municipality", "Triveni Rural Municipality", "Chhatreshwori Rural Municipality", "Siddha Kumakh Rural Municipality"],
            "Dolpa": ["Thuli Bheri Municipality", "Tripurasundari Municipality", "Dolpo Buddha Rural Municipality", "Shey Phoksundo Rural Municipality", "Jagadulla Rural Municipality", "Mudkechula Rural Municipality", "Kaike Rural Municipality", "Chharka Tangsong Rural Municipality"],
            "Humla": ["Simkot Rural Municipality", "Sarkegad Rural Municipality", "Adanchuli Rural Municipality", "Kharpunath Rural Municipality", "Tanjakot Rural Municipality", "Chankheli Rural Municipality"],
            "Jumla": ["Chandannath Municipality", "Kankasundari Rural Municipality", "Sinja Rural Municipality", "Hima Rural Municipality", "Tatopani Rural Municipality", "Patarasi Rural Municipality", "Tila Rural Municipality", "Guthichaur Rural Municipality"],
            "Kalikot": ["Khandachakra Municipality", "Raskot Municipality", "Tilagufa Municipality", "Pachal Jharana Rural Municipality", "Sanni Triveni Rural Municipality", "Narharinath Rural Municipality", "Mahawai Rural Municipality", "Palata Rural Municipality"],
            "Mugu": ["Chhayanath Rara Municipality", "Mugum Karmarong Rural Municipality", "Soru Rural Municipality", "Khatyad Rural Municipality"],
            "Surkhet": ["Birendranagar Municipality", "Bheriganga Municipality", "Gurbhakot Municipality", "Panchapuri Municipality", "Lekbeshi Municipality", "Chaukune Rural Municipality", "Barahatal Rural Municipality", "Chingad Rural Municipality"],
            "Dailekh": ["Narayan Municipality", "Dullu Municipality", "Aathabis Municipality", "Chamunda Bindrasaini Municipality", "Thantikandh Rural Municipality", "Bhairabi Rural Municipality", "Dungeshwar Rural Municipality", "Naumule Rural Municipality", "Mahabu Rural Municipality", "Gurans Rural Municipality"],
            "Jajarkot": ["Bheri Municipality", "Chhedagad Municipality", "Nalagad Municipality", "Kuse Rural Municipality", "Shivalaya Rural Municipality", "Barekot Rural Municipality", "Junichande Rural Municipality"],

            // Sudurpashchim Province
            "Kailali": ["Dhangadhi Sub-Metropolitan City", "Tikapur Municipality", "Ghodaghodi Municipality", "Lamki Chuha Municipality", "Bhajani Municipality", "Godawari Municipality", "Gauriganga Municipality", "Janaki Rural Municipality", "Bardagoriya Rural Municipality", "Mohanyal Rural Municipality", "Kailari Rural Municipality", "Joshipur Rural Municipality", "Chure Rural Municipality"],
            "Achham": ["Mangalsen Municipality", "Sanphebagar Municipality", "Panchadewal Binayak Municipality", "Kamal Bazar Municipality", "Turmakhand Rural Municipality", "Ramaroshan Rural Municipality", "Chaurpati Rural Municipality", "Dhakari Rural Municipality", "Mellekh Rural Municipality", "Bannigadhi Jayagadh Rural Municipality"],
            "Doti": ["Dipayal Silgadhi Municipality", "Shikhar Municipality", "Purbichauki Municipality", "Badikedar Rural Municipality", "Jorayal Rural Municipality", "Sayal Rural Municipality", "Aadarsha Rural Municipality", "K I Singh Rural Municipality", "Bogatan Rural Municipality"],
            "Bajhang": ["Jayaprithvi Municipality", "Bungal Municipality", "Talkot Rural Municipality", "Masta Rural Municipality", "Khaptadchhanna Rural Municipality", "Thalara Rural Municipality", "Bitthadchir Rural Municipality", "Durgathali Rural Municipality", "Kedarsyu Rural Municipality", "Chhabis Pathibhera Rural Municipality", "Saipal Rural Municipality"],
            "Bajura": ["Badimalika Municipality", "Tribeni Municipality", "Budhiganga Municipality", "Budhinanda Municipality", "Gaumul Rural Municipality", "Jagannath Rural Municipality", "Swami Kartik Rural Municipality", "Himali Rural Municipality"],
            "Kanchanpur": ["Bhimdatta Municipality", "Punarbas Municipality", "Bedkot Municipality", "Mahakali Municipality", "Shuklaphanta Municipality", "Belauri Municipality", "Krishnapur Municipality", "Laljhadi Rural Municipality", "Beldandi Rural Municipality"],
            "Dadeldhura": ["Amargadhi Municipality", "Parshuram Municipality", "Aalital Rural Municipality", "Bhageshwar Rural Municipality", "Navadurga Rural Municipality", "Ajaymeru Rural Municipality", "Ganyapadhura Rural Municipality"],
            "Baitadi": ["Dasharathchand Municipality", "Patan Municipality", "Melauli Municipality", "Purchaudi Municipality", "Sunarya Rural Municipality", "Sigas Rural Municipality", "Shivanath Rural Municipality", "Pancheshwar Rural Municipality", "Dogdakedar Rural Municipality", "Dilasaini Rural Municipality"],
            "Darchula": ["Mahakali Municipality", "Shailyasikhar Municipality", "Malikaarjun Rural Municipality", "Apihimal Rural Municipality", "Duhun Rural Municipality", "Naugad Rural Municipality", "Marma Rural Municipality", "Lekam Rural Municipality", "Byas Rural Municipality"]
        };
    }

    getAllWards() {
        const wards = {};
        
        // Generate wards 1-32 for all municipalities
        for (const district in this.getAllMunicipalities()) {
            const municipalities = this.getAllMunicipalities()[district];
            municipalities.forEach(municipality => {
                const wardCount = this.getWardCountForMunicipality(municipality);
                wards[municipality] = [];
                for (let i = 1; i <= wardCount; i++) {
                    wards[municipality].push(`Ward ${i}`);
                }
            });
        }
        
        return wards;
    }

    getWardCountForMunicipality(municipality) {
        // Metropolitan cities have more wards
        const metroCities = [
            "Kathmandu Metropolitan City", "Lalitpur Metropolitan City", 
            "Pokhara Metropolitan City", "Biratnagar Metropolitan City",
            "Birgunj Metropolitan City", "Bharatpur Metropolitan City"
        ];
        
        const subMetroCities = [
            "Butwal Sub-Metropolitan City", "Dharan Sub-Metropolitan City",
            "Itahari Sub-Metropolitan City", "Hetauda Sub-Metropolitan City",
            "Janakpur Sub-Metropolitan City", "Nepalgunj Sub-Metropolitan City",
            "Ghorahi Sub-Metropolitan City", "Tulsipur Sub-Metropolitan City"
        ];
        
        if (metroCities.includes(municipality)) return 32;
        if (subMetroCities.includes(municipality)) return 20;
        if (municipality.includes("Municipality")) return 14;
        if (municipality.includes("Rural Municipality")) return 9;
        
        return 9; // Default
    }

    getAllToles() {
        const toles = {};
        const commonToles = [
            "Bazar Tole", "Gairi Tole", "Pipalbot", "Tallo Tole", "Mathillo Tole",
            "Bangi", "Bajhari", "Dada", "Khalte", "Khola Tole", "Basantapur",
            "Chisapani", "Dandagaun", "Gairaha", "Jhirubas", "Thamel", "Paknajol",
            "Chhetrapati", "Jyatha", "Asan", "Keltole", "Bhotebahal", "Indrachowk",
            "New Road", "Hanuman Dhoka", "Makhan", "Putalisadak", "Baneshwor",
            "Koteshwor", "Kalanki", "Balkhu", "Satdobato", "Ekantakuna", "Lagankhel",
            "Pulchowk", "Kumaripati", "Jawalakhel", "Kupondole", "Thapathali",
            "Maitighar", "Bhadrakali", "Gaushala", "Tinkune", "Sinamangal", "Gongabu",
            "Sorakhutte", "Boudha", "Swayambhu", "Balaju", "Samakhusi", "Tokha",
            "Sitapaila", "Dallu", "Bafal", "Tahachal", "Satungal", "Chabahil"
        ];

        // Assign common toles to all wards
        for (const municipality in this.getAllWards()) {
            this.getAllWards()[municipality].forEach(ward => {
                toles[ward] = commonToles.slice(0, 8 + Math.floor(Math.random() * 8));
            });
        }

        return toles;
    }

    init() {
        this.render();
        this.bindEvents();
    }

    render() {
        this.container.innerHTML = `
          

                    <div class="progress-section">
                        <div class="progress-info">
                            <span id="progressText">Select Province</span>
                            <span class="step-counter">Step <span id="currentStep">1</span> of 5</span>
                        </div>
                        <div class="progress-bar">
                            <div class="progress-fill" id="progressBar"></div>
                        </div>
                    </div>

                    <div class="selection-section">
                        <div class="selector-main">
                            <button class="selector-btn" id="selectorButton">
                                <span class="btn-icon">
                                    <i class="fas fa-chevron-down"></i>
                                </span>
                                <span class="btn-text" id="buttonText">Choose your province</span>
                                <span class="btn-state" id="buttonState"></span>
                            </button>
                            
                            <div class="dropdown-panel" id="dropdownMenu"></div>
                        </div>

                        <div class="quick-actions">
                            <button class="action-btn location-btn" id="locationButton" title="Detect my location">
                                <i class="fas fa-location-crosshairs"></i>
                            </button>
                            <button class="action-btn clear-btn" id="clearSelection" title="Start over">
                                <i class="fas fa-rotate-left"></i>
                            </button>
                        </div>
                    </div>

                    <div class="selected-steps" id="addressSteps"></div>

                    <div class="additional-section" id="additionalAddress">
                        <div class="section-header">
                            <i class="fas fa-house-user"></i>
                            <h4>Specific Location Details</h4>
                        </div>
                        <div class="input-group">
                            <input type="text" id="additionalAddressInput" 
                                   placeholder="House number, building name, street, landmark...">
                            <div class="input-hint">
                                <i class="fas fa-lightbulb"></i>
                                Add precise details for better service
                            </div>
                        </div>
                    </div>

                    <div class="location-section" id="exactLocation">
                        <div class="section-header">
                            <i class="fas fa-satellite-dish"></i>
                            <h4>Current Location Detection</h4>
                            <div class="accuracy-badge" id="accuracyInfo">
                                <i class="fas fa-bullseye"></i>
                                <span>Ready</span>
                            </div>
                        </div>
                        <div class="location-display">
                            <i class="fas fa-location-dot"></i>
                            <span id="exactLocationText">Your location will appear here</span>
                        </div>
                    </div>

                    <div class="preview-section" id="completeAddressPreview">
                        <div class="section-header">
                            <i class="fas fa-file-lines"></i>
                            <h4>Your Complete Address</h4>
                        </div>
                        <div class="address-preview">
                            <div class="preview-content" id="completeAddressText">
                                <div class="preview-placeholder">
                                    <i class="fas fa-flag"></i>
                                    Your selected address will appear here
                                </div>
                            </div>
                            <div class="preview-actions">
                                <button class="copy-btn" id="copyAddress">
                                    <i class="fas fa-copy"></i>
                                    Copy
                                </button>
                            </div>
                        </div>
                    </div>

                    <div class="status-message" id="locationStatus"></div>
                </div>
            </div>
        `;

        this.initializeDropdown();
    }

    initializeDropdown() {
        this.populateDropdown(this.nepalData.provinces.map(p => p.name));
        this.updateProgressBar();
        this.updateCompleteAddress();
        this.updateAddressSteps();
        
        // Add event listener for additional address input
        document.getElementById('additionalAddressInput').addEventListener('input', (e) => {
            this.additionalAddressText = e.target.value.trim();
            this.updateCompleteAddress();
        });
        
        // Add event listeners for quick actions
        document.getElementById('locationButton').addEventListener('click', () => this.getCurrentLocation());
        document.getElementById('clearSelection').addEventListener('click', () => this.clearCurrentSelection());
        document.getElementById('copyAddress').addEventListener('click', () => this.copyAddressToClipboard());
        
        // Add event listener for selector button
        document.getElementById('selectorButton').addEventListener('click', () => this.toggleDropdown());
        
        // Close dropdown when clicking outside
        document.addEventListener('click', (e) => {
            const selectorButton = document.getElementById('selectorButton');
            const dropdownMenu = document.getElementById('dropdownMenu');
            if (selectorButton && dropdownMenu && 
                !selectorButton.contains(e.target) && !dropdownMenu.contains(e.target)) {
                this.closeDropdown();
            }
        });
    }

    populateDropdown(items) {
        const dropdownMenu = document.getElementById('dropdownMenu');
        if (!dropdownMenu) return;
        
        dropdownMenu.innerHTML = '';
        
        if (items.length > 6) {
            const searchBox = document.createElement('div');
            searchBox.className = 'dropdown-search';
            searchBox.innerHTML = `
                <div class="search-container">
                    <i class="fas fa-search"></i>
                    <input type="text" id="searchInput" placeholder="Search ${this.getCurrentStepName().toLowerCase()}..." autocomplete="off">
                </div>
            `;
            dropdownMenu.appendChild(searchBox);
            
            const searchInput = document.getElementById('searchInput');
            searchInput.addEventListener('input', (e) => {
                const searchTerm = e.target.value.toLowerCase();
                const filteredItems = items.filter(item => 
                    item.toLowerCase().includes(searchTerm)
                );
                this.renderDropdownItems(filteredItems);
            });
            
            this.renderDropdownItems(items);
        } else {
            this.renderDropdownItems(items);
        }

        if (items.length === 0 || this.currentStep === 'tole') {
            this.addCustomInputOption();
        }
    }

    renderDropdownItems(items) {
        const dropdownMenu = document.getElementById('dropdownMenu');
        if (!dropdownMenu) return;
        
        const searchBox = dropdownMenu.querySelector('.dropdown-search');
        dropdownMenu.innerHTML = '';
        if (searchBox) {
            dropdownMenu.appendChild(searchBox);
        }
        
        if (items.length === 0) {
            const noResults = document.createElement('div');
            noResults.className = 'dropdown-empty';
            noResults.innerHTML = `
                <i class="fas fa-search"></i>
                <div class="empty-text">
                    <div class="empty-title">No results found</div>
                    <div class="empty-subtitle">Try searching with different terms</div>
                </div>
            `;
            dropdownMenu.appendChild(noResults);
            return;
        }
        
        const itemsContainer = document.createElement('div');
        itemsContainer.className = 'dropdown-items';
        
        items.forEach(item => {
            const itemElement = document.createElement('div');
            itemElement.className = 'dropdown-item';
            
            const isSelected = this.checkIfSelected(item);
            
            itemElement.innerHTML = `
                <div class="item-content">
                    <span class="item-text">${item}</span>
                    ${isSelected ? '<i class="fas fa-check item-check"></i>' : ''}
                </div>
            `;
            
            itemElement.addEventListener('click', () => this.handleSelection(item));
            itemsContainer.appendChild(itemElement);
        });
        
        dropdownMenu.appendChild(itemsContainer);
    }

    checkIfSelected(item) {
        switch(this.currentStep) {
            case 'province': return this.selectedProvince === item;
            case 'district': return this.selectedDistrict === item;
            case 'municipality': return this.selectedMunicipality === item;
            case 'ward': return this.selectedWard === item;
            case 'tole': return this.selectedTole === item;
            default: return false;
        }
    }

    addCustomInputOption() {
        const dropdownMenu = document.getElementById('dropdownMenu');
        if (!dropdownMenu) return;
        
        const customDiv = document.createElement('div');
        customDiv.className = 'custom-location-section';
        customDiv.innerHTML = `
            <div class="custom-header">
                <i class="fas fa-location-plus"></i>
                <div class="custom-text">
                    <div class="custom-title">Can't find your area?</div>
                    <div class="custom-subtitle">Add a custom location name</div>
                </div>
            </div>
            <div class="custom-input-group">
                <input type="text" id="customLocationInput" 
                       placeholder="Enter ${this.getCurrentStepName().toLowerCase()} name" autocomplete="off">
                <button id="addCustomLocation" class="custom-add-btn">
                    <i class="fas fa-plus"></i>
                    Add
                </button>
            </div>
        `;
        dropdownMenu.appendChild(customDiv);
        
        document.getElementById('addCustomLocation').addEventListener('click', () => this.addCustomLocation());
        
        // Add Enter key support
        document.getElementById('customLocationInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.addCustomLocation();
            }
        });
    }

    getCurrentStepName() {
        switch(this.currentStep) {
            case 'province': return 'Province';
            case 'district': return 'District';
            case 'municipality': return 'Municipality';
            case 'ward': return 'Ward';
            case 'tole': return 'Tole/Area';
            default: return 'Location';
        }
    }

    addCustomLocation() {
        const customInput = document.getElementById('customLocationInput');
        if (!customInput) return;
        
        const locationName = customInput.value.trim();
        
        if (locationName) {
            this.customLocation = locationName;
            this.handleSelection(locationName);
            customInput.value = '';
        } else {
            this.showToast(`Please enter a ${this.getCurrentStepName().toLowerCase()} name`, 'warning');
        }
    }

    handleSelection(selection) {
        this.customLocation = null;

        if (this.currentStep === 'province') {
            this.selectedProvince = selection;
            document.getElementById('buttonText').textContent = `Select District in ${selection}`;
            document.getElementById('buttonState').innerHTML = '<i class="fas fa-check"></i>';
            this.currentStep = 'district';
            
            const provinceId = this.nepalData.provinces.find(p => p.name === selection).id;
            const districts = this.nepalData.districts[provinceId] || [];
            this.populateDropdown(districts);
            
        } else if (this.currentStep === 'district') {
            this.selectedDistrict = selection;
            document.getElementById('buttonText').textContent = `Select Municipality in ${selection}`;
            document.getElementById('buttonState').innerHTML = '<i class="fas fa-check"></i>';
            this.currentStep = 'municipality';
            
            const municipalities = this.nepalData.municipalities[selection] || [];
            this.populateDropdown(municipalities);
            
        } else if (this.currentStep === 'municipality') {
            this.selectedMunicipality = selection;
            document.getElementById('buttonText').textContent = `Select Ward in ${selection}`;
            document.getElementById('buttonState').innerHTML = '<i class="fas fa-check"></i>';
            this.currentStep = 'ward';
            
            const wards = this.nepalData.wards[selection] || [];
            this.populateDropdown(wards);
            
        } else if (this.currentStep === 'ward') {
            this.selectedWard = selection;
            document.getElementById('buttonText').textContent = `Select Tole in ${selection}`;
            document.getElementById('buttonState').innerHTML = '<i class="fas fa-check"></i>';
            this.currentStep = 'tole';
            
            const toles = this.nepalData.toles[selection] || [];
            this.populateDropdown(toles);
            
        } else if (this.currentStep === 'tole') {
            this.selectedTole = selection;
            document.getElementById('buttonText').innerHTML = `
                <span class="btn-text">Address Selection Complete</span>
            `;
            document.getElementById('buttonState').innerHTML = '<i class="fas fa-check-circle"></i>';
            document.getElementById('selectorButton').classList.add('completed');
            this.currentStep = 'complete';
            
            document.getElementById('additionalAddress').classList.add('active');
            document.getElementById('additionalAddressInput').focus();
            
            this.showToast('Perfect! Your address is ready. Add any specific details below.', 'success');
        }
        
        this.updateProgressBar();
        this.updateCompleteAddress();
        this.updateAddressSteps();
        this.closeDropdown();
        
        // Call callback function if provided
        if (this.onAddressChange) {
            this.onAddressChange(this.getFullAddress());
        }
    }

    updateAddressSteps() {
        const addressSteps = document.getElementById('addressSteps');
        if (!addressSteps) return;
        
        addressSteps.innerHTML = '';
        
        const steps = [
            { key: 'province', label: 'Province', value: this.selectedProvince, icon: 'fas fa-mountain' },
            { key: 'district', label: 'District', value: this.selectedDistrict, icon: 'fas fa-map' },
            { key: 'municipality', label: 'Municipality', value: this.selectedMunicipality, icon: 'fas fa-city' },
            { key: 'ward', label: 'Ward', value: this.selectedWard, icon: 'fas fa-flag' },
            { key: 'tole', label: 'Tole', value: this.selectedTole, icon: 'fas fa-road' }
        ];
        
        steps.forEach(step => {
            if (step.value) {
                const stepElement = document.createElement('div');
                stepElement.className = `selected-step ${this.currentStep === step.key ? 'active' : ''}`;
                stepElement.innerHTML = `
                    <div class="step-indicator">
                        <i class="${step.icon}"></i>
                    </div>
                    <div class="step-details">
                        <div class="step-label">${step.label}</div>
                        <div class="step-value">${step.value}</div>
                    </div>
                    <button class="step-edit" onclick="event.stopPropagation(); this.closest('.nepal-address-selector').nepalAddressSelector.navigateToStep('${step.key}')">
                        <i class="fas fa-pen"></i>
                    </button>
                `;
                addressSteps.appendChild(stepElement);
            }
        });
    }

    navigateToStep(step) {
        this.currentStep = step;
        document.getElementById('selectorButton').classList.remove('completed');
        document.getElementById('buttonState').innerHTML = '';
        
        switch(step) {
            case 'province':
                this.selectedProvince = null;
                this.selectedDistrict = null;
                this.selectedMunicipality = null;
                this.selectedWard = null;
                this.selectedTole = null;
                break;
            case 'district':
                this.selectedDistrict = null;
                this.selectedMunicipality = null;
                this.selectedWard = null;
                this.selectedTole = null;
                break;
            case 'municipality':
                this.selectedMunicipality = null;
                this.selectedWard = null;
                this.selectedTole = null;
                break;
            case 'ward':
                this.selectedWard = null;
                this.selectedTole = null;
                break;
            case 'tole':
                this.selectedTole = null;
                break;
        }
        
        switch(step) {
            case 'province':
                document.getElementById('buttonText').textContent = 'Choose your province';
                this.populateDropdown(this.nepalData.provinces.map(p => p.name));
                break;
            case 'district':
                document.getElementById('buttonText').textContent = `Select District in ${this.selectedProvince}`;
                const provinceId = this.nepalData.provinces.find(p => p.name === this.selectedProvince).id;
                const districts = this.nepalData.districts[provinceId] || [];
                this.populateDropdown(districts);
                break;
            case 'municipality':
                document.getElementById('buttonText').textContent = `Select Municipality in ${this.selectedDistrict}`;
                const municipalities = this.nepalData.municipalities[this.selectedDistrict] || [];
                this.populateDropdown(municipalities);
                break;
            case 'ward':
                document.getElementById('buttonText').textContent = `Select Ward in ${this.selectedMunicipality}`;
                const wards = this.nepalData.wards[this.selectedMunicipality] || [];
                this.populateDropdown(wards);
                break;
            case 'tole':
                document.getElementById('buttonText').textContent = `Select Tole in ${this.selectedWard}`;
                const toles = this.nepalData.toles[this.selectedWard] || [];
                this.populateDropdown(toles);
                break;
        }
        
        this.updateProgressBar();
        this.updateCompleteAddress();
        this.updateAddressSteps();
        
        if (step !== 'complete') {
            document.getElementById('additionalAddress').classList.remove('active');
        }
        
        // Call callback function if provided
        if (this.onAddressChange) {
            this.onAddressChange(this.getFullAddress());
        }
    }

    updateCompleteAddress() {
        const completeAddressText = document.getElementById('completeAddressText');
        if (!completeAddressText) return;
        
        let addressParts = [];
        
        if (this.selectedProvince) addressParts.push(this.selectedProvince);
        if (this.selectedDistrict) addressParts.push(this.selectedDistrict);
        if (this.selectedMunicipality) addressParts.push(this.selectedMunicipality);
        if (this.selectedWard) addressParts.push(this.selectedWard);
        if (this.selectedTole) addressParts.push(this.selectedTole);
        
        if (this.customLocation) {
            addressParts.push(`[${this.customLocation}]`);
        }
        
        let addressText = '';
        if (addressParts.length > 0) {
            addressText = addressParts.join(', ');
        }
        
        if (this.additionalAddressText) {
            if (addressText) addressText += '\n';
            addressText += this.additionalAddressText;
        }
        
        if (addressParts.length === 0 && !this.additionalAddressText) {
            completeAddressText.innerHTML = `
                <div class="preview-placeholder">
                    <i class="fas fa-flag"></i>
                    Your selected address will appear here
                </div>
            `;
        } else {
            completeAddressText.innerHTML = `
                <div class="address-lines">
                    ${addressText.split('\n').map(line => `<div class="address-line">${line}</div>`).join('')}
                </div>
            `;
            completeAddressText.classList.add('has-address');
        }
    }

    toggleDropdown() {
        const selectorButton = document.getElementById('selectorButton');
        const dropdownMenu = document.getElementById('dropdownMenu');
        if (!selectorButton || !dropdownMenu) return;
        
        selectorButton.classList.toggle('active');
        dropdownMenu.classList.toggle('active');
        
        if (dropdownMenu.classList.contains('active')) {
            const searchInput = dropdownMenu.querySelector('input');
            if (searchInput) searchInput.focus();
        }
    }

    closeDropdown() {
        const selectorButton = document.getElementById('selectorButton');
        const dropdownMenu = document.getElementById('dropdownMenu');
        if (selectorButton && dropdownMenu) {
            selectorButton.classList.remove('active');
            dropdownMenu.classList.remove('active');
        }
    }
    
    updateProgressBar() {
        const progressBar = document.getElementById('progressBar');
        const progressText = document.getElementById('progressText');
        const currentStep = document.getElementById('currentStep');
        if (!progressBar || !progressText) return;
        
        let progress = 0;
        let stepText = '';
        let stepNumber = '1';
        
        if (this.currentStep === 'province') {
            progress = 0;
            stepText = 'Select Province';
            stepNumber = '1';
        } else if (this.currentStep === 'district') {
            progress = 25;
            stepText = 'Select District';
            stepNumber = '2';
        } else if (this.currentStep === 'municipality') {
            progress = 50;
            stepText = 'Select Municipality';
            stepNumber = '3';
        } else if (this.currentStep === 'ward') {
            progress = 75;
            stepText = 'Select Ward';
            stepNumber = '4';
        } else if (this.currentStep === 'tole') {
            progress = 90;
            stepText = 'Select Tole';
            stepNumber = '5';
        } else if (this.currentStep === 'complete') {
            progress = 100;
            stepText = 'Address Complete';
            stepNumber = '✓';
        }
        
        progressBar.style.width = `${progress}%`;
        progressText.textContent = stepText;
        currentStep.textContent = stepNumber;
    }

    clearCurrentSelection() {
        if (this.currentStep === 'province') return;
        
        this.navigateToStep('province');
        this.showToast('Selection cleared. You can start over.', 'info');
    }

    getCurrentLocation() {
        const locationButton = document.getElementById('locationButton');
        const locationStatus = document.getElementById('locationStatus');
        
        if (!locationButton || !locationStatus) return;
        
        locationButton.classList.add('loading');
        locationButton.disabled = true;
        locationStatus.className = 'status-message detecting';
        locationStatus.innerHTML = `
            <i class="fas fa-satellite"></i>
            <span>Detecting your location with high precision...</span>
        `;
        
        if (!navigator.geolocation) {
            this.showLocationError('Geolocation is not supported by your browser');
            return;
        }
        
        const options = {
            enableHighAccuracy: true,
            timeout: 15000,
            maximumAge: 0
        };
        
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const latitude = position.coords.latitude;
                const longitude = position.coords.longitude;
                const accuracy = position.coords.accuracy;
                
                this.updateAccuracyInfo(accuracy);
                
                const exactLocation = document.getElementById('exactLocation');
                if (exactLocation) {
                    exactLocation.classList.add('active');
                }
                
                document.getElementById('exactLocationText').textContent = 
                    `Latitude: ${latitude.toFixed(6)}, Longitude: ${longitude.toFixed(6)}`;
                
                this.reverseGeocode(latitude, longitude, accuracy);
            },
            (error) => {
                let errorMessage = 'Unable to retrieve your location';
                
                switch(error.code) {
                    case error.PERMISSION_DENIED:
                        errorMessage = 'Location access denied. Please allow location access and try again.';
                        break;
                    case error.POSITION_UNAVAILABLE:
                        errorMessage = 'Location information is unavailable.';
                        break;
                    case error.TIMEOUT:
                        errorMessage = 'Location request timed out. Please try again.';
                        break;
                }
                
                this.showLocationError(errorMessage);
            },
            options
        );
    }

    updateAccuracyInfo(accuracy) {
        const accuracyInfo = document.getElementById('accuracyInfo');
        if (!accuracyInfo) return;
        
        let accuracyClass = '';
        let accuracyText = '';
        
        if (accuracy < 20) {
            accuracyClass = 'high';
            accuracyText = `High Precision (${Math.round(accuracy)}m)`;
        } else if (accuracy < 100) {
            accuracyClass = 'medium';
            accuracyText = `Good Precision (${Math.round(accuracy)}m)`;
        } else {
            accuracyClass = 'low';
            accuracyText = `Approximate (${Math.round(accuracy)}m)`;
        }
        
        accuracyInfo.className = `accuracy-badge ${accuracyClass}`;
        accuracyInfo.innerHTML = `<i class="fas fa-bullseye"></i><span>${accuracyText}</span>`;
    }

    reverseGeocode(latitude, longitude, accuracy) {
        const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=18&addressdetails=1`;
        
        fetch(url)
            .then(response => response.json())
            .then(data => {
                const address = data.address;
                
                this.exactLocationDetails = {
                    latitude,
                    longitude,
                    accuracy,
                    address: data.display_name,
                    components: address
                };
                
                document.getElementById('exactLocationText').textContent = 
                    data.display_name || `Latitude: ${latitude.toFixed(6)}, Longitude: ${longitude.toFixed(6)}`;
                
                let province = address.state || address.region;
                let district = address.county || address.state_district;
                let municipality = address.city || address.town || address.village || address.municipality;
                
                this.updateLocationInUI(province, district, municipality);
                this.showLocationSuccess('Location detected successfully! Address updated.');
            })
            .catch(error => {
                console.error('Reverse geocoding error:', error);
                this.showLocationError('Could not get address details from coordinates');
            });
    }

    updateLocationInUI(province, district, municipality) {
        this.clearCurrentSelection();
        
        if (province) {
            const matchedProvince = this.nepalData.provinces.find(p => 
                p.name.toLowerCase().includes(province.toLowerCase()) || 
                province.toLowerCase().includes(p.name.toLowerCase())
            );
            
            if (matchedProvince) {
                this.selectedProvince = matchedProvince.name;
                this.currentStep = 'district';
                
                if (district) {
                    const provinceId = matchedProvince.id;
                    const districts = this.nepalData.districts[provinceId] || [];
                    const matchedDistrict = districts.find(d => 
                        d.toLowerCase().includes(district.toLowerCase()) || 
                        district.toLowerCase().includes(d.toLowerCase())
                    );
                    
                    if (matchedDistrict) {
                        this.selectedDistrict = matchedDistrict;
                        this.currentStep = 'municipality';
                        
                        if (municipality) {
                            const municipalities = this.nepalData.municipalities[matchedDistrict] || [];
                            const matchedMunicipality = municipalities.find(m => 
                                m.toLowerCase().includes(municipality.toLowerCase()) || 
                                municipality.toLowerCase().includes(m.toLowerCase())
                            );
                            
                            if (matchedMunicipality) {
                                this.selectedMunicipality = matchedMunicipality;
                                this.currentStep = 'ward';
                            }
                        }
                    }
                }
            }
        }
        
        this.updateUI();
    }

    showLocationSuccess(message) {
        const locationButton = document.getElementById('locationButton');
        const locationStatus = document.getElementById('locationStatus');
        
        if (!locationButton || !locationStatus) return;
        
        locationButton.classList.remove('loading');
        locationButton.disabled = false;
        locationStatus.className = 'status-message success';
        locationStatus.innerHTML = `<i class="fas fa-check-circle"></i><span>${message}</span>`;
        
        setTimeout(() => {
            locationStatus.className = 'status-message';
            locationStatus.textContent = '';
        }, 5000);
    }

    showLocationError(message) {
        const locationButton = document.getElementById('locationButton');
        const locationStatus = document.getElementById('locationStatus');
        
        if (!locationButton || !locationStatus) return;
        
        locationButton.classList.remove('loading');
        locationButton.disabled = false;
        locationStatus.className = 'status-message error';
        locationStatus.innerHTML = `<i class="fas fa-exclamation-triangle"></i><span>${message}</span>`;
        
        setTimeout(() => {
            locationStatus.className = 'status-message';
            locationStatus.textContent = '';
        }, 10000);
    }

    copyAddressToClipboard() {
        const address = this.getFullAddress();
        if (address === 'Nepal') {
            this.showToast('Please select an address first', 'warning');
            return;
        }

        navigator.clipboard.writeText(address).then(() => {
            this.showToast('Address copied to clipboard!', 'success');
        }).catch(() => {
            this.showToast('Failed to copy address', 'error');
        });
    }

    showToast(message, type = 'info') {
        // Create toast element
        const toast = document.createElement('div');
        toast.className = `address-toast ${type}`;
        toast.innerHTML = `
            <div class="toast-icon">
                <i class="fas fa-${this.getToastIcon(type)}"></i>
            </div>
            <div class="toast-content">${message}</div>
            <button class="toast-close" onclick="this.parentElement.remove()">
                <i class="fas fa-times"></i>
            </button>
        `;
        
        document.body.appendChild(toast);
        
        // Animate in
        setTimeout(() => toast.classList.add('show'), 100);
        
        // Remove after delay
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => {
                if (toast.parentNode) {
                    toast.parentNode.removeChild(toast);
                }
            }, 300);
        }, 4000);
    }

    getToastIcon(type) {
        switch(type) {
            case 'success': return 'check-circle';
            case 'warning': return 'exclamation-triangle';
            case 'error': return 'times-circle';
            default: return 'info-circle';
        }
    }

    updateUI() {
        if (this.currentStep === 'complete') {
            document.getElementById('buttonText').innerHTML = `Address Selection Complete`;
            document.getElementById('buttonState').innerHTML = '<i class="fas fa-check-circle"></i>';
            document.getElementById('selectorButton').classList.add('completed');
            document.getElementById('additionalAddress').classList.add('active');
        } else if (this.selectedProvince) {
            document.getElementById('buttonText').textContent = `Select District in ${this.selectedProvince}`;
            if (this.selectedDistrict) {
                document.getElementById('buttonText').textContent = `Select Municipality in ${this.selectedDistrict}`;
                if (this.selectedMunicipality) {
                    document.getElementById('buttonText').textContent = `Select Ward in ${this.selectedMunicipality}`;
                    if (this.selectedWard) {
                        document.getElementById('buttonText').textContent = `Select Tole in ${this.selectedWard}`;
                    }
                }
            }
        }

        // Update dropdown based on current step
        switch(this.currentStep) {
            case 'province':
                this.populateDropdown(this.nepalData.provinces.map(p => p.name));
                break;
            case 'district':
                const provinceId = this.nepalData.provinces.find(p => p.name === this.selectedProvince).id;
                const districts = this.nepalData.districts[provinceId] || [];
                this.populateDropdown(districts);
                break;
            case 'municipality':
                const municipalities = this.nepalData.municipalities[this.selectedDistrict] || [];
                this.populateDropdown(municipalities);
                break;
            case 'ward':
                const wards = this.nepalData.wards[this.selectedMunicipality] || [];
                this.populateDropdown(wards);
                break;
            case 'tole':
                const toles = this.nepalData.toles[this.selectedWard] || [];
                this.populateDropdown(toles);
                break;
        }

        this.updateProgressBar();
        this.updateCompleteAddress();
        this.updateAddressSteps();
        
        // Call callback function if provided
        if (this.onAddressChange) {
            this.onAddressChange(this.getFullAddress());
        }
    }

    bindEvents() {
        // Event binding is handled in initializeDropdown
    }

    // Public methods to get address data
    getFullAddress() {
        let addressParts = [];
        
        if (this.selectedProvince) addressParts.push(this.selectedProvince);
        if (this.selectedDistrict) addressParts.push(this.selectedDistrict);
        if (this.selectedMunicipality) addressParts.push(this.selectedMunicipality);
        if (this.selectedWard) addressParts.push(this.selectedWard);
        if (this.selectedTole) addressParts.push(this.selectedTole);
        
        if (this.customLocation) {
            addressParts.push(this.customLocation);
        }
        
        let addressText = 'Nepal';
        if (addressParts.length > 0) {
            addressText += ' - ' + addressParts.join(', ');
        }
        
        if (this.additionalAddressText) {
            addressText += ' ' + this.additionalAddressText;
        }
        
        return addressText;
    }

    getAddressObject() {
        return {
            province: this.selectedProvince,
            district: this.selectedDistrict,
            municipality: this.selectedMunicipality,
            ward: this.selectedWard,
            tole: this.selectedTole,
            customLocation: this.customLocation,
            additionalAddress: this.additionalAddressText,
            exactLocation: this.exactLocationDetails,
            fullAddress: this.getFullAddress()
        };
    }

    // Method to set address programmatically
    setAddress(addressObj) {
        if (addressObj.province) {
            this.selectedProvince = addressObj.province;
            this.currentStep = 'district';
        }
        if (addressObj.district) {
            this.selectedDistrict = addressObj.district;
            this.currentStep = 'municipality';
        }
        if (addressObj.municipality) {
            this.selectedMunicipality = addressObj.municipality;
            this.currentStep = 'ward';
        }
        if (addressObj.ward) {
            this.selectedWard = addressObj.ward;
            this.currentStep = 'tole';
        }
        if (addressObj.tole) {
            this.selectedTole = addressObj.tole;
            this.currentStep = 'complete';
        }
        if (addressObj.customLocation) {
            this.customLocation = addressObj.customLocation;
        }
        if (addressObj.additionalAddress) {
            this.additionalAddressText = addressObj.additionalAddress;
            const input = document.getElementById('additionalAddressInput');
            if (input) input.value = addressObj.additionalAddress;
        }

        this.updateUI();
        
        if (this.onAddressChange) {
            this.onAddressChange(this.getFullAddress());
        }
    }
}

// Store reference for external access
window.NepalAddressSelector = NepalAddressSelector;

// Add CSS styles
const style = document.createElement('style');
style.textContent = `
/* ===== NEPAL ADDRESS SELECTOR - STAYNEX THEME ===== */
.nepal-address-container {
    background: rgba(15, 15, 25, 0.85);
    border: 1px solid rgba(0, 255, 204, 0.2);
    border-radius: 16px;
    padding: 2rem;
    margin-bottom: 2rem;
    backdrop-filter: blur(20px);
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
}

.address-selector-title {
    color: var(--primary);
    font-size: 1.4rem;
    font-weight: 700;
    margin-bottom: 0.5rem;
    text-align: center;
    text-shadow: 0 0 20px rgba(0, 255, 204, 0.5);
}

.address-selector-subtitle {
    color: var(--text-muted);
    margin-bottom: 1.5rem;
    font-size: 0.95rem;
    text-align: center;
}

.nepal-flag {
    text-align: center;
    margin-bottom: 1.5rem;
}

.nepal-flag i {
    font-size: 2.5rem;
    color: #DC143C;
    filter: drop-shadow(0 0 10px rgba(220, 20, 60, 0.5));
}

.progress-section {
    margin-bottom: 2rem;
}

.progress-info {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 0.8rem;
}

#progressText {
    font-weight: 600;
    color: var(--primary);
    font-size: 0.95rem;
}

.step-counter {
    color: var(--text-muted);
    font-size: 0.85rem;
    font-weight: 500;
}

.progress-bar {
    height: 6px;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 10px;
    overflow: hidden;
}

.progress-fill {
    height: 100%;
    background: linear-gradient(90deg, var(--secondary), var(--primary));
    border-radius: 10px;
    transition: width 0.5s cubic-bezier(0.4, 0, 0.2, 1);
    width: 0%;
    box-shadow: 0 0 10px rgba(0, 255, 204, 0.5);
}

.selection-section {
    display: flex;
    gap: 12px;
    align-items: flex-start;
    margin-bottom: 1.5rem;
}

.selector-main {
    flex: 1;
    position: relative;
}

.selector-btn {
    width: 100%;
    padding: 16px 20px;
    background: rgba(0, 255, 204, 0.1);
    border: 2px solid rgba(0, 255, 204, 0.3);
    border-radius: 12px;
    font-size: 16px;
    color: var(--text-light);
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 12px;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    font-weight: 500;
    text-align: left;
    backdrop-filter: blur(10px);
}

.selector-btn:hover {
    border-color: var(--primary);
    background: rgba(0, 255, 204, 0.15);
    transform: translateY(-2px);
    box-shadow: 0 5px 20px rgba(0, 255, 204, 0.2);
}

.selector-btn.active {
    border-color: var(--primary);
    background: rgba(0, 255, 204, 0.2);
    box-shadow: 0 0 0 3px rgba(0, 255, 204, 0.1);
}

.selector-btn.completed {
    border-color: var(--success);
    background: rgba(0, 204, 102, 0.1);
    color: var(--success);
}

.btn-icon {
    color: var(--primary);
    transition: transform 0.3s ease;
}

.selector-btn.active .btn-icon {
    transform: rotate(180deg);
}

.btn-text {
    flex: 1;
}

.btn-state {
    color: var(--success);
    font-size: 0.9em;
}

.quick-actions {
    display: flex;
    gap: 8px;
}

.action-btn {
    padding: 16px;
    background: rgba(255, 255, 255, 0.05);
    border: 2px solid rgba(255, 255, 255, 0.1);
    border-radius: 12px;
    color: var(--text-muted);
    cursor: pointer;
    transition: all 0.2s ease;
    display: flex;
    align-items: center;
    justify-content: center;
    backdrop-filter: blur(10px);
}

.action-btn:hover {
    background: rgba(255, 255, 255, 0.1);
    border-color: var(--primary);
    color: var(--primary);
    transform: translateY(-2px);
}

.action-btn.location-btn:hover {
    border-color: var(--secondary);
    color: var(--secondary);
}

.action-btn.clear-btn:hover {
    border-color: var(--danger);
    color: var(--danger);
}

.action-btn.loading {
    opacity: 0.6;
    cursor: not-allowed;
}

.dropdown-panel {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: rgba(20, 20, 30, 0.95);
    border: 2px solid rgba(0, 255, 204, 0.3);
    border-radius: 12px;
    margin-top: 8px;
    max-height: 320px;
    overflow: hidden;
    z-index: 1000;
    display: none;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4);
    backdrop-filter: blur(20px);
}

.dropdown-panel.active {
    display: block;
    animation: dropdownSlide 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

@keyframes dropdownSlide {
    from {
        opacity: 0;
        transform: translateY(-10px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.dropdown-search {
    padding: 16px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    background: rgba(255, 255, 255, 0.05);
}

.search-container {
    position: relative;
    display: flex;
    align-items: center;
}

.search-container i {
    position: absolute;
    left: 14px;
    color: var(--primary);
    z-index: 1;
}

.search-container input {
    width: 100%;
    padding: 12px 12px 12px 40px;
    border: 1px solid rgba(0, 255, 204, 0.3);
    border-radius: 8px;
    font-size: 14px;
    background: rgba(255, 255, 255, 0.05);
    color: var(--text-light);
    transition: all 0.3s ease;
}

.search-container input:focus {
    outline: none;
    border-color: var(--primary);
    box-shadow: 0 0 0 3px rgba(0, 255, 204, 0.1);
    background: rgba(255, 255, 255, 0.08);
}

.dropdown-items {
    max-height: 240px;
    overflow-y: auto;
}

.dropdown-item {
    padding: 0;
    cursor: pointer;
    transition: background-color 0.2s ease;
    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.dropdown-item:last-child {
    border-bottom: none;
}

.dropdown-item:hover {
    background: rgba(0, 255, 204, 0.1);
}

.item-content {
    padding: 14px 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.item-text {
    font-weight: 500;
    color: var(--text-light);
}

.item-check {
    color: var(--success);
    font-size: 0.9em;
}

.dropdown-empty {
    padding: 40px 20px;
    text-align: center;
    color: var(--text-muted);
}

.dropdown-empty i {
    font-size: 2em;
    margin-bottom: 12px;
    opacity: 0.5;
}

.empty-title {
    font-weight: 600;
    margin-bottom: 4px;
    color: var(--text-muted);
}

.empty-subtitle {
    font-size: 0.9em;
    opacity: 0.8;
}

.custom-location-section {
    padding: 20px;
    border-top: 1px solid rgba(255, 255, 255, 0.1);
    background: rgba(255, 255, 255, 0.05);
}

.custom-header {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 16px;
}

.custom-header i {
    font-size: 1.2em;
    color: var(--primary);
}

.custom-title {
    font-weight: 600;
    color: var(--primary);
    font-size: 0.95em;
}

.custom-subtitle {
    color: var(--text-muted);
    font-size: 0.85em;
}

.custom-input-group {
    display: flex;
    gap: 10px;
}

.custom-input-group input {
    flex: 1;
    padding: 12px 16px;
    border: 1px solid rgba(0, 255, 204, 0.3);
    border-radius: 8px;
    font-size: 14px;
    background: rgba(255, 255, 255, 0.05);
    color: var(--text-light);
    transition: all 0.3s ease;
}

.custom-input-group input:focus {
    outline: none;
    border-color: var(--primary);
    box-shadow: 0 0 0 3px rgba(0, 255, 204, 0.1);
}

.custom-add-btn {
    padding: 12px 20px;
    background: var(--primary);
    color: #111;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    font-size: 14px;
    display: flex;
    align-items: center;
    gap: 6px;
    transition: all 0.2s ease;
    font-weight: 600;
}

.custom-add-btn:hover {
    background: var(--primary-dark);
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(0, 255, 204, 0.3);
}

.selected-steps {
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-bottom: 1.5rem;
}

.selected-step {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 16px;
    background: rgba(0, 255, 204, 0.05);
    border: 1px solid rgba(0, 255, 204, 0.2);
    border-radius: 10px;
    cursor: pointer;
    transition: all 0.3s ease;
}

.selected-step:hover {
    background: rgba(0, 255, 204, 0.1);
    border-color: var(--primary);
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 255, 204, 0.1);
}

.selected-step.active {
    background: rgba(0, 255, 204, 0.15);
    border-color: var(--primary);
}

.step-indicator {
    width: 36px;
    height: 36px;
    background: linear-gradient(135deg, var(--secondary), var(--primary));
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #111;
    font-size: 0.9em;
    font-weight: 600;
}

.step-details {
    flex: 1;
}

.step-label {
    font-size: 0.75em;
    color: var(--text-muted);
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    margin-bottom: 2px;
}

.step-value {
    font-size: 0.9em;
    color: var(--text-light);
    font-weight: 500;
}

.step-edit {
    padding: 6px;
    background: transparent;
    border: 1px solid rgba(255, 255, 255, 0.2);
    border-radius: 6px;
    color: var(--text-muted);
    cursor: pointer;
    transition: all 0.2s ease;
    opacity: 0;
}

.selected-step:hover .step-edit {
    opacity: 1;
}

.step-edit:hover {
    background: var(--primary);
    border-color: var(--primary);
    color: #111;
}

.additional-section {
    margin-top: 1.5rem;
    display: none;
}

.additional-section.active {
    display: block;
    animation: fadeIn 0.5s ease;
}

.section-header {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 12px;
}

.section-header i {
    font-size: 1.1em;
    color: var(--primary);
}

.section-header h4 {
    margin: 0;
    font-size: 1em;
    font-weight: 600;
    color: var(--text-light);
}

.input-group input {
    width: 100%;
    padding: 14px 16px;
    border: 2px solid rgba(0, 255, 204, 0.3);
    border-radius: 10px;
    font-size: 15px;
    background: rgba(255, 255, 255, 0.05);
    color: var(--text-light);
    transition: all 0.3s ease;
}

.input-group input:focus {
    outline: none;
    border-color: var(--primary);
    box-shadow: 0 0 0 3px rgba(0, 255, 204, 0.1);
    background: rgba(255, 255, 255, 0.08);
}

.input-hint {
    margin-top: 8px;
    color: var(--text-muted);
    font-size: 0.8em;
    display: flex;
    align-items: center;
    gap: 6px;
}

.input-hint i {
    color: var(--warning);
}

.location-section {
    margin-top: 1.5rem;
    display: none;
}

.location-section.active {
    display: block;
    animation: fadeIn 0.5s ease;
}

.accuracy-badge {
    padding: 6px 12px;
    border-radius: 20px;
    font-size: 0.75em;
    font-weight: 600;
    display: flex;
    align-items: center;
    gap: 4px;
}

.accuracy-badge.ready {
    background: rgba(255, 255, 255, 0.1);
    color: var(--text-muted);
    border: 1px solid rgba(255, 255, 255, 0.2);
}

.accuracy-badge.high {
    background: rgba(0, 204, 102, 0.2);
    color: var(--success);
    border: 1px solid rgba(0, 204, 102, 0.3);
}

.accuracy-badge.medium {
    background: rgba(255, 170, 0, 0.2);
    color: var(--warning);
    border: 1px solid rgba(255, 170, 0, 0.3);
}

.accuracy-badge.low {
    background: rgba(255, 85, 85, 0.2);
    color: var(--danger);
    border: 1px solid rgba(255, 85, 85, 0.3);
}

.location-display {
    padding: 16px;
    background: rgba(0, 255, 204, 0.05);
    border: 1px solid rgba(0, 255, 204, 0.2);
    border-radius: 10px;
    color: var(--text-light);
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 0.9em;
}

.location-display i {
    color: var(--primary);
}

.preview-section {
    margin-top: 1.5rem;
}

.address-preview {
    background: linear-gradient(135deg, rgba(0, 255, 204, 0.05), rgba(0, 245, 255, 0.05));
    border: 1px solid rgba(0, 255, 204, 0.2);
    border-radius: 12px;
    overflow: hidden;
}

.preview-content {
    padding: 20px;
    min-height: 60px;
    display: flex;
    align-items: center;
}

.preview-placeholder {
    color: var(--text-muted);
    text-align: center;
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    font-style: italic;
}

.preview-content.has-address .address-lines {
    width: 100%;
}

.address-line {
    margin-bottom: 4px;
    color: var(--text-light);
    font-weight: 500;
    font-family: 'Courier New', monospace;
}

.address-line:last-child {
    margin-bottom: 0;
}

.preview-actions {
    padding: 16px 20px;
    background: rgba(255, 255, 255, 0.05);
    border-top: 1px solid rgba(255, 255, 255, 0.1);
    display: flex;
    justify-content: flex-end;
}

.copy-btn {
    padding: 8px 16px;
    background: var(--primary);
    color: #111;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    font-size: 0.85em;
    display: flex;
    align-items: center;
    gap: 6px;
    transition: all 0.2s ease;
    font-weight: 600;
}

.copy-btn:hover {
    background: var(--primary-dark);
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 255, 204, 0.3);
}

.status-message {
    margin-top: 1rem;
    padding: 12px 16px;
    border-radius: 8px;
    font-size: 0.9em;
    display: none;
    align-items: center;
    gap: 8px;
}

.status-message:not(:empty) {
    display: flex;
}

.status-message.detecting {
    background: rgba(255, 170, 0, 0.1);
    color: var(--warning);
    border: 1px solid rgba(255, 170, 0, 0.2);
}

.status-message.success {
    background: rgba(0, 204, 102, 0.1);
    color: var(--success);
    border: 1px solid rgba(0, 204, 102, 0.2);
}

.status-message.error {
    background: rgba(255, 85, 85, 0.1);
    color: var(--danger);
    border: 1px solid rgba(255, 85, 85, 0.2);
}

.address-toast {
    position: fixed;
    top: 24px;
    right: 24px;
    background: rgba(20, 20, 30, 0.95);
    border-radius: 12px;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4);
    display: flex;
    align-items: center;
    gap: 12px;
    z-index: 10000;
    transform: translateX(400px);
    opacity: 0;
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    border-left: 4px solid var(--primary);
    min-width: 300px;
    max-width: 400px;
    padding: 16px;
    backdrop-filter: blur(20px);
}

.address-toast.show {
    transform: translateX(0);
    opacity: 1;
}

.address-toast.success {
    border-left-color: var(--success);
}

.address-toast.warning {
    border-left-color: var(--warning);
}

.address-toast.error {
    border-left-color: var(--danger);
}

.toast-icon {
    font-size: 1.2em;
}

.address-toast.success .toast-icon { color: var(--success); }
.address-toast.warning .toast-icon { color: var(--warning); }
.address-toast.error .toast-icon { color: var(--danger); }
.address-toast.info .toast-icon { color: var(--primary); }

.toast-content {
    flex: 1;
    font-weight: 500;
    font-size: 0.9em;
    color: var(--text-light);
}

.toast-close {
    background: transparent;
    border: none;
    color: var(--text-muted);
    cursor: pointer;
    padding: 4px;
    border-radius: 6px;
    transition: all 0.2s ease;
}

.toast-close:hover {
    background: rgba(255, 255, 255, 0.1);
    color: var(--text-light);
}

/* Animation for loading state */
@keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
}

.action-btn.loading i {
    animation: spin 1s linear infinite;
}

/* Custom scrollbar for dropdown */
.dropdown-items::-webkit-scrollbar {
    width: 6px;
}

.dropdown-items::-webkit-scrollbar-track {
    background: rgba(255, 255, 255, 0.1);
    border-radius: 3px;
}

.dropdown-items::-webkit-scrollbar-thumb {
    background: rgba(0, 255, 204, 0.3);
    border-radius: 3px;
}

.dropdown-items::-webkit-scrollbar-thumb:hover {
    background: rgba(0, 255, 204, 0.5);
}

/* Fade in animation */
@keyframes fadeIn {
    from {
        opacity: 0;
        transform: translateY(10px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

/* Responsive Design */
@media (max-width: 768px) {
    .nepal-address-container {
        padding: 1.5rem;
        margin: 1rem;
    }
    
    .selection-section {
        flex-direction: column;
    }
    
    .quick-actions {
        align-self: stretch;
        justify-content: space-between;
    }
    
    .action-btn {
        flex: 1;
        padding: 14px;
    }
    
    .address-toast {
        left: 20px;
        right: 20px;
        min-width: auto;
        max-width: none;
    }
    
    .selected-steps {
        gap: 6px;
    }
    
    .selected-step {
        padding: 10px 12px;
    }
    
    .step-indicator {
        width: 32px;
        height: 32px;
        font-size: 0.8em;
    }
}

@media (max-width: 480px) {
    .nepal-address-container {
        padding: 1rem;
        margin: 0.5rem;
    }
    
    .address-selector-title {
        font-size: 1.2rem;
    }
    
    .selector-btn {
        padding: 14px 16px;
        font-size: 14px;
    }
    
    .custom-input-group {
        flex-direction: column;
    }
    
    .custom-add-btn {
        width: 100%;
    }
}
`;
document.head.appendChild(style);