/* =========================================================
   ROYAL ESTATE — LUXURY REAL ESTATE MARKETPLACE LOGIC
   30 Unique Properties + Filters + Carousel + Modal + Favorites
   ========================================================= */

// 1. EXACTLY 30 UNIQUE LUXURY PROPERTY OBJECTS (WITH 30 DISTINCT IMAGES)
const properties = [
  {
    id: 1,
    name: "Imperial Crown Villa",
    city: "Toshkent",
    address: "Mirzo Ulug'bek tumani, Qorasuv bo'yi ko'chasi, 14-uy",
    price: 18500000000,
    rooms: 7,
    bathrooms: 6,
    area: 680,
    type: "Hashamatli qasr",
    badge: "Premium",
    featured: true,
    createdAt: 30,
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Toshkentning eng nufuzli diplomatik hududida joylashgan uch qavatli hashamatli qasr. Marmar bezaklar, isitiladigan yopiq basseyn, shaxsiy kinoteatr va landshaft dizaynli bog'ga ega.",
    features: ["Isitiladigan basseyn", "Aqlli uy tizimi", "Shaxsiy kinoteatr", "4 mashinalik garaj", "24/7 qo'riqlash", "Sauna va SPA"]
  },
  {
    id: 2,
    name: "Samarkand Regency Residence",
    city: "Samarqand",
    address: "Universitet xiyoboni, 28A-uy",
    price: 12400000000,
    rooms: 6,
    bathrooms: 5,
    area: 540,
    type: "Zamonaviy villa",
    badge: "New",
    featured: true,
    createdAt: 29,
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Samarqand markazidagi sokin va yashil xiyobonda barpo etilgan zamonaviy villa. Panoramali oynalar, keng terassa va sharqona hamda yevropacha me'morchilik uyg'unligi.",
    features: ["Panoramali oynalar", "Yozgi oshxona", "Basseyn", "Quyosh panellari", "Avtomatik darvoza"]
  },
  {
    id: 3,
    name: "Skyline Gold Penthouse",
    city: "Toshkent",
    address: "Shayxontohur tumani, Tashkent City Boulevard, 5-blok",
    price: 9800000000,
    rooms: 5,
    bathrooms: 4,
    area: 360,
    type: "Zamonaviy kvartira",
    badge: "Premium",
    featured: true,
    createdAt: 28,
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Toshkent City osmono'par binosining eng yuqori qavatida joylashgan eksklyuziv pentxaus. Shahar manzarasiga 360 darajali ko'rinish va shaxsiy lift kirish qismi.",
    features: ["360° shahar manzarasi", "Shaxsiy lift", "Italiya mebellari", "Konsyerj xizmati", "Yer osti avtoturargohi"]
  },
  {
    id: 4,
    name: "Bukhara Heritage Mansion",
    city: "Buxoro",
    address: "Bahouddin Naqshband ko'chasi, 42-uy",
    price: 11200000000,
    rooms: 6,
    bathrooms: 5,
    area: 510,
    type: "Yevropa uslubidagi uy",
    badge: "Premium",
    featured: true,
    createdAt: 27,
    image: "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585153490-76fb20a32601?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Klassik Yevropa me'morchiligi asosida qurilgan muhtasham hovli-joy. Tabiiy travertin toshlari, keng mehmonxona zali va mevali daraxtlarga boy bog' mavjud.",
    features: ["Tabiiy travertin fasad", "Kaminli zal", "Favvorali hovli", "Mehmonlar uyi", "Video kuzatuv"]
  },
  {
    id: 5,
    name: "Chimgan Alpine Chalet",
    city: "Toshkent",
    address: "Bo'stonliq tumani, Chimgan tog' yonbag'ri, 9-uchastka",
    price: 8900000000,
    rooms: 5,
    bathrooms: 4,
    area: 420,
    type: "Dala hovli",
    badge: "New",
    featured: true,
    createdAt: 26,
    image: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Tog' havosi va ajoyib manzaralar bag'ridagi Shveytsariya uslubidagi dala hovli. Qishda ham issiq saqlanadigan ekologik yog'och va tosh konstruksiya.",
    features: ["Tog' manzarasi", "Isitiladigan ochiq basseyn", "Barbekyu hududi", "Finn saunasi", "Kamin"]
  },
  {
    id: 6,
    name: "Nordic Minimalist Villa",
    city: "Toshkent",
    address: "Yunusobod tumani, Bog'ishamol ko'chasi, 77-uy",
    price: 7600000000,
    rooms: 4,
    bathrooms: 3,
    area: 340,
    type: "Minimalist uy",
    badge: "New",
    featured: true,
    createdAt: 25,
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Skandinaviya minimalizmi asosida loyihalashtirilgan zamonaviy uy. Keng yorug' xonalar, tabiiy eman pollar va energiya tejamkor muhandislik tizimlari.",
    features: ["Minimalist dizayn", "Aqlli iqlim nazorati", "Yashil tom terassasi", "2 mashinalik garaj"]
  },
  {
    id: 7,
    name: "Andijan Royal Palace",
    city: "Andijon",
    address: "Bobur shoh ko'chasi, 112-uy",
    price: 6800000000,
    rooms: 6,
    bathrooms: 4,
    area: 470,
    type: "Hashamatli qasr",
    badge: "Premium",
    featured: false,
    createdAt: 24,
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Andijon shahrining markaziy qismida joylashgan hashamatli oilaviy rezidensiya. Keng hovli, yozgi ayvon va zamonaviy oshxona jihozlari bilan.",
    features: ["Keng hovli", "Yozgi ayvon", "Issiq pol tizimi", "Qo'riqlash tizimi"]
  },
  {
    id: 8,
    name: "Versailles White Villa",
    city: "Toshkent",
    address: "Yakkasaroy tumani, Shota Rustaveli ko'chasi, 55-uy",
    price: 15900000000,
    rooms: 6,
    bathrooms: 5,
    area: 610,
    type: "Yevropa uslubidagi uy",
    badge: "Premium",
    featured: false,
    createdAt: 23,
    image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Oq marmar ustunlar va fransuz balkonlari bilan bezatilgan neoklassik villa. Yakkasaroyning eng tinch va elita mahallasida joylashgan.",
    features: ["Neoklassik arxitektura", "Basseyn", "Kamin", "Sport zali", "3 mashinalik garaj"]
  },
  {
    id: 9,
    name: "Fergana Oasis Estate",
    city: "Farg'ona",
    address: "Al-Farg'oniy ko'chasi, 19-uy",
    price: 5400000000,
    rooms: 5,
    bathrooms: 4,
    area: 410,
    type: "Zamonaviy villa",
    badge: "New",
    featured: false,
    createdAt: 22,
    image: "https://images.unsplash.com/photo-1576941089067-2de3c901e126?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1576941089067-2de3c901e126?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585153490-76fb20a32601?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Farg'ona shahrining yashil bog'lar qurshovidagi zamonaviy ikki qavatli villa. Katta oila uchun barcha qulayliklar mujassam.",
    features: ["Yashil bog'", "Ochiq basseyn", "Zamonaviy oshxona", "Avtonom isitish"]
  },
  {
    id: 10,
    name: "Namangan Grand Residence",
    city: "Namangan",
    address: "Islom Karimov ko'chasi, 64-uy",
    price: 4900000000,
    rooms: 5,
    bathrooms: 3,
    area: 380,
    type: "Yevropa uslubidagi uy",
    badge: "Premium",
    featured: false,
    createdAt: 21,
    image: "https://images.unsplash.com/photo-1599427303058-f04cbcf4756f?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1599427303058-f04cbcf4756f?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Namangan markazidagi keng va yorug' uy. Sifatli qurilish materiallari, zamonaviy interyer va qulay infratuzilma.",
    features: ["Keng terassa", "Podval va omborxona", "Issiq pol", "Avtoturargoh"]
  },
  {
    id: 11,
    name: "Mirabad Avenue Duplex",
    city: "Toshkent",
    address: "Mirobod tumani, Mirobod ko'chasi, 33-uy",
    price: 8200000000,
    rooms: 4,
    bathrooms: 3,
    area: 290,
    type: "Zamonaviy kvartira",
    badge: "Premium",
    featured: false,
    createdAt: 20,
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Mirabad Avenue rezidensiyasidagi ikki darajali dupleks kvartira. Dizaynerlik ta'miri, baland shiftlar va yopiq qo'riqlanadigan hovli.",
    features: ["Ikki darajali reja", "4.2m shift balandligi", "Yopiq hovli", "Fitness klub"]
  },
  {
    id: 12,
    name: "Registan View Villa",
    city: "Samarqand",
    address: "Registon ko'chasi, 11-uy",
    price: 13800000000,
    rooms: 6,
    bathrooms: 5,
    area: 520,
    type: "Hashamatli qasr",
    badge: "Premium",
    featured: false,
    createdAt: 19,
    image: "https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Tarixiy markazga yaqin joylashgan noyob me'moriy loyiha. Keng balkonlardan Samarqandning go'zal manzarasi ko'rinib turadi.",
    features: ["Tarixiy markaz manzarasi", "Marmar bezak", "Basseyn", "Mehmonxona qanoti"]
  },
  {
    id: 13,
    name: "Glass Cube Minimal House",
    city: "Toshkent",
    address: "Qibray tumani, Do'rmon yo'li, 102-uy",
    price: 6300000000,
    rooms: 4,
    bathrooms: 3,
    area: 310,
    type: "Minimalist uy",
    badge: "New",
    featured: false,
    createdAt: 18,
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585153490-76fb20a32601?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Do'rmonning toza havoli hududida joylashgan hay-tek va minimalist uslubdagi shaxsiy uy. Keng shisha devorlar tabiat bilan uyg'unlik yaratadi.",
    features: ["Hay-tek arxitektura", "Basseyn", "Aqlli yoritish", "Landshaft bog'"]
  },
  {
    id: 14,
    name: "Chorvoq Lakefront Villa",
    city: "Toshkent",
    address: "Bo'stonliq tumani, Yusufxona qishlog'i, 4-uy",
    price: 10500000000,
    rooms: 5,
    bathrooms: 4,
    area: 450,
    type: "Dala hovli",
    badge: "Premium",
    featured: false,
    createdAt: 17,
    image: "https://images.unsplash.com/photo-1572120360610-d971b9d7767c?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1572120360610-d971b9d7767c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Chorvoq suv omboriga to'g'ridan-to'g'ri ko'rinishga ega premium dala hovli. Infinity basseyn va keng dam olish terassasi.",
    features: ["Infinity basseyn", "Suv ombori manzarasi", "Sauna", "Yozgi kinoteatr"]
  },
  {
    id: 15,
    name: "Bukhara Emerald Court",
    city: "Buxoro",
    address: "Ibn Sino ko'chasi, 88-uy",
    price: 4200000000,
    rooms: 4,
    bathrooms: 3,
    area: 275,
    type: "Zamonaviy kvartira",
    badge: "New",
    featured: false,
    createdAt: 16,
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Yangi klub uyi formatidagi turar-joy majmuasida joylashgan keng va shinam xonadon. To'liq jihozlangan va ko'chib kirishga tayyor.",
    features: ["Klub uyi", "Bolalar maydonchasi", "Yer osti garaji", "To'liq mebel"]
  },
  {
    id: 16,
    name: "Tashkent Botanical Mansion",
    city: "Toshkent",
    address: "Yunusobod tumani, Botanika bog'i yaqini, 21-uy",
    price: 16700000000,
    rooms: 7,
    bathrooms: 6,
    area: 640,
    type: "Hashamatli qasr",
    badge: "Premium",
    featured: false,
    createdAt: 15,
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Botanika bog'i yonidagi eng toza va salqin hududda joylashgan hashamatli qasr. Qishki bog', kutubxona va SPA majmuasiga ega.",
    features: ["Qishki bog'", "Shaxsiy kutubxona", "SPA va basseyn", "Lift", "Qo'riqlash posti"]
  },
  {
    id: 17,
    name: "Andijan Modern Loft",
    city: "Andijon",
    address: "Mustaqillik ko'chasi, 45-uy",
    price: 2850000000,
    rooms: 3,
    bathrooms: 2,
    area: 185,
    type: "Zamonaviy kvartira",
    badge: "New",
    featured: false,
    createdAt: 14,
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585153490-76fb20a32601?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Zamonaviy loft uslubida ta'mirlangan keng xonadon. Shahar markazidagi barcha biznes va savdo markazlariga bir necha daqiqalik masofada.",
    features: ["Loft dizayn", "Panoramali derazalar", "Aqlli qulf", "Avtoturargoh"]
  },
  {
    id: 18,
    name: "Nukus Avenue Villa",
    city: "Toshkent",
    address: "Mirobod tumani, Nukus ko'chasi, 90-uy",
    price: 11800000000,
    rooms: 5,
    bathrooms: 4,
    area: 480,
    type: "Zamonaviy villa",
    badge: "Premium",
    featured: false,
    createdAt: 13,
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Shahar markazidagi xususiy sektor hududida joylashgan zamonaviy villa. Yuqori sifatli nemis santexnikasi va Italiya oshxonasi bilan jihozlangan.",
    features: ["Italiya oshxonasi", "Basseyn", "Terassa", "3 mashinalik garaj"]
  },
  {
    id: 19,
    name: "Samarkand Cypress Garden",
    city: "Samarqand",
    address: "Mirzo Ulug'bek ko'chasi, 73-uy",
    price: 7400000000,
    rooms: 5,
    bathrooms: 4,
    area: 430,
    type: "Yevropa uslubidagi uy",
    badge: "New",
    featured: false,
    createdAt: 12,
    image: "https://images.unsplash.com/photo-1598228723793-52759bba239c?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1598228723793-52759bba239c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Sarv daraxtlari bilan o'ralgan go'zal hovliga ega Yevropa uslubidagi uy. Tinchlik va shinamlikni qadrlovchilar uchun ideal tanlov.",
    features: ["Sarv bog'i", "Yozgi oshxona", "Kamin", "Avtonom generator"]
  },
  {
    id: 20,
    name: "Fergana Valley Minimalist",
    city: "Farg'ona",
    address: "Sayilgoh ko'chasi, 31-uy",
    price: 3600000000,
    rooms: 4,
    bathrooms: 3,
    area: 260,
    type: "Minimalist uy",
    badge: "New",
    featured: false,
    createdAt: 11,
    image: "https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585153490-76fb20a32601?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Zamonaviy minimalist uslubda qurilgan ixcham va nafis uy. Farg'onaning eng obod mahallasida joylashgan.",
    features: ["Zamonaviy fasad", "Yorug' xonalar", "Issiq pol", "Avtoturargoh"]
  },
  {
    id: 21,
    name: "Parkent Mountain Retreat",
    city: "Toshkent",
    address: "Parkent tumani, Kumushkon dam olish hududi, 16-uy",
    price: 5800000000,
    rooms: 4,
    bathrooms: 3,
    area: 330,
    type: "Dala hovli",
    badge: "Premium",
    featured: false,
    createdAt: 10,
    image: "https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Kumushkonning so'lim tabiati qo'ynida joylashgan zamonaviy dala hovli. Dam olish kunlarini oila davrasida o'tkazish uchun mukammal maskan.",
    features: ["Tog' yonbag'ri", "Basseyn", "Barbekyu zonasi", "Mevali bog'"]
  },
  {
    id: 22,
    name: "Bukhara Silk Road Villa",
    city: "Buxoro",
    address: "G'ijduvon ko'chasi, 50-uy",
    price: 6900000000,
    rooms: 5,
    bathrooms: 4,
    area: 400,
    type: "Zamonaviy villa",
    badge: "Premium",
    featured: false,
    createdAt: 9,
    image: "https://images.unsplash.com/photo-1523217582562-09d0def993a6?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1523217582562-09d0def993a6?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Buxoroning zamonaviy mavzesida barpo etilgan muhtasham villa. Keng zal, 5 ta yotoqxona va salqin hovli.",
    features: ["5 ta yotoqxona", "Salqin hovli", "Zamonaviy oshxona", "2 mashinalik garaj"]
  },
  {
    id: 23,
    name: "Namangan Sky Apartment",
    city: "Namangan",
    address: "Alisher Navoiy ko'chasi, 12-uy",
    price: 2450000000,
    rooms: 3,
    bathrooms: 2,
    area: 165,
    type: "Zamonaviy kvartira",
    badge: "New",
    featured: false,
    createdAt: 8,
    image: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585153490-76fb20a32601?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Yangi qurilgan premium turar-joy majmuasidagi 3 xonali keng kvartira. Panoramali oynalar va zamonaviy dizayn.",
    features: ["Yangi ta'mir", "Tezkor lift", "Qo'riqlanadigan hudud", "Avtoturargoh"]
  },
  {
    id: 24,
    name: "Tashkent Golf Club Estate",
    city: "Toshkent",
    address: "Bektemir tumani, Golf Club rezidensiyasi, 7-villa",
    price: 19900000000,
    rooms: 7,
    bathrooms: 6,
    area: 720,
    type: "Hashamatli qasr",
    badge: "Premium",
    featured: false,
    createdAt: 7,
    image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Golf maydoniga tutash yopiq VIP shaharchadagi eng hashamatli qasr. Shaxsiy basseyn, vertolyot maydonchasiga yaqinlik va mutlaq maxfiylik.",
    features: ["Golf maydoni manzarasi", "Yopiq VIP shaharcha", "2 ta basseyn", "SPA majmuasi", "Xodimlar xonasi"]
  },
  {
    id: 25,
    name: "Siyob Boutique Residence",
    city: "Samarqand",
    address: "Shohi Zinda ko'chasi, 25-uy",
    price: 4600000000,
    rooms: 4,
    bathrooms: 3,
    area: 240,
    type: "Zamonaviy kvartira",
    badge: "New",
    featured: false,
    createdAt: 6,
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Butik-otel uslubida bezatilgan eksklyuziv xonadon. Ham yashash, ham yuqori daromadli ijara biznesi uchun ajoyib variant.",
    features: ["Butik dizayn", "To'liq jihozlangan", "Konsyerj", "Markaziy joylashuv"]
  },
  {
    id: 26,
    name: "Andijan Green Courtyard",
    city: "Andijon",
    address: "Yangi Bozor hududi, Navbahor ko'chasi, 8-uy",
    price: 4100000000,
    rooms: 4,
    bathrooms: 3,
    area: 305,
    type: "Yevropa uslubidagi uy",
    badge: "New",
    featured: false,
    createdAt: 5,
    image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585153490-76fb20a32601?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Shinam va fayzli oilaviy hovli-joy. Zamonaviy isitish tizimi, keng oshxona va yashil maysazorli hovli.",
    features: ["Yashil maysazor", "Yozgi oshxona", "Issiq pol", "Garaj"]
  },
  {
    id: 27,
    name: "Zomin Pine Forest Chalet",
    city: "Samarqand",
    address: "Zomin qo'riqxonasi yo'nalishi, Archazor mavzesi, 3-uy",
    price: 6200000000,
    rooms: 4,
    bathrooms: 3,
    area: 350,
    type: "Dala hovli",
    badge: "Premium",
    featured: false,
    createdAt: 4,
    image: "https://images.unsplash.com/photo-1542718610-a1d656d1884c?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1542718610-a1d656d1884c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Archazorlar bag'ridagi shifobaxsh havo hududida qurilgan hashamatli yog'och-tosh shaleda dam olish va yashash uchun barcha sharoitlar bor.",
    features: ["Archazor manzarasi", "Kamin", "Sauna", "Keng terassa"]
  },
  {
    id: 28,
    name: "Fergana Royal Duplex",
    city: "Farg'ona",
    address: "Ahmad al-Farg'oniy shoh ko'chasi, 40-uy",
    price: 3950000000,
    rooms: 4,
    bathrooms: 3,
    area: 230,
    type: "Zamonaviy kvartira",
    badge: "Premium",
    featured: false,
    createdAt: 3,
    image: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Farg'onaning markaziy xiyoboniga qaragan ikki qavatli pentxaus-dupleks. Zamonaviy dizayn va yuqori sifatli texnika bilan jihozlangan.",
    features: ["Ikki qavatli", "Xiyobon manzarasi", "Aqlli uy", "Yer osti garaji"]
  },
  {
    id: 29,
    name: "Bukhara White Stone House",
    city: "Buxoro",
    address: "Mirdo'stim ko'chasi, 17-uy",
    price: 5100000000,
    rooms: 5,
    bathrooms: 3,
    area: 365,
    type: "Minimalist uy",
    badge: "New",
    featured: false,
    createdAt: 2,
    image: "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Oq tosh va yog'och uyg'unligida qurilgan zamonaviy uy. Keng mehmonxona, yorug' oshxona va shinam ichki hovliga ega.",
    features: ["Oq tosh fasad", "Ichki hovli", "Quyosh kollektorlari", "Avtoturargoh"]
  },
  {
    id: 30,
    name: "Namangan Hills Villa",
    city: "Namangan",
    address: "Chortoq yo'li, Yashil Tepalik mavzesi, 5-uy",
    price: 7850000000,
    rooms: 6,
    bathrooms: 4,
    area: 495,
    type: "Zamonaviy villa",
    badge: "Premium",
    featured: false,
    createdAt: 1,
    image: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Tepalikda joylashgan hashamatli villa bo'lib, butun shahar va bog'larning ajoyib manzarasini taqdim etadi. Basseyn va yozgi dam olish zonasi mavjud.",
    features: ["Panoramali manzara", "Basseyn", "Keng terassa", "3 mashinalik garaj"]
  }
];

// =========================================================
// STATE MANAGEMENT
// =========================================================
let favorites = JSON.parse(localStorage.getItem("royal_estate_favorites")) || [];
let currentFilters = {
  search: "",
  city: "all",
  type: "all",
  rooms: "all",
  minPrice: null,
  maxPrice: null,
  sort: "default"
};

// Format UZS currency cleanly
function formatUZS(amount) {
  return amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " UZS";
}

// Show Toast Notification
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

// =========================================================
// PRELOADER & NAVBAR & COUNTERS
// =========================================================
window.addEventListener("load", () => {
  const preloader = document.getElementById("preloader");
  setTimeout(() => {
    preloader.classList.add("fade-out");
    animateCounters();
  }, 800);
});

const navbar = document.getElementById("navbar");
const scrollTopBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", () => {
  if (window.scrollY > 60) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }

  if (window.scrollY > 500) {
    scrollTopBtn.classList.add("visible");
  } else {
    scrollTopBtn.classList.remove("visible");
  }
});

scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Mobile Hamburger Menu
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
  });
});

// Animated Statistics Counters
function animateCounters() {
  const counters = document.querySelectorAll(".counter");
  counters.forEach(counter => {
    const target = +counter.getAttribute("data-target");
    const duration = 1600;
    const stepTime = Math.max(Math.floor(duration / target), 20);
    let current = 0;

    const timer = setInterval(() => {
      current += Math.ceil(target / 40);
      if (current >= target) {
        counter.textContent = target;
        clearInterval(timer);
      } else {
        counter.textContent = current;
      }
    }, stepTime);
  });
}

// =========================================================
// PROPERTY CARD TEMPLATE
// =========================================================
function createPropertyCardHTML(property, isCarouselSlide = false) {
  const isFav = favorites.includes(property.id);
  const badgeClass = property.badge === "Premium" ? "badge-premium" : "badge-new";

  return `
    <article class="property-card ${isCarouselSlide ? "carousel-slide" : ""}" data-id="${property.id}">
      <div class="card-media">
        <img src="${property.image}" alt="${property.name}" loading="lazy" />
        <div class="card-badges">
          <span class="badge ${badgeClass}">${property.badge}</span>
          <span class="badge badge-type">${property.type}</span>
        </div>
        <button class="fav-heart-btn ${isFav ? "active" : ""}" onclick="toggleFavorite(${property.id})" aria-label="Sevimlilarga qo'shish">
          <i class="${isFav ? "fa-solid" : "fa-regular"} fa-heart"></i>
        </button>
        <div class="card-price-tag">${formatUZS(property.price)}</div>
      </div>

      <div class="card-body">
        <div class="card-location">
          <i class="fa-solid fa-location-dot"></i> ${property.city}
        </div>
        <h3 class="card-title">${property.name}</h3>
        <p class="card-address">${property.address}</p>

        <div class="card-specs">
          <div class="spec-box" title="Xonalar soni">
            <i class="fa-solid fa-bed"></i> ${property.rooms} xona
          </div>
          <div class="spec-box" title="Hammomlar soni">
            <i class="fa-solid fa-bath"></i> ${property.bathrooms} hammom
          </div>
          <div class="spec-box" title="Umumiy maydon">
            <i class="fa-solid fa-vector-square"></i> ${property.area} m²
          </div>
        </div>

        <div class="card-footer">
          <button class="btn btn-gold card-detail-btn" onclick="openPropertyModal(${property.id})">
            Batafsil <i class="fa-solid fa-arrow-right"></i>
          </button>
        </div>
      </div>
    </article>
  `;
}

// =========================================================
// FEATURED CAROUSEL / SLIDER
// =========================================================
const featuredProperties = properties.filter(p => p.featured);
const carouselTrack = document.getElementById("carouselTrack");
const carouselDots = document.getElementById("carouselDots");
const carouselWrapper = document.getElementById("carouselWrapper");
let carouselIndex = 0;
let carouselInterval;

function getVisibleSlidesCount() {
  if (window.innerWidth <= 640) return 1;
  if (window.innerWidth <= 1140) return 2;
  return 3;
}

function renderCarousel() {
  carouselTrack.innerHTML = featuredProperties
    .map(prop => createPropertyCardHTML(prop, true))
    .join("");

  renderCarouselDots();
  updateCarouselPosition();
}

function renderCarouselDots() {
  const visible = getVisibleSlidesCount();
  const maxIndex = Math.max(0, featuredProperties.length - visible);
  carouselDots.innerHTML = "";

  for (let i = 0; i <= maxIndex; i++) {
    const dot = document.createElement("button");
    dot.className = `carousel-dot ${i === carouselIndex ? "active" : ""}`;
    dot.setAttribute("aria-label", `Slayd ${i + 1}`);
    dot.addEventListener("click", () => {
      carouselIndex = i;
      updateCarouselPosition();
    });
    carouselDots.appendChild(dot);
  }
}

function updateCarouselPosition() {
  const visible = getVisibleSlidesCount();
  const maxIndex = Math.max(0, featuredProperties.length - visible);
  if (carouselIndex > maxIndex) carouselIndex = 0;
  if (carouselIndex < 0) carouselIndex = maxIndex;

  const slide = carouselTrack.querySelector(".carousel-slide");
  if (!slide) return;
  const gap = 26;
  const movePx = carouselIndex * (slide.offsetWidth + gap);
  carouselTrack.style.transform = `translateX(-${movePx}px)`;

  document.querySelectorAll(".carousel-dot").forEach((dot, idx) => {
    dot.classList.toggle("active", idx === carouselIndex);
  });
}

function nextSlide() {
  const visible = getVisibleSlidesCount();
  const maxIndex = Math.max(0, featuredProperties.length - visible);
  carouselIndex = carouselIndex >= maxIndex ? 0 : carouselIndex + 1;
  updateCarouselPosition();
}

function prevSlide() {
  const visible = getVisibleSlidesCount();
  const maxIndex = Math.max(0, featuredProperties.length - visible);
  carouselIndex = carouselIndex <= 0 ? maxIndex : carouselIndex - 1;
  updateCarouselPosition();
}

document.getElementById("carouselNext").addEventListener("click", nextSlide);
document.getElementById("carouselPrev").addEventListener("click", prevSlide);

function startCarouselAutoPlay() {
  stopCarouselAutoPlay();
  carouselInterval = setInterval(nextSlide, 4000);
}

function stopCarouselAutoPlay() {
  clearInterval(carouselInterval);
}

carouselWrapper.addEventListener("mouseenter", stopCarouselAutoPlay);
carouselWrapper.addEventListener("mouseleave", startCarouselAutoPlay);

window.addEventListener("resize", () => {
  renderCarouselDots();
  updateCarouselPosition();
});

// =========================================================
// CATALOG FILTERING, SEARCH & SORTING
// =========================================================
const propertyGrid = document.getElementById("propertyGrid");
const resultsCount = document.getElementById("resultsCount");
const emptyState = document.getElementById("emptyState");

function applyFiltersAndRender() {
  let filtered = properties.filter(prop => {
    const matchesSearch =
      prop.name.toLowerCase().includes(currentFilters.search.toLowerCase()) ||
      prop.address.toLowerCase().includes(currentFilters.search.toLowerCase());

    const matchesCity =
      currentFilters.city === "all" || prop.city === currentFilters.city;

    const matchesType =
      currentFilters.type === "all" || prop.type === currentFilters.type;

    const matchesRooms =
      currentFilters.rooms === "all" ||
      (currentFilters.rooms === "6"
        ? prop.rooms >= 6
        : prop.rooms === Number(currentFilters.rooms));

    const matchesMinPrice =
      !currentFilters.minPrice || prop.price >= Number(currentFilters.minPrice);

    const matchesMaxPrice =
      !currentFilters.maxPrice || prop.price <= Number(currentFilters.maxPrice);

    return (
      matchesSearch &&
      matchesCity &&
      matchesType &&
      matchesRooms &&
      matchesMinPrice &&
      matchesMaxPrice
    );
  });

  // Sorting
  if (currentFilters.sort === "cheapest") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (currentFilters.sort === "expensive") {
    filtered.sort((a, b) => b.price - a.price);
  } else if (currentFilters.sort === "newest") {
    filtered.sort((a, b) => b.createdAt - a.createdAt);
  }

  resultsCount.textContent = `Jami: ${filtered.length} ta uy topildi`;

  if (filtered.length === 0) {
    propertyGrid.innerHTML = "";
    emptyState.classList.remove("hidden");
  } else {
    emptyState.classList.add("hidden");
    propertyGrid.innerHTML = filtered.map(p => createPropertyCardHTML(p)).join("");
  }
}

// Catalog Filter Listeners
document.getElementById("filterSearch").addEventListener("input", e => {
  currentFilters.search = e.target.value.trim();
  applyFiltersAndRender();
});

document.getElementById("filterCity").addEventListener("change", e => {
  currentFilters.city = e.target.value;
  applyFiltersAndRender();
});

document.getElementById("filterRooms").addEventListener("change", e => {
  currentFilters.rooms = e.target.value;
  applyFiltersAndRender();
});

document.getElementById("filterMinPrice").addEventListener("input", e => {
  currentFilters.minPrice = e.target.value ? Number(e.target.value) : null;
  applyFiltersAndRender();
});

document.getElementById("filterMaxPrice").addEventListener("input", e => {
  currentFilters.maxPrice = e.target.value ? Number(e.target.value) : null;
  applyFiltersAndRender();
});

document.getElementById("filterSort").addEventListener("change", e => {
  currentFilters.sort = e.target.value;
  applyFiltersAndRender();
});

function resetAllFilters() {
  currentFilters = {
    search: "",
    city: "all",
    type: "all",
    rooms: "all",
    minPrice: null,
    maxPrice: null,
    sort: "default"
  };

  document.getElementById("filterSearch").value = "";
  document.getElementById("filterCity").value = "all";
  document.getElementById("filterRooms").value = "all";
  document.getElementById("filterMinPrice").value = "";
  document.getElementById("filterMaxPrice").value = "";
  document.getElementById("filterSort").value = "default";
  document.getElementById("heroCity").value = "all";
  document.getElementById("heroType").value = "all";
  document.getElementById("heroPrice").value = "all";

  applyFiltersAndRender();
}

document.getElementById("resetFilters").addEventListener("click", resetAllFilters);
document.getElementById("emptyResetBtn").addEventListener("click", resetAllFilters);

// Hero Search Form Integration
document.getElementById("heroSearchForm").addEventListener("submit", e => {
  e.preventDefault();
  const city = document.getElementById("heroCity").value;
  const type = document.getElementById("heroType").value;
  const priceRange = document.getElementById("heroPrice").value;

  currentFilters.city = city;
  currentFilters.type = type;
  document.getElementById("filterCity").value = city;

  if (priceRange === "all") {
    currentFilters.minPrice = null;
    currentFilters.maxPrice = null;
    document.getElementById("filterMinPrice").value = "";
    document.getElementById("filterMaxPrice").value = "";
  } else {
    const [min, max] = priceRange.split("-").map(Number);
    currentFilters.minPrice = min;
    currentFilters.maxPrice = max;
    document.getElementById("filterMinPrice").value = min;
    document.getElementById("filterMaxPrice").value = max;
  }

  applyFiltersAndRender();
  document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
});

// Footer city quick links
document.querySelectorAll("[data-city-link]").forEach(link => {
  link.addEventListener("click", () => {
    const city = link.getAttribute("data-city-link");
    resetAllFilters();
    currentFilters.city = city;
    document.getElementById("filterCity").value = city;
    applyFiltersAndRender();
  });
});

// =========================================================
// FAVORITES SYSTEM (LOCALSTORAGE + DYNAMIC SYNC)
// =========================================================
function saveFavorites() {
  localStorage.setItem("royal_estate_favorites", JSON.stringify(favorites));
}

window.toggleFavorite = function (id) {
  const index = favorites.indexOf(id);
  const property = properties.find(p => p.id === id);

  if (index === -1) {
    favorites.push(id);
    showToast(`"${property.name}" sevimlilarga qo'shildi`);
  } else {
    favorites.splice(index, 1);
    showToast(`"${property.name}" sevimlilardan olib tashlandi`);
  }

  saveFavorites();
  updateFavoritesUI();
  applyFiltersAndRender();
  renderCarousel();
};

function updateFavoritesUI() {
  const favCount = document.getElementById("favCount");
  const favoritesGrid = document.getElementById("favoritesGrid");
  const favoritesEmpty = document.getElementById("favoritesEmpty");
  const clearFavoritesBtn = document.getElementById("clearFavoritesBtn");

  favCount.textContent = favorites.length;

  const favProperties = properties.filter(p => favorites.includes(p.id));

  if (favProperties.length === 0) {
    favoritesGrid.innerHTML = "";
    favoritesEmpty.classList.remove("hidden");
    clearFavoritesBtn.classList.add("hidden");
  } else {
    favoritesEmpty.classList.add("hidden");
    clearFavoritesBtn.classList.remove("hidden");
    favoritesGrid.innerHTML = favProperties.map(p => createPropertyCardHTML(p)).join("");
  }
}

document.getElementById("clearFavoritesBtn").addEventListener("click", () => {
  favorites = [];
  saveFavorites();
  updateFavoritesUI();
  applyFiltersAndRender();
  renderCarousel();
  showToast("Sevimlilar ro'yxati tozalandi");
});

// =========================================================
// PROPERTY DETAILS MODAL
// =========================================================
const propertyModal = document.getElementById("propertyModal");
const modalBody = document.getElementById("modalBody");
const modalClose = document.getElementById("modalClose");
const modalBackdrop = document.getElementById("modalBackdrop");

window.openPropertyModal = function (id) {
  const prop = properties.find(p => p.id === id);
  if (!prop) return;

  const isFav = favorites.includes(prop.id);

  modalBody.innerHTML = `
    <div class="modal-gallery-main">
      <img id="modalMainImg" src="${prop.gallery[0]}" alt="${prop.name}" />
    </div>
    <div class="modal-thumbs">
      ${prop.gallery
        .map(
          (imgUrl, idx) => `
          <div class="modal-thumb ${idx === 0 ? "active" : ""}" onclick="switchModalImage('${imgUrl}', this)">
            <img src="${imgUrl}" alt="${prop.name} ${idx + 1}" />
          </div>
        `
        )
        .join("")}
    </div>

    <div class="modal-header-row">
      <div>
        <span class="section-tag">${prop.type} • ${prop.badge}</span>
        <h2 class="modal-title">${prop.name}</h2>
        <p class="card-location" style="margin-top:6px;">
          <i class="fa-solid fa-location-dot"></i> ${prop.city}, ${prop.address}
        </p>
      </div>
      <div class="modal-price">${formatUZS(prop.price)}</div>
    </div>

    <div class="modal-specs-grid">
      <div class="modal-spec-card">
        <i class="fa-solid fa-bed"></i>
        <strong>${prop.rooms} xona</strong>
        <span>Xonalar soni</span>
      </div>
      <div class="modal-spec-card">
        <i class="fa-solid fa-bath"></i>
        <strong>${prop.bathrooms} ta</strong>
        <span>Hammomlar</span>
      </div>
      <div class="modal-spec-card">
        <i class="fa-solid fa-vector-square"></i>
        <strong>${prop.area} m²</strong>
        <span>Umumiy maydon</span>
      </div>
      <div class="modal-spec-card">
        <i class="fa-solid fa-building"></i>
        <strong>${prop.city}</strong>
        <span>Hudud</span>
      </div>
    </div>

    <h4 style="margin-bottom:8px; font-family: var(--font-serif); font-size:1.2rem;">Obyekt haqida batafsil</h4>
    <p class="modal-description">${prop.description}</p>

    <h4 style="margin-bottom:12px; font-family: var(--font-serif); font-size:1.15rem;">Qulayliklar va xususiyatlar</h4>
    <div class="modal-features">
      ${prop.features.map(f => `<span class="feature-pill"><i class="fa-solid fa-check"></i> ${f}</span>`).join("")}
    </div>

    <div class="modal-actions">
      <button class="btn btn-gold" onclick="contactSellerFromModal('${prop.name.replace(/'/g, "\\'")}')">
        <i class="fa-solid fa-phone-volume"></i> Sotuvchi bilan bog'lanish
      </button>
      <button class="btn btn-outline-sm" onclick="toggleFavorite(${prop.id}); openPropertyModal(${prop.id});">
        <i class="${isFav ? "fa-solid" : "fa-regular"} fa-heart"></i>
        ${isFav ? "Sevimlilardan olish" : "Sevimlilarga saqlash"}
      </button>
    </div>
  `;

  propertyModal.classList.add("open");
  propertyModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
};

window.switchModalImage = function (src, thumbEl) {
  document.getElementById("modalMainImg").src = src;
  document.querySelectorAll(".modal-thumb").forEach(t => t.classList.remove("active"));
  thumbEl.classList.add("active");
};

window.contactSellerFromModal = function (propertyName) {
  closePropertyModal();
  const messageInput = document.getElementById("contactMessage");
  messageInput.value = `Assalomu alaykum! "${propertyName}" uyi bo'yicha batafsil ma'lumot olmoqchi edim.`;
  document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
  messageInput.focus();
};

function closePropertyModal() {
  propertyModal.classList.remove("open");
  propertyModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

modalClose.addEventListener("click", closePropertyModal);
modalBackdrop.addEventListener("click", closePropertyModal);
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && propertyModal.classList.contains("open")) {
    closePropertyModal();
  }
});

// =========================================================
// FAQ ACCORDION
// =========================================================
document.querySelectorAll(".accordion-header").forEach(header => {
  header.addEventListener("click", () => {
    const item = header.parentElement;
    const body = item.querySelector(".accordion-body");
    const isActive = item.classList.contains("active");

    document.querySelectorAll(".accordion-item").forEach(el => {
      el.classList.remove("active");
      el.querySelector(".accordion-body").style.maxHeight = null;
    });

    if (!isActive) {
      item.classList.add("active");
      body.style.maxHeight = body.scrollHeight + "px";
    }
  });
});

// =========================================================
// CONTACT FORM & NEWSLETTER VALIDATION
// =========================================================
document.getElementById("contactForm").addEventListener("submit", e => {
  e.preventDefault();

  const name = document.getElementById("contactName").value.trim();
  const phone = document.getElementById("contactPhone").value.trim();
  const message = document.getElementById("contactMessage").value.trim();

  const nameError = document.getElementById("nameError");
  const phoneError = document.getElementById("phoneError");
  const messageError = document.getElementById("messageError");

  nameError.textContent = "";
  phoneError.textContent = "";
  messageError.textContent = "";

  let isValid = true;

  if (name.length < 3) {
    nameError.textContent = "Iltimos, to'liq ismingizni kiriting (kamida 3 ta belgi).";
    isValid = false;
  }

  const phoneRegex = /^\+?[0-9\s\-()]{9,18}$/;
  if (!phoneRegex.test(phone)) {
    phoneError.textContent = "Iltimos, to'g'ri telefon raqamini kiriting (masalan: +998 90 123 45 67).";
    isValid = false;
  }

  if (message.length < 10) {
    messageError.textContent = "Xabar matni kamida 10 ta belgidan iborat bo'lishi kerak.";
    isValid = false;
  }

  if (isValid) {
    showToast("Xabaringiz muvaffaqiyatli yuborildi! Tez orada bog'lanamiz.");
    e.target.reset();
  }
});

document.getElementById("newsletterForm").addEventListener("submit", e => {
  e.preventDefault();
  const emailInput = document.getElementById("newsletterEmail");
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(emailInput.value.trim())) {
    showToast("Iltimos, to'g'ri elektron pochta manzilini kiriting.");
    return;
  }

  showToast("VIP xabarnomaga muvaffaqiyatli obuna bo'ldingiz!");
  emailInput.value = "";
});

// =========================================================
// INITIALIZE APPLICATION
// =========================================================
renderCarousel();
startCarouselAutoPlay();
applyFiltersAndRender();
updateFavoritesUI();