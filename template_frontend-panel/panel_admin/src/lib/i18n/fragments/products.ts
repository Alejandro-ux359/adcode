/**
 * Fragmento de traducciones de la feature `products`.
 * Las claves las consumen `src/features/products/**` vía `t('products.*')`.
 * Los valores pueden incluir marcadores `{param}` que se interpolan con
 * `tWith()` desde `product-utils.ts`.
 */

export const productsEs: Record<string, string> = {
  // Encabezado de página
  'products.page.title': 'Productos',
  'products.page.subtitle':
    'Administra el catálogo de tu tienda de forma simple y rápida.',
  'products.page.heroImageAlt': 'Bolsas de compra azul y blanca',

  // Acciones comunes
  'products.action.addProduct': 'Agregar producto',
  'products.action.publish': 'Publicar',
  'products.action.hide': 'Ocultar',
  'products.action.delete': 'Eliminar',
  'products.action.cancel': 'Cancelar',
  'products.action.close': 'Cerrar',

  // Barra de selección multiple
  'products.selection.one': '{count} producto seleccionado',
  'products.selection.many': '{count} productos seleccionados',

  // Estados vacíos
  'products.empty.noResults': 'Sin resultados',
  'products.empty.noProducts': 'Todavía no hay productos',
  'products.empty.noResultsHint': 'Prueba ajustar la búsqueda o los filtros.',
  'products.empty.noProductsHint':
    'Usa el botón "Agregar producto" para crear el primero.',

  // Diálogo de confirmación de eliminación
  'products.delete.title': 'Eliminar producto',
  'products.delete.titleBulk': 'Eliminar {count} productos',
  'products.delete.confirmPrefix': '¿Seguro que quieres eliminar',
  'products.delete.confirmSuffix': '? Esta acción no se puede deshacer.',
  'products.delete.bulkName': '{count} productos',

  // Tabla de productos
  'products.table.selectAll': 'Seleccionar todos los productos',
  'products.table.selectOne': 'Seleccionar {name}',
  'products.table.product': 'Producto',
  'products.table.stock': 'Stock',
  'products.table.price': 'Precio',
  'products.table.status': 'Estado',
  'products.table.updated': 'Actualización',
  'products.table.actions': 'Acciones',
  'products.table.empty': 'No hay productos para mostrar.',
  'products.table.view': 'Ver {name}',
  'products.table.edit': 'Editar {name}',
  'products.table.delete': 'Eliminar {name}',
  'products.table.showing':
    'Mostrando {from} – {to} de {total} productos',
  'products.table.show': 'Mostrar',
  'products.table.perPage': 'por página',
  'products.table.rowsPerPage': 'Filas por página',

  // Barra de herramientas (búsqueda, filtros, orden)
  'products.toolbar.searchPlaceholder': 'Buscar productos...',
  'products.toolbar.filterByStatus': 'Filtrar por estado',
  'products.toolbar.filterByCategory': 'Filtrar por tipo de producto',
  'products.toolbar.allStatuses': 'Todos los estados',
  'products.toolbar.allCategories': 'Todos los tipos',
  'products.toolbar.filters': 'Filtros',
  'products.toolbar.sortBy': 'Ordenar por',
  'products.toolbar.sortAria': 'Ordenar productos',
  'products.toolbar.onlyLowStock': 'Solo productos con stock bajo',
  'products.toolbar.lowStockLabel': 'Solo stock bajo (≤ {threshold})',
  'products.toolbar.clearFilters': 'Limpiar filtros',

  // Opciones de orden
  'products.sort.recent': 'Más recientes',
  'products.sort.nameAsc': 'Nombre (A-Z)',
  'products.sort.nameDesc': 'Nombre (Z-A)',
  'products.sort.priceAsc': 'Precio: menor a mayor',
  'products.sort.priceDesc': 'Precio: mayor a menor',
  'products.sort.stockAsc': 'Stock: menor a mayor',
  'products.sort.stockDesc': 'Stock: mayor a menor',

  // Etiquetas de estado
  'products.status.published': 'Publicado',
  'products.status.hidden': 'Oculto',

  // Etiquetas de categoría
  'products.category.calzado': 'Calzado',
  'products.category.ropa': 'Ropa',
  'products.category.accesorios': 'Accesorios',
  'products.category.bolsos': 'Bolsos',

  // Etiquetas de miniaturas
  'products.thumb.sneaker': 'Zapatilla',
  'products.thumb.tshirt': 'Camiseta',
  'products.thumb.cap': 'Gorra',
  'products.thumb.backpack': 'Mochila',
  'products.thumb.sunglasses': 'Gafas de sol',

  // Tarjetas de estadísticas
  'products.stats.total': 'Productos totales',
  'products.stats.active': 'Activos',
  'products.stats.hidden': 'Ocultos',

  // Diálogo de detalle
  'products.detail.title': 'Detalle del producto',
  'products.detail.description': 'Información registrada del producto.',
  'products.detail.lastUpdate': 'Última actualización',
  'products.detail.secondaryImages': 'Subimágenes',
  'products.detail.secondaryImageAlt': 'Subimagen {n}',

  // Formulario de producto
  'products.form.editTitle': 'Editar producto',
  'products.form.addDescription':
    'Completa los datos para agregar un nuevo producto al catálogo.',
  'products.form.editDescription':
    'Actualiza la información del producto y guarda los cambios.',
  'products.form.saveChanges': 'Guardar cambios',
  'products.form.name': 'Nombre',
  'products.form.namePlaceholder': 'Ej. Zapatillas Urbanas',
  'products.form.descriptionShort': 'Descripción corta',
  'products.form.descriptionShortPlaceholder':
    'Describe el producto brevemente',
  'products.form.descriptionLong': 'Descripción larga',
  'products.form.descriptionLongPlaceholder':
    'Describe el producto con más detalle',
  'products.form.image': 'Imagen del producto',
  'products.form.imagePreviewAlt': 'Vista previa del producto',
  'products.form.uploadImage': 'Subir imagen',
  'products.form.changeImage': 'Cambiar imagen',
  'products.form.processing': 'Procesando...',
  'products.form.remove': 'Quitar',
  'products.form.imageHint':
    'PNG, JPG o WebP (máx. 5 MB). Si no subís una imagen se usa el ícono de respaldo.',
  'products.form.secondaryImages': 'Imágenes secundarias',
  'products.form.addSecondaryImages': 'Agregar imágenes secundarias',
  'products.form.secondaryImageAlt': 'Imagen secundaria {n}',
  'products.form.removeSecondaryImage': 'Quitar imagen secundaria {n}',
  'products.form.secondaryHint': 'PNG, JPG o WebP (máx. 5 MB cada una).',
  'products.form.price': 'Precio (CUP)',
  'products.form.stock': 'Stock',
  'products.form.category': 'Categoría',
  'products.form.status': 'Estado',

  // Mensajes de validación del formulario
  'products.form.error.nameMin':
    'El nombre debe tener al menos 2 caracteres.',
  'products.form.error.descriptionShortMin':
    'La descripción corta debe tener al menos 2 caracteres.',
  'products.form.error.descriptionShortMax':
    'La descripción corta no puede superar los 100 caracteres.',
  'products.form.error.descriptionLongMin':
    'La descripción larga debe tener al menos 2 caracteres.',
  'products.form.error.priceInvalid': 'Ingresa un precio válido.',
  'products.form.error.priceNegative': 'El precio no puede ser negativo.',
  'products.form.error.stockInvalid': 'Ingresa un stock válido.',
  'products.form.error.stockInteger': 'El stock debe ser un número entero.',
  'products.form.error.stockNegative': 'El stock no puede ser negativo.',
  'products.form.error.invalidImage':
    'Selecciona un archivo de imagen válido.',
  'products.form.error.imageTooLarge': 'La imagen no puede superar 5 MB.',
  'products.form.error.imageProcessFailed':
    'No se pudo procesar la imagen.',
  'products.form.error.secondaryLimitReached':
    'Ya alcanzaste el máximo de 6 imágenes secundarias por producto.',
  'products.form.error.imagesOnly': 'Selecciona solo archivos de imagen.',
  'products.form.error.secondaryImageTooLarge':
    'Cada imagen no puede superar 5 MB.',
  'products.form.error.secondaryProcessFailed':
    'No se pudo procesar una imagen secundaria.',
  'products.form.error.secondaryMaxReached':
    'Se alcanzó el máximo de 6 imágenes secundarias por producto.',

  // Abreviaturas de meses (formato de fecha)
  'products.month.jan': 'ene',
  'products.month.feb': 'feb',
  'products.month.mar': 'mar',
  'products.month.abr': 'abr',
  'products.month.may': 'may',
  'products.month.jun': 'jun',
  'products.month.jul': 'jul',
  'products.month.ago': 'ago',
  'products.month.sep': 'sep',
  'products.month.oct': 'oct',
  'products.month.nov': 'nov',
  'products.month.dic': 'dic',
}

export const productsEn: Record<string, string> = {
  // Page header
  'products.page.title': 'Products',
  'products.page.subtitle':
    'Manage your store catalog simply and quickly.',
  'products.page.heroImageAlt': 'Blue and white shopping bags',

  // Common actions
  'products.action.addProduct': 'Add product',
  'products.action.publish': 'Publish',
  'products.action.hide': 'Hide',
  'products.action.delete': 'Delete',
  'products.action.cancel': 'Cancel',
  'products.action.close': 'Close',

  // Bulk selection bar
  'products.selection.one': '{count} product selected',
  'products.selection.many': '{count} products selected',

  // Empty states
  'products.empty.noResults': 'No results',
  'products.empty.noProducts': 'No products yet',
  'products.empty.noResultsHint': 'Try adjusting the search or the filters.',
  'products.empty.noProductsHint':
    'Use the "Add product" button to create the first one.',

  // Delete confirmation dialog
  'products.delete.title': 'Delete product',
  'products.delete.titleBulk': 'Delete {count} products',
  'products.delete.confirmPrefix': 'Are you sure you want to delete',
  'products.delete.confirmSuffix': '? This action cannot be undone.',
  'products.delete.bulkName': '{count} products',

  // Products table
  'products.table.selectAll': 'Select all products',
  'products.table.selectOne': 'Select {name}',
  'products.table.product': 'Product',
  'products.table.stock': 'Stock',
  'products.table.price': 'Price',
  'products.table.status': 'Status',
  'products.table.updated': 'Updated',
  'products.table.actions': 'Actions',
  'products.table.empty': 'There are no products to display.',
  'products.table.view': 'View {name}',
  'products.table.edit': 'Edit {name}',
  'products.table.delete': 'Delete {name}',
  'products.table.showing': 'Showing {from} – {to} of {total} products',
  'products.table.show': 'Show',
  'products.table.perPage': 'per page',
  'products.table.rowsPerPage': 'Rows per page',

  // Toolbar (search, filters, sort)
  'products.toolbar.searchPlaceholder': 'Search products...',
  'products.toolbar.filterByStatus': 'Filter by status',
  'products.toolbar.filterByCategory': 'Filter by product type',
  'products.toolbar.allStatuses': 'All statuses',
  'products.toolbar.allCategories': 'All types',
  'products.toolbar.filters': 'Filters',
  'products.toolbar.sortBy': 'Sort by',
  'products.toolbar.sortAria': 'Sort products',
  'products.toolbar.onlyLowStock': 'Only products with low stock',
  'products.toolbar.lowStockLabel': 'Low stock only (≤ {threshold})',
  'products.toolbar.clearFilters': 'Clear filters',

  // Sort options
  'products.sort.recent': 'Most recent',
  'products.sort.nameAsc': 'Name (A-Z)',
  'products.sort.nameDesc': 'Name (Z-A)',
  'products.sort.priceAsc': 'Price: low to high',
  'products.sort.priceDesc': 'Price: high to low',
  'products.sort.stockAsc': 'Stock: low to high',
  'products.sort.stockDesc': 'Stock: high to low',

  // Status labels
  'products.status.published': 'Published',
  'products.status.hidden': 'Hidden',

  // Category labels
  'products.category.calzado': 'Footwear',
  'products.category.ropa': 'Clothing',
  'products.category.accesorios': 'Accessories',
  'products.category.bolsos': 'Bags',

  // Thumbnail labels
  'products.thumb.sneaker': 'Sneaker',
  'products.thumb.tshirt': 'T-shirt',
  'products.thumb.cap': 'Cap',
  'products.thumb.backpack': 'Backpack',
  'products.thumb.sunglasses': 'Sunglasses',

  // Stat cards
  'products.stats.total': 'Total products',
  'products.stats.active': 'Active',
  'products.stats.hidden': 'Hidden',

  // Detail dialog
  'products.detail.title': 'Product details',
  'products.detail.description': 'Product information on record.',
  'products.detail.lastUpdate': 'Last updated',
  'products.detail.secondaryImages': 'Sub-images',
  'products.detail.secondaryImageAlt': 'Sub-image {n}',

  // Product form
  'products.form.editTitle': 'Edit product',
  'products.form.addDescription':
    'Fill in the details to add a new product to the catalog.',
  'products.form.editDescription':
    'Update the product information and save the changes.',
  'products.form.saveChanges': 'Save changes',
  'products.form.name': 'Name',
  'products.form.namePlaceholder': 'e.g. Urban Sneakers',
  'products.form.descriptionShort': 'Short description',
  'products.form.descriptionShortPlaceholder':
    'Describe the product briefly',
  'products.form.descriptionLong': 'Long description',
  'products.form.descriptionLongPlaceholder':
    'Describe the product in more detail',
  'products.form.image': 'Product image',
  'products.form.imagePreviewAlt': 'Product preview',
  'products.form.uploadImage': 'Upload image',
  'products.form.changeImage': 'Change image',
  'products.form.processing': 'Processing...',
  'products.form.remove': 'Remove',
  'products.form.imageHint':
    "PNG, JPG or WebP (max. 5 MB). If you don't upload an image, the fallback icon is used.",
  'products.form.secondaryImages': 'Secondary images',
  'products.form.addSecondaryImages': 'Add secondary images',
  'products.form.secondaryImageAlt': 'Secondary image {n}',
  'products.form.removeSecondaryImage': 'Remove secondary image {n}',
  'products.form.secondaryHint': 'PNG, JPG or WebP (max. 5 MB each).',
  'products.form.price': 'Price (CUP)',
  'products.form.stock': 'Stock',
  'products.form.category': 'Category',
  'products.form.status': 'Status',

  // Form validation messages
  'products.form.error.nameMin': 'The name must be at least 2 characters.',
  'products.form.error.descriptionShortMin':
    'The short description must be at least 2 characters.',
  'products.form.error.descriptionShortMax':
    'The short description cannot exceed 100 characters.',
  'products.form.error.descriptionLongMin':
    'The long description must be at least 2 characters.',
  'products.form.error.priceInvalid': 'Enter a valid price.',
  'products.form.error.priceNegative': 'The price cannot be negative.',
  'products.form.error.stockInvalid': 'Enter a valid stock.',
  'products.form.error.stockInteger': 'Stock must be an integer.',
  'products.form.error.stockNegative': 'Stock cannot be negative.',
  'products.form.error.invalidImage': 'Select a valid image file.',
  'products.form.error.imageTooLarge': 'The image cannot exceed 5 MB.',
  'products.form.error.imageProcessFailed':
    'The image could not be processed.',
  'products.form.error.secondaryLimitReached':
    'You have reached the maximum of 6 secondary images per product.',
  'products.form.error.imagesOnly': 'Select image files only.',
  'products.form.error.secondaryImageTooLarge':
    'Each image cannot exceed 5 MB.',
  'products.form.error.secondaryProcessFailed':
    'A secondary image could not be processed.',
  'products.form.error.secondaryMaxReached':
    'The maximum of 6 secondary images per product has been reached.',

  // Month abbreviations (date format)
  'products.month.jan': 'Jan',
  'products.month.feb': 'Feb',
  'products.month.mar': 'Mar',
  'products.month.abr': 'Apr',
  'products.month.may': 'May',
  'products.month.jun': 'Jun',
  'products.month.jul': 'Jul',
  'products.month.ago': 'Aug',
  'products.month.sep': 'Sep',
  'products.month.oct': 'Oct',
  'products.month.nov': 'Nov',
  'products.month.dic': 'Dec',
}