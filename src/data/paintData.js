// ─────────────────────────────────────────────
// paintData.js — Fórmulas OEM y Catálogo Profesional ColorTech
// ─────────────────────────────────────────────

export const oemColors = [
  // Toyota
  { id: 'oem-001', brand: 'Toyota', code: '3R3', year: 2024, name: 'Rojo Barcelona', hex: '#8B1A1A', finish: 'Bicapa', priceLiter: 185 },
  { id: 'oem-002', brand: 'Toyota', code: '1G3', year: 2023, name: 'Gris Magnético', hex: '#4A4A4F', finish: 'Bicapa', priceLiter: 165 },
  { id: 'oem-003', brand: 'Toyota', code: '070', year: 2024, name: 'Blanco Polar', hex: '#F2F2F0', finish: 'Tricapa', priceLiter: 210 },
  { id: 'oem-004', brand: 'Toyota', code: '8X8', year: 2023, name: 'Azul Oscuro Metalizado', hex: '#1C2D4E', finish: 'Bicapa', priceLiter: 175 },
  { id: 'oem-005', brand: 'Toyota', code: '1J9', year: 2022, name: 'Plata Celestial', hex: '#C0C0C6', finish: 'Bicapa', priceLiter: 155 },

  // BMW
  { id: 'oem-006', brand: 'BMW', code: 'C4P', year: 2024, name: 'Azul Portimão', hex: '#003366', finish: 'Bicapa', priceLiter: 220 },
  { id: 'oem-007', brand: 'BMW', code: 'C1Z', year: 2023, name: 'Gris Brooklyn', hex: '#5A5A5E', finish: 'Mate', priceLiter: 245 },
  { id: 'oem-008', brand: 'BMW', code: 'C3Y', year: 2024, name: 'Verde Isle of Man', hex: '#004D3A', finish: 'Bicapa', priceLiter: 230 },
  { id: 'oem-009', brand: 'BMW', code: 'A96', year: 2023, name: 'Mineral White', hex: '#E8E6E1', finish: 'Tricapa', priceLiter: 240 },
  { id: 'oem-010', brand: 'BMW', code: '475', year: 2022, name: 'Negro Sapphire', hex: '#0C0C0E', finish: 'Bicapa', priceLiter: 195 },

  // Porsche
  { id: 'oem-011', brand: 'Porsche', code: 'M8S', year: 2024, name: 'Azul Gentian', hex: '#17284A', finish: 'Bicapa', priceLiter: 310 },
  { id: 'oem-012', brand: 'Porsche', code: 'Y1', year: 2024, name: 'Amarillo Racing', hex: '#FFD700', finish: 'Bicapa', priceLiter: 290 },
  { id: 'oem-013', brand: 'Porsche', code: 'M7Z', year: 2023, name: 'Verde Python', hex: '#2D5A27', finish: 'Bicapa', priceLiter: 320 },
  { id: 'oem-014', brand: 'Porsche', code: '2T', year: 2024, name: 'Rojo Carmín', hex: '#96172E', finish: 'Perlado', priceLiter: 345 },
  { id: 'oem-015', brand: 'Porsche', code: 'C9X', year: 2023, name: 'Gris Crayon', hex: '#7B7D7E', finish: 'Mate', priceLiter: 280 },

  // Mercedes-Benz
  { id: 'oem-016', brand: 'Mercedes-Benz', code: '149', year: 2024, name: 'Blanco Polar', hex: '#F0EDE8', finish: 'Tricapa', priceLiter: 230 },
  { id: 'oem-017', brand: 'Mercedes-Benz', code: '197', year: 2023, name: 'Negro Obsidiana', hex: '#0E0E10', finish: 'Bicapa', priceLiter: 190 },
  { id: 'oem-018', brand: 'Mercedes-Benz', code: '992', year: 2024, name: 'Gris Selenita', hex: '#7A7F83', finish: 'Bicapa', priceLiter: 205 },
  { id: 'oem-019', brand: 'Mercedes-Benz', code: '896', year: 2023, name: 'Azul Brillante', hex: '#1E3A6D', finish: 'Perlado', priceLiter: 255 },
  { id: 'oem-020', brand: 'Mercedes-Benz', code: '799', year: 2022, name: 'Plata Iridio', hex: '#BDBFC1', finish: 'Bicapa', priceLiter: 185 },

  // Ford
  { id: 'oem-021', brand: 'Ford', code: 'D1', year: 2024, name: 'Rojo Lucid', hex: '#A91B0D', finish: 'Perlado', priceLiter: 175 },
  { id: 'oem-022', brand: 'Ford', code: 'J7', year: 2023, name: 'Azul Atlas', hex: '#1B3A54', finish: 'Bicapa', priceLiter: 165 },
  { id: 'oem-023', brand: 'Ford', code: 'JS', year: 2024, name: 'Gris Carbonizado', hex: '#3C3C3E', finish: 'Bicapa', priceLiter: 160 },
  { id: 'oem-024', brand: 'Ford', code: 'Z1', year: 2023, name: 'Blanco Oxford', hex: '#EDECE8', finish: 'Bicapa', priceLiter: 140 },
  { id: 'oem-025', brand: 'Ford', code: '2B2', year: 2022, name: 'Negro Agate', hex: '#111113', finish: 'Bicapa', priceLiter: 145 },
];

export const quickAccessColors = [
  { label: 'Rojo Candé', hex: '#8B1A1A', code: '3R3' },
  { label: 'Azul Perlado', hex: '#17284A', code: 'M8S' },
  { label: 'Negro Metálico', hex: '#0C0C0E', code: '475' },
  { label: 'Plata Cristal', hex: '#C0C0C6', code: '1J9' },
];

export const finishTypes = [
  {
    id: 'bicapa',
    name: 'Bicapa',
    description: 'Sistema estándar de base + barniz. Profundidad de color excepcional con protección UV de alto rendimiento.',
    tones: [
      { name: 'Plata Lunar', hex: '#C0C0C6' },
      { name: 'Grafito Oscuro', hex: '#3C3C3E' },
      { name: 'Azul Atlántico', hex: '#1B3A54' },
      { name: 'Rojo Intenso', hex: '#8B1A1A' },
    ],
  },
  {
    id: 'tricapa',
    name: 'Tricapa',
    description: 'Base + intermedia perlada + barniz. Cambio de tono según el ángulo de luz con efecto de profundidad tridimensional.',
    tones: [
      { name: 'Blanco Perla', hex: '#F0EDE8' },
      { name: 'Crema Diamante', hex: '#F5F0E1' },
      { name: 'Blanco Glaciar', hex: '#F2F2F0' },
      { name: 'Marfil Cristal', hex: '#FFF8E7' },
    ],
  },
  {
    id: 'perlado',
    name: 'Perlado',
    description: 'Pigmentos de mica que generan un brillo iridiscente con reflejos multicolor. Efecto joya al sol directo.',
    tones: [
      { name: 'Rojo Carmín', hex: '#96172E' },
      { name: 'Azul Zafiro', hex: '#1E3A6D' },
      { name: 'Rojo Lucid', hex: '#A91B0D' },
      { name: 'Verde Esmeralda', hex: '#004D3A' },
    ],
  },
  {
    id: 'mate',
    name: 'Mate',
    description: 'Acabado sin brillo con tacto aterciopelado. Requiere barniz mate específico y cuidado con productos sin cera.',
    tones: [
      { name: 'Gris Brooklyn', hex: '#5A5A5E' },
      { name: 'Negro Profundo', hex: '#0E0E10' },
      { name: 'Gris Crayon', hex: '#7B7D7E' },
      { name: 'Carbón Noctis', hex: '#2A2A2E' },
    ],
  },
];

export const productCategories = [
  'Pinturas',
  'Barnices',
  'Primers & Masillas',
  'Pulitura & Detailing',
  'Abrasivos & Cintas',
  'Herramientas',
];

export const productBrands = [
  'Standox',
  'Axalta',
  '3M',
  "Meguiar's",
  'Mothers',
  'Colad',
  'Norton',
  'Panthers',
  'Reflex',
  'Devcon',
  'Vonixx',
  'Troton',
  'ColorTech',
];

export const productPresentations = [
  '1 L',
  'Galón',
  'Aerosol',
  'Unidad',
];

export const products = [
  // ── Productos Oficiales Publicados en ColorTech ──
  { id: 'prod-ig-01', sku: 'STX-K9050', name: 'Transparente K9050 2K Express', brand: 'Standox', category: 'Barnices', presentation: '1 L', price: 245, inStock: true, description: 'Barniz 2K Express Premium Clear ideal para retoques de secado rápido y excelente nivelación (2:1:10%).', image: '/products/standox-k9050.jpg' },
  { id: 'prod-ig-02', sku: 'STX-K9520', name: 'Transparente VOC-HS K9520', brand: 'Standox', category: 'Barnices', presentation: '1 L', price: 260, inStock: true, description: 'Barniz Standocryl VOC-HS Clear para pinturas generales con excelente DOI y alto porcentaje de sólidos.', image: '/products/standox-k9520.jpg' },
  { id: 'prod-ig-03', sku: 'STX-K9570', name: 'Transparente Platinum K9570', brand: 'Standox', category: 'Barnices', presentation: '1 L', price: 295, inStock: true, description: 'Barniz VHS ultra altos sólidos resistente al rayado con técnica "1 Visit" y brillo intenso (3:1).', image: '/products/standox-k9570.jpg' },
  { id: 'prod-ig-04', sku: 'AXL-90SM', name: '90SM Negro Chasis Semimate', brand: 'Axalta', category: 'Pinturas', presentation: 'Galón', price: 198, inStock: true, description: 'Monocapa de alta resistencia a la corrosión y protección química para chasis, estructuras y herrería (4L).', image: '/products/axalta-90sm.jpg' },
  { id: 'prod-ig-05', sku: 'VNX-KIT5', name: 'Línea Vonixx Detailing', brand: 'Vonixx', category: 'Pulitura & Detailing', presentation: '1 L', price: 145, inStock: true, description: 'Línea completa de cuidado automotriz: Shiny, Restaurax, V-Floc, Prizm e Hidracouro.', image: '/products/vonixx-linea.jpg' },
  { id: 'prod-ig-06', sku: '3M-MOP-TRIO', name: 'Mopas 3M Quick Connect', brand: '3M', category: 'Pulitura & Detailing', presentation: 'Unidad', price: 135, inStock: true, description: 'Trilogía profesional de mopas para pulir (3M05753, 3M05706, 3M05707, 3M05708) de cambio rápido.', image: '/products/3m-mopas.jpg' },
  { id: 'prod-ig-07', sku: '3M-05752', name: 'Adaptador 3M Quick Connect', brand: '3M', category: 'Herramientas', presentation: 'Unidad', price: 88, inStock: true, description: 'Base universal 3M05752 de fijación segura sin vibraciones con cambio rápido de mopas en 5 segundos.', image: '/products/3m-quick-connect.jpg' },
  { id: 'prod-ig-08', sku: 'TRT-GF-01', name: 'Fibra de Vidrio Preparada', brand: 'Troton', category: 'Primers & Masillas', presentation: 'Unidad', price: 64, inStock: true, description: 'Masilla poliéster Inter Troton Glass Fibre reforzada con fibra de vidrio y catalizador incluido.', image: '/products/troton-fibra.jpg' },
  { id: 'prod-ig-09', sku: 'CLD-TL-55', name: 'Cinta de Perfilar Tira Línea', brand: 'Colad', category: 'Abrasivos & Cintas', presentation: 'Unidad', price: 32, inStock: true, description: 'Cinta verde de perfilar de alta precisión Colad (55 mts) disponible en 3mm, 6mm y 9mm.', image: '/products/colad-tiralinea.jpg' },
  { id: 'prod-ig-10', sku: 'CT-CLP-100', name: 'Variedad de Clips y Ganchos', brand: 'ColorTech', category: 'Herramientas', presentation: 'Unidad', price: 45, inStock: true, description: 'Surtido completo de grapas, clips y ganchos automotrices OEM para tapicería, parachoques y molduras.', image: '/products/clips-ganchos.jpg' },

  // ── Inventario Complementario ──
  { id: 'prod-001', sku: 'CT-BC-100', name: 'Pintura Bicapa Automotriz', brand: 'ColorTech', category: 'Pinturas', presentation: '1 L', price: 189, inStock: true, description: 'Base bicapa de alto cubrimiento con pigmentos de molienda fina compatible con fórmulas OEM.', image: null },
  { id: 'prod-002', sku: 'SK-HS-200', name: 'Barniz Alto Sólido 2K', brand: 'Sikkens', category: 'Barnices', presentation: '1 L', price: 245, inStock: true, description: 'Barniz acrílico uretano 2:1 de alta resistencia UV y rayones con nivelación cristalina.', image: null },
  { id: 'prod-003', sku: 'CT-EP-401', name: 'Primer Epóxico Anticorrosivo', brand: 'ColorTech', category: 'Primers & Masillas', presentation: '1 L', price: 165, inStock: true, description: 'Fondo epóxico bicomponente 4:1 con barrera anticorrosiva sobre lámina desnuda.', image: null },
  { id: 'prod-004', sku: 'SY-CR-500', name: 'Pulitura de Corte Rápido Symplex', brand: 'Symplex', category: 'Pulitura & Detailing', presentation: '1 L', price: 98, inStock: true, description: 'Compuesto abrasivo de corte medio-alto sin siliconas para eliminar marcas P1500.', image: null },
  { id: 'prod-005', sku: 'CT-MP-350', name: 'Masilla Poliéster Automotriz', brand: 'ColorTech', category: 'Primers & Masillas', presentation: 'Galón', price: 95, inStock: true, description: 'Masilla de relleno ligero de fácil lijado sin porosidad y secado rápido.', image: null },
  { id: 'prod-006', sku: '3M-LJ-1520', name: 'Lijas al Agua Grano 1500/2000', brand: '3M', category: 'Abrasivos & Cintas', presentation: 'Unidad', price: 24, inStock: true, description: 'Paquete x 10 hojas de carburo de silicio impermeable para matizado y pulido fino.', image: null },
  { id: 'prod-007', sku: '3M-CE-036', name: 'Cinta de Enmascarar Automotriz', brand: '3M', category: 'Abrasivos & Cintas', presentation: 'Unidad', price: 18, inStock: true, description: 'Rollo 36mm de alta temperatura (110 °C) con adhesivo limpio sin residuos.', image: null },
  { id: 'prod-008', sku: 'CT-HV-140', name: 'Pistola de Gravedad HVLP', brand: 'ColorTech', category: 'Herramientas', presentation: 'Unidad', price: 210, inStock: true, description: 'Pistola profesional boquilla 1.3 mm con copa de 600 ml y atomización uniforme.', image: null },
  { id: 'prod-009', sku: 'CT-AR-400', name: 'Aerosol de Retoque OEM', brand: 'ColorTech', category: 'Pinturas', presentation: 'Aerosol', price: 85, inStock: true, description: 'Spray envasado al instante con código OEM exacto y boquilla abanico de precisión.', image: null },

  { id: 'prod-010', sku: 'SK-TC-310', name: 'Base Tricapa Perlada OEM', brand: 'Sikkens', category: 'Pinturas', presentation: '1 L', price: 265, inStock: true, description: 'Sistema tricapa de alta pureza con efecto perla cristalina para tonos blancos y rojos.', image: null },
  { id: 'prod-011', sku: 'CT-MT-220', name: 'Barniz Mate Satinado 2K', brand: 'ColorTech', category: 'Barnices', presentation: '1 L', price: 230, inStock: true, description: 'Acabado mate aterciopelado uniforme de alta resistencia química y UV.', image: null },
  { id: 'prod-012', sku: 'SK-PR-180', name: 'Primer Relleno 2K Gris', brand: 'Sikkens', category: 'Primers & Masillas', presentation: 'Galón', price: 290, inStock: true, description: 'Aparejo de alto espesor con lijado suave en seco o húmedo.', image: null },
  { id: 'prod-013', sku: 'SY-AB-250', name: 'Abrillantador Espejo Ultrafino', brand: 'Symplex', category: 'Pulitura & Detailing', presentation: '1 L', price: 112, inStock: true, description: 'Elimina hologramas en pinturas oscuras dejando reflejo profundo libre de ceras.', image: null },
  { id: 'prod-014', sku: '3M-DS-080', name: 'Discos Abrasivos Hookit P320', brand: '3M', category: 'Abrasivos & Cintas', presentation: 'Unidad', price: 46, inStock: true, description: 'Caja de discos cerámicos de corte rápido y larga duración para lijadora orbital.', image: null },
  { id: 'prod-015', sku: 'CT-RP-110', name: 'Regulador de Presión Digital', brand: 'ColorTech', category: 'Herramientas', presentation: 'Unidad', price: 75, inStock: true, description: 'Manómetro digital de entrada de aire para pistolas HVLP y RP.', image: null },
  { id: 'prod-016', sku: 'CT-CD-415', name: 'Pintura Candy Concentrada', brand: 'ColorTech', category: 'Pinturas', presentation: '1 L', price: 275, inStock: true, description: 'Tinta translúcida de alta saturación para acabados personalizados de exhibición.', image: null },
  { id: 'prod-017', sku: 'SK-BC-900', name: 'Barniz Secado Express 2K', brand: 'Sikkens', category: 'Barnices', presentation: 'Galón', price: 480, inStock: true, description: 'Barniz de curado ultrarrápido al aire para reparaciones parciales de alta rotación.', image: null },
  { id: 'prod-018', sku: 'CT-AP-120', name: 'Promotor de Adherencia Plásticos', brand: 'ColorTech', category: 'Primers & Masillas', presentation: 'Aerosol', price: 42, inStock: true, description: 'Imprimación transparente lista para aplicar sobre defensas PP, TPO y ABS.', image: null },

  { id: 'prod-019', sku: 'SY-CC-300', name: 'Sellador Cerámico SiO2 Spray', brand: 'Symplex', category: 'Pulitura & Detailing', presentation: 'Aerosol', price: 54, inStock: true, description: 'Protección hidrofóbica instantánea con brillo vítreo para carrocerías recién pintadas.', image: null },
  { id: 'prod-020', sku: '3M-PF-018', name: 'Cinta Perfiladora Fina 6mm', brand: '3M', category: 'Abrasivos & Cintas', presentation: 'Unidad', price: 22, inStock: true, description: 'Cinta vinílica flexible para líneas de corte limpio en diseños bitono y molduras.', image: null },
  { id: 'prod-021', sku: 'CT-LJ-600', name: 'Lijadora Orbital Neumática 6"', brand: 'ColorTech', category: 'Herramientas', presentation: 'Unidad', price: 195, inStock: true, description: 'Órbita de 5 mm balanceada de baja vibración con extracción central de polvo.', image: null },
  { id: 'prod-022', sku: 'CT-BL-070', name: 'Pintura Monocapa Poliuretano', brand: 'ColorTech', category: 'Pinturas', presentation: 'Galón', price: 340, inStock: true, description: 'Esmalte poliuretano 2K de brillo directo para flotillas y vehículos comerciales.', image: null },
  { id: 'prod-023', sku: 'SK-UV-150', name: 'Barniz en Aerosol 2K Activado', brand: 'Sikkens', category: 'Barnices', presentation: 'Aerosol', price: 58, inStock: true, description: 'Barniz bicomponente en spray con cápsula catalizadora interna de alta dureza.', image: null },
  { id: 'prod-024', sku: 'SY-PD-065', name: 'Pomo de Lana Cordero 6"', brand: 'Symplex', category: 'Pulitura & Detailing', presentation: 'Unidad', price: 32, inStock: true, description: 'Boina de corte pesado para pulidora rotativa con respaldo velcro reforzado.', image: null },
  { id: 'prod-025', sku: 'CT-WS-105', name: 'Imprimación Wash Primer Ácido', brand: 'ColorTech', category: 'Primers & Masillas', presentation: '1 L', price: 138, inStock: true, description: 'Pasivador anticorrosivo para aluminio, acero galvanizado y lámina nueva.', image: null },
  { id: 'prod-026', sku: '3M-TN-400', name: 'Paños Atrapapolvo Tack Cloth', brand: '3M', category: 'Abrasivos & Cintas', presentation: 'Unidad', price: 15, inStock: true, description: 'Set x 5 paños antiestáticos impregnados para limpieza previa a la aplicación.', image: null },
  { id: 'prod-027', sku: 'CT-MX-012', name: 'Vasos Medidores Graduados 600ml', brand: 'ColorTech', category: 'Herramientas', presentation: 'Unidad', price: 28, inStock: true, description: 'Pack x 10 vasos transparentes con escalas de dilución 2:1, 3:1 y 4:1.', image: null },
];

export const brands = [...new Set(oemColors.map(c => c.brand))];
export const years  = [...new Set(oemColors.map(c => c.year))].sort((a, b) => b - a);
