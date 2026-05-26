const fs = require('fs');
const path = require('path');

const provinces = [
  "Adana", "Adıyaman", "Afyonkarahisar", "Ağrı", "Amasya", "Ankara", "Antalya", "Artvin", "Aydın", "Balıkesir",
  "Bilecik", "Bingöl", "Bitlis", "Bolu", "Burdur", "Bursa", "Çanakkale", "Çankırı", "Çorum", "Denizli",
  "Diyarbakır", "Edirne", "Elazığ", "Erzincan", "Erzurum", "Eskişehir", "Gaziantep", "Giresun", "Gümüşhane", "Hakkari",
  "Hatay", "Isparta", "Mersin", "İstanbul", "İzmir", "Kars", "Kastamonu", "Kayseri", "Kırklareli", "Kırşehir",
  "Kocaeli", "Konya", "Kütahya", "Malatya", "Manisa", "Kahramanmaraş", "Mardin", "Muğla", "Muş", "Nevşehir",
  "Niğde", "Ordu", "Rize", "Sakarya", "Samsun", "Siirt", "Sinop", "Sivas", "Tekirdağ", "Tokat",
  "Trabzon", "Tunceli", "Şanlıurfa", "Uşak", "Van", "Yozgat", "Zonguldak", "Aksaray", "Bayburt", "Karaman",
  "Kırıkkale", "Batman", "Şırnak", "Bartın", "Ardahan", "Iğdır", "Yalova", "Karabük", "Kilis", "Osmaniye", "Düzce",
  "Tarsus" // Adding Tarsus explicitly since it's an existing district we want to keep
];

// Existing ones user provided
const existing = [
  "adana", "antalya", "burdur", "denizli", "gaziantep", "hatay", "ısparta", "isparta",
  "kahramanmaraş", "kahramanmaras", "karaman", "kilis", "konya", "mersin", "osmaniye", "tarsus"
];

const charMap = {
  'ç': 'c', 'ğ': 'g', 'ı': 'i', 'ö': 'o', 'ş': 's', 'ü': 'u',
  'Ç': 'C', 'Ğ': 'G', 'İ': 'I', 'Ö': 'O', 'Ş': 'S', 'Ü': 'U'
};

function slugify(text) {
  let str = text.replace(/[çğışöüÇĞİÖŞÜ]/g, match => charMap[match]).toLowerCase();
  return str.replace(/[^a-z0-9]/g, '-');
}

function getUpperTR(text) {
  return text.toLocaleUpperCase('tr-TR');
}

function getPascalCase(slug) {
  return slug.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join('');
}

const componentsDir = path.join(__dirname, '../components');
const appDir = path.join(__dirname, '../app');

// Ensure directories exist
if (!fs.existsSync(componentsDir)) fs.mkdirSync(componentsDir, { recursive: true });
if (!fs.existsSync(appDir)) fs.mkdirSync(appDir, { recursive: true });

// Read templates
const compTemplate = fs.readFileSync(path.join(componentsDir, 'DenizliWebTasarimPage.tsx'), 'utf8');
const pageTemplate = fs.readFileSync(path.join(appDir, 'denizli-web-tasarim/page.tsx'), 'utf8');

let citiesForDirectory = [];

provinces.forEach(city => {
  const slug = slugify(city);
  const cityUpper = getUpperTR(city);
  const componentName = getPascalCase(slug) + "WebTasarimPage";
  
  // Always add to directory array for the final ServiceCitiesPage update
  citiesForDirectory.push({
    name: city,
    slug: slug + '-web-tasarim',
    desc: city + ' Web Tasarım & Mobil Uygulama'
  });

  // Skip if it exists in the provided exclusion list
  if (existing.includes(city.toLowerCase()) || existing.includes(slug)) {
    console.log("Skipping existing: " + city);
    return;
  }

  console.log("Generating files for: " + city);

  // 1. Generate Component File
  let newComp = compTemplate;
  newComp = newComp.replace(/DenizliWebTasarimPage/g, componentName);
  newComp = newComp.replace(/Denizli/g, city);
  newComp = newComp.replace(/DENİZLİ/g, cityUpper);
  newComp = newComp.replace(/denizli/g, slug);
  
  fs.writeFileSync(path.join(componentsDir, componentName + '.tsx'), newComp);

  // 2. Generate Page File
  const pageRouteDir = path.join(appDir, slug + '-web-tasarim');
  if (!fs.existsSync(pageRouteDir)) fs.mkdirSync(pageRouteDir, { recursive: true });

  let newPage = pageTemplate;
  newPage = newPage.replace(/DenizliWebTasarimPage/g, componentName);
  newPage = newPage.replace(/DenizliWebTasarim/g, getPascalCase(slug) + "WebTasarim");
  newPage = newPage.replace(/Denizli/g, city);
  newPage = newPage.replace(/DENİZLİ/g, cityUpper);
  newPage = newPage.replace(/denizli/g, slug);
  
  fs.writeFileSync(path.join(pageRouteDir, 'page.tsx'), newPage);
});

// 3. Update ServiceCitiesPage.tsx
console.log('Updating ServiceCitiesPage.tsx...');

// Sort the directory array alphabetically
citiesForDirectory.sort((a, b) => a.name.localeCompare(b.name, 'tr'));

const serviceCitiesPath = path.join(componentsDir, 'ServiceCitiesPage.tsx');
let serviceCitiesCode = fs.readFileSync(serviceCitiesPath, 'utf8');

const listReplacement = "const cities = [\\n" + 
  citiesForDirectory.map(c => "    { name: '" + c.name + "', slug: '" + c.slug + "', desc: '" + c.desc + "' }").join(',\\n') +
  "\\n  ];";

const updatedCode = serviceCitiesCode.replace(/const cities = \[\s*\{[\s\S]*?\];/m, listReplacement.replace(/\\n/g, '\n'));

fs.writeFileSync(serviceCitiesPath, updatedCode);

console.log('All missing cities have been generated and added to the directory.');
