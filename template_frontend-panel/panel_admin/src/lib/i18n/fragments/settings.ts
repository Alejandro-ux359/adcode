/**
 * Traducciones de la pantalla de Configuración (src/features/settings).
 *
 * Todas las claves usan el prefijo `settings.` y se resuelven en momento de
 * renderizado con `t()` desde '@/lib/i18n'. Los nombres de los idiomas se
 * muestran en su forma endónima (convención estándar de selectores de idioma,
 * igual que `languageLabel` en el módulo global).
 */
export const settingsEs: Record<string, string> = {
  // Página: héroe, pestañas y botón principal
  'settings.hero.title': 'Configuración',
  'settings.hero.subtitle':
    'Ajusta los parámetros de tu tienda para un mejor funcionamiento.',
  'settings.hero.imageAlt': 'Engranajes de configuración',
  'settings.tabs.general': 'General',
  'settings.tabs.store': 'Tienda',
  'settings.save': 'Guardar configuración',
  // Acciones comunes
  'settings.action.cancel': 'Cancelar',
  'settings.action.close': 'Cerrar',
  'settings.action.edit': 'Editar',
  'settings.action.delete': 'Eliminar',
  'settings.action.saveChanges': 'Guardar cambios',
  'settings.deleteConfirm.title': 'Confirmar eliminación',
  'settings.deleteConfirm.message':
    '¿Estás seguro de que deseas eliminar este elemento?',
  // Campos compartidos (tablas y modales)
  'settings.field.name': 'Nombre',
  'settings.field.isoCode': 'Código ISO',
  'settings.field.symbol': 'Símbolo',
  'settings.field.position': 'Posición',
  'settings.field.actions': 'Acciones',
  // Información de la tienda
  'settings.storeInfo.title': 'Información de la tienda',
  'settings.storeInfo.subtitle':
    'Define el nombre y la descripción de tu tienda.',
  'settings.storeInfo.nameLabel': 'Nombre de la tienda',
  'settings.storeInfo.descriptionLabel': 'Descripción corta',
  'settings.storeInfo.changeLogo': 'Cambiar logo',
  // Opciones generales
  'settings.general.title': 'Opciones generales',
  'settings.general.subtitle':
    'Configura el comportamiento general de tu tienda.',
  'settings.general.currency': 'Moneda principal',
  'settings.general.language': 'Idioma del panel',
  'settings.general.symbolPosition': 'Posición del símbolo',
  'settings.general.maintenance': 'Modo de mantenimiento',
  'settings.general.maintenanceHelper':
    'Activa el modo mantenimiento para mostrar un mensaje temporal a tus visitantes.',
  'settings.general.notice': 'Tu tienda estará visible normalmente.',
  // Opciones de moneda
  'settings.currency.usd': 'USD - Dólar estadounidense',
  'settings.currency.eur': 'EUR - Euro',
  'settings.currency.cup': 'CUP - Peso cubano',
  'settings.currency.mxn': 'MXN - Peso mexicano',
  // Opciones de idioma (endónimas)
  'settings.language.es': 'Español',
  'settings.language.en': 'English',
  'settings.language.pt': 'Portugués',
  // Posición del símbolo
  'settings.position.before': 'Antes del valor',
  'settings.position.after': 'Después del valor',
  // Redes sociales
  'settings.social.title': 'Redes sociales',
  'settings.social.subtitle':
    'Añade tus redes sociales para que tus clientes te sigan.',
  'settings.social.facebook': 'Facebook',
  'settings.social.whatsapp': 'WhatsApp',
  'settings.social.youtube': 'YouTube',
  'settings.social.tiktok': 'TikTok',
  'settings.social.facebookPlaceholder':
    'https://facebook.com/tuempresa',
  'settings.social.whatsappPlaceholder': '+53 XXXX XXXX',
  'settings.social.youtubePlaceholder':
    'https://youtube.com/@tuempresa',
  'settings.social.tiktokPlaceholder':
    'https://tiktok.com/@tuempresa',
  // Monedas personalizadas
  'settings.currencies.title': 'Monedas personalizadas',
  'settings.currencies.add': 'Agregar moneda',
  'settings.currencyModal.editTitle': 'Editar moneda',
  'settings.currencyModal.namePlaceholder': 'Ej. Euro',
  'settings.currencyModal.save': 'Guardar moneda',
  // Categorías principales
  'settings.categories.title': 'Categorías principales',
  'settings.categories.add': 'Agregar categoría',
  'settings.categoryModal.editTitle': 'Editar categoría',
  'settings.categoryModal.nameLabel': 'Nombre de la categoría',
  'settings.categoryModal.namePlaceholder': 'Ej. Electrónica',
  'settings.categoryModal.save': 'Guardar categoría',
  // Comportamiento del catálogo
  'settings.catalog.title': 'Comportamiento del catálogo',
  'settings.catalog.subtitle':
    'Configura cómo se muestran los productos en tu tienda.',
  'settings.catalog.showPrice.title': 'Mostrar precio',
  'settings.catalog.showPrice.description':
    'Muestra el precio de los productos.',
  'settings.catalog.showAvailability.title': 'Mostrar disponibilidad',
  'settings.catalog.showAvailability.description':
    'Indica si un producto está disponible.',
  'settings.catalog.showOutOfStock.title': 'Mostrar productos agotados',
  'settings.catalog.showOutOfStock.description':
    'También muestra los productos sin stock.',
  'settings.catalog.allowSearch.title': 'Permitir búsqueda de productos',
  'settings.catalog.allowSearch.description':
    'Tus clientes podrán buscar productos.',
  'settings.catalog.allowCategoryFilter.title':
    'Permitir filtrar por categorías',
  'settings.catalog.allowCategoryFilter.description':
    'Facilita la búsqueda por categorías.',
  // Experiencia de compra
  'settings.purchase.title': 'Experiencia de compra',
  'settings.purchase.subtitle':
    'Define cómo interactúan tus clientes con tu tienda.',
  'settings.purchase.buyButtonText': 'Texto del botón de compra',
  'settings.purchase.openInNewTab.title':
    'Abrir WhatsApp en nueva pestaña',
  'settings.purchase.openInNewTab.description':
    'Abre WhatsApp en una pestaña separada.',
  'settings.purchase.enableCart.title': 'Habilitar carrito de compras',
  'settings.purchase.enableCart.description':
    'Permite que los clientes agreguen varios productos al carrito.',
  'settings.purchase.allowWhatsappQuery.title':
    'Permitir consulta por WhatsApp',
  'settings.purchase.allowWhatsappQuery.description':
    'Tus clientes podrán consultar productos desde la tienda.',
  'settings.purchase.allowCartWhatsapp.title':
    'Permitir enviar carrito por WhatsApp',
  'settings.purchase.allowCartWhatsapp.description':
    'Envía todos los productos del carrito por WhatsApp.',
  // Organización del catálogo
  'settings.organization.title': 'Organización del catálogo',
  'settings.organization.subtitle':
    'Controla el orden y la presentación de tus productos.',
  'settings.organization.productsPerPage': 'Productos por página',
  'settings.organization.sortOrder': 'Orden predeterminado',
  'settings.organization.maxFeatured': 'Cantidad máxima de destacados',
  'settings.organization.maxFeaturedHelper':
    'Número de productos destacados en la página principal.',
  'settings.organization.sort.recent': 'Más recientes',
  'settings.organization.sort.nameAsc': 'Nombre (A-Z)',
  'settings.organization.sort.nameDesc': 'Nombre (Z-A)',
  'settings.organization.sort.priceAsc': 'Precio: menor a mayor',
  'settings.organization.sort.priceDesc': 'Precio: mayor a menor',
  'settings.organization.showFeaturedFirst.title':
    'Mostrar destacados primero',
  'settings.organization.showFeaturedFirst.description':
    'Muestra los productos destacados en la parte superior.',
}

export const settingsEn: Record<string, string> = {
  // Página: héroe, pestañas y botón principal
  'settings.hero.title': 'Settings',
  'settings.hero.subtitle':
    'Adjust your store settings for optimal performance.',
  'settings.hero.imageAlt': 'Configuration gears',
  'settings.tabs.general': 'General',
  'settings.tabs.store': 'Store',
  'settings.save': 'Save settings',
  // Acciones comunes
  'settings.action.cancel': 'Cancel',
  'settings.action.close': 'Close',
  'settings.action.edit': 'Edit',
  'settings.action.delete': 'Delete',
  'settings.action.saveChanges': 'Save changes',
  'settings.deleteConfirm.title': 'Confirm deletion',
  'settings.deleteConfirm.message':
    'Are you sure you want to delete this item?',
  // Campos compartidos (tablas y modales)
  'settings.field.name': 'Name',
  'settings.field.isoCode': 'ISO code',
  'settings.field.symbol': 'Symbol',
  'settings.field.position': 'Position',
  'settings.field.actions': 'Actions',
  // Información de la tienda
  'settings.storeInfo.title': 'Store information',
  'settings.storeInfo.subtitle': 'Define your store name and description.',
  'settings.storeInfo.nameLabel': 'Store name',
  'settings.storeInfo.descriptionLabel': 'Short description',
  'settings.storeInfo.changeLogo': 'Change logo',
  // Opciones generales
  'settings.general.title': 'General options',
  'settings.general.subtitle': 'Configure your store general behavior.',
  'settings.general.currency': 'Primary currency',
  'settings.general.language': 'Panel language',
  'settings.general.symbolPosition': 'Symbol position',
  'settings.general.maintenance': 'Maintenance mode',
  'settings.general.maintenanceHelper':
    'Enable maintenance mode to show a temporary message to your visitors.',
  'settings.general.notice': 'Your store will be visible normally.',
  // Opciones de moneda
  'settings.currency.usd': 'USD - US Dollar',
  'settings.currency.eur': 'EUR - Euro',
  'settings.currency.cup': 'CUP - Cuban Peso',
  'settings.currency.mxn': 'MXN - Mexican Peso',
  // Opciones de idioma (endónimas)
  'settings.language.es': 'Español',
  'settings.language.en': 'English',
  'settings.language.pt': 'Português',
  // Posición del símbolo
  'settings.position.before': 'Before the value',
  'settings.position.after': 'After the value',
  // Redes sociales
  'settings.social.title': 'Social media',
  'settings.social.subtitle':
    'Add your social media so your customers can follow you.',
  'settings.social.facebook': 'Facebook',
  'settings.social.whatsapp': 'WhatsApp',
  'settings.social.youtube': 'YouTube',
  'settings.social.tiktok': 'TikTok',
  'settings.social.facebookPlaceholder':
    'https://facebook.com/yourcompany',
  'settings.social.whatsappPlaceholder': '+53 XXXX XXXX',
  'settings.social.youtubePlaceholder':
    'https://youtube.com/@yourcompany',
  'settings.social.tiktokPlaceholder':
    'https://tiktok.com/@yourcompany',
  // Monedas personalizadas
  'settings.currencies.title': 'Custom currencies',
  'settings.currencies.add': 'Add currency',
  'settings.currencyModal.editTitle': 'Edit currency',
  'settings.currencyModal.namePlaceholder': 'e.g. Euro',
  'settings.currencyModal.save': 'Save currency',
  // Categorías principales
  'settings.categories.title': 'Main categories',
  'settings.categories.add': 'Add category',
  'settings.categoryModal.editTitle': 'Edit category',
  'settings.categoryModal.nameLabel': 'Category name',
  'settings.categoryModal.namePlaceholder': 'e.g. Electronics',
  'settings.categoryModal.save': 'Save category',
  // Comportamiento del catálogo
  'settings.catalog.title': 'Catalog behavior',
  'settings.catalog.subtitle':
    'Configure how products are displayed in your store.',
  'settings.catalog.showPrice.title': 'Show price',
  'settings.catalog.showPrice.description': 'Shows product prices.',
  'settings.catalog.showAvailability.title': 'Show availability',
  'settings.catalog.showAvailability.description':
    'Indicates whether a product is available.',
  'settings.catalog.showOutOfStock.title': 'Show out-of-stock products',
  'settings.catalog.showOutOfStock.description':
    'Also shows products that are out of stock.',
  'settings.catalog.allowSearch.title': 'Allow product search',
  'settings.catalog.allowSearch.description':
    'Your customers will be able to search products.',
  'settings.catalog.allowCategoryFilter.title':
    'Allow filtering by categories',
  'settings.catalog.allowCategoryFilter.description':
    'Makes searching by categories easier.',
  // Experiencia de compra
  'settings.purchase.title': 'Purchase experience',
  'settings.purchase.subtitle':
    'Define how your customers interact with your store.',
  'settings.purchase.buyButtonText': 'Buy button text',
  'settings.purchase.openInNewTab.title': 'Open WhatsApp in a new tab',
  'settings.purchase.openInNewTab.description':
    'Opens WhatsApp in a separate tab.',
  'settings.purchase.enableCart.title': 'Enable shopping cart',
  'settings.purchase.enableCart.description':
    'Lets customers add multiple products to the cart.',
  'settings.purchase.allowWhatsappQuery.title': 'Allow WhatsApp inquiries',
  'settings.purchase.allowWhatsappQuery.description':
    'Your customers can inquire about products from the store.',
  'settings.purchase.allowCartWhatsapp.title':
    'Allow sending the cart via WhatsApp',
  'settings.purchase.allowCartWhatsapp.description':
    'Sends all the cart products via WhatsApp.',
  // Organización del catálogo
  'settings.organization.title': 'Catalog organization',
  'settings.organization.subtitle':
    'Control the order and presentation of your products.',
  'settings.organization.productsPerPage': 'Products per page',
  'settings.organization.sortOrder': 'Default order',
  'settings.organization.maxFeatured': 'Maximum featured items',
  'settings.organization.maxFeaturedHelper':
    'Number of featured products on the home page.',
  'settings.organization.sort.recent': 'Most recent',
  'settings.organization.sort.nameAsc': 'Name (A-Z)',
  'settings.organization.sort.nameDesc': 'Name (Z-A)',
  'settings.organization.sort.priceAsc': 'Price: low to high',
  'settings.organization.sort.priceDesc': 'Price: high to low',
  'settings.organization.showFeaturedFirst.title': 'Show featured first',
  'settings.organization.showFeaturedFirst.description':
    'Shows featured products at the top.',
}