function createProduct(sku, name, category, stock, featured = false) {
  return {
    id: sku,
    sku,
    name,
    category,
    description: '',
    price: null,
    stock,
    image: null,
    featured,
    active: true
  }
}

export const products = [

  // =========================
  // PERFUMERÍA
  // =========================

  createProduct('PER-001', "Victoria's Secret Body Splash", 'perfumeria', 15, true),
  createProduct('PER-002', "Victoria's Secret Crema", 'perfumeria', 2, true),
  createProduct('PER-003', 'Saphirus en lata', 'perfumeria', 1),
  createProduct('PER-004', 'Saphirus en plástico', 'perfumeria', 5),
  createProduct('PER-005', 'Perfumador', 'perfumeria', 1),
  createProduct('PER-006', 'Caja de sahumerios', 'perfumeria', 1),

  // =========================
  // TECNOLOGÍA
  // =========================

  createProduct('TEC-001', 'Cargador completo para iPhone 16 Pro', 'tecnologia', 2),
  createProduct('TEC-002', 'Cable USB-C', 'tecnologia', 6),
  createProduct('TEC-003', 'Auriculares Samsung', 'tecnologia', 3),
  createProduct('TEC-004', 'Auriculares TWIUS', 'tecnologia', 1),
  createProduct('TEC-005', 'Auriculares EarPods', 'tecnologia', 1),
  createProduct('TEC-006', 'Auriculares Studio Pro', 'tecnologia', 1),
  createProduct('TEC-007', 'Auriculares P47', 'tecnologia', 1),
  createProduct('TEC-008', 'Micrófono K9', 'tecnologia', 1, true),
  createProduct('TEC-009', 'Caja de pantalla de celular', 'tecnologia', 1),
  createProduct('TEC-010', 'Cabezal USB-C 45W', 'tecnologia', 4),
  createProduct('TEC-011', 'Cable Lightning', 'tecnologia', 4),
  createProduct('TEC-012', 'Auriculares A6S', 'tecnologia', 4, true),
  createProduct('TEC-013', 'Parlante Go 3', 'tecnologia', 3, true),
  createProduct('TEC-014', 'Auriculares Studio Pro alternativos', 'tecnologia', 1),

  // =========================
  // BELLEZA
  // =========================

  createProduct('BEL-001', 'Caja de maquillaje', 'belleza', 3, true),
  createProduct('BEL-002', 'Depiladora', 'belleza', 1),
  createProduct('BEL-003', 'Depilador de mano', 'belleza', 1),
  createProduct('BEL-004', 'Crema Karseell', 'belleza', 3, true),
  createProduct('BEL-005', 'Cleaning Brush', 'belleza', 1),
  createProduct('BEL-006', 'Jabón', 'belleza', 1),
  createProduct('BEL-007', 'Mascarillas', 'belleza', 1),
  createProduct('BEL-008', 'Producto para puntos negros', 'belleza', 1),
  createProduct('BEL-009', 'Labial', 'belleza', 1),
  createProduct('BEL-010', 'Libro de pestañas', 'belleza', 6, true),
  createProduct('BEL-011', 'Kit completo de pestañas', 'belleza', 2, true),

  // =========================
  // ACCESORIOS
  // =========================

  createProduct('ACC-001', 'Broches de flor', 'accesorios', 3),
  createProduct('ACC-002', 'Gomitas para peinados', 'accesorios', 11),
  createProduct('ACC-003', 'Caja de aritos', 'accesorios', 5),
  createProduct('ACC-004', 'Caja de piercing', 'accesorios', 2),
  createProduct('ACC-005', 'Peine', 'accesorios', 1),

  // =========================
  // HOGAR Y LIFESTYLE
  // =========================

  createProduct('HOG-001', 'Mate', 'hogar', 1),
  createProduct('HOG-002', 'Vaso para café', 'hogar', 2),
  createProduct('HOG-003', 'Ventilador', 'hogar', 2),
  createProduct('HOG-004', 'Pega globo', 'hogar', 3),
  createProduct('HOG-005', 'Lámpara bola de cristal', 'hogar', 1, true),
  createProduct('HOG-006', 'Paquete de palitos', 'hogar', 2),
  createProduct('HOG-007', 'Ventilador de mano', 'hogar', 3, true)
]
