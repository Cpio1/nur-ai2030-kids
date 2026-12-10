/**
 * Единый конфигурационный файл сайта.
 * Здесь меняются контакты, ссылки, документы и карта.
 * Тексты интерфейса — в src/i18n/translations.ts.
 */

export const site = {
  brand: "НҰР-АЙ2030",

  phone: {
    display: "+7 776 632 07 04",
    tel: "+77766320704",
  },

  whatsapp: {
    number: "77766320704",
    url: "https://wa.me/77766320704",
  },

  instagram: {
    handle: "@nur_ai2030.balabakshasy",
    url: "https://www.instagram.com/nur_ai2030.balabakshasy/",
  },

  /** Режим работы (часы одинаковы для обоих языков). */
  hours: {
    open: "07:00",
    close: "17:00",
  },

  facts: {
    groups: 3,
    ageFrom: "1,5",
    ageTo: "5",
    meals: 4,
  },

  /**
   * Ссылка на документы детского сада.
   * Вставьте ссылку на папку Google Drive или Облако Mail.ru, например:
   *   url: "https://drive.google.com/drive/folders/XXXXXXXX",
   * Пока url пустой — на сайте показывается сообщение «ссылка будет добавлена».
   */
  documents: {
    url: "",
  },

  /**
   * 2GIS.
   * searchQuery — адрес для поиска (точные координаты не подтверждены,
   * поэтому маркер на карте не ставится).
   * embedUrl — если у вас появится подтверждённая ссылка для встраивания карты
   * 2GIS (iframe src), вставьте её сюда — карта отобразится в разделе «Контакты».
   */
  twoGis: {
    city: "almaty",
    searchQuery: "Алматинская область, Енбекшиказахский район, село Турген, улица Достык, 2Б",
    embedUrl: "",
  },
} as const;

export function twoGisSearchUrl() {
  return `https://2gis.kz/${site.twoGis.city}/search/${encodeURIComponent(site.twoGis.searchQuery)}`;
}
