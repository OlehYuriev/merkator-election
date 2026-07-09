export const FEATURE_TYPE_TITLES = {
  building: "Будівля",
  road: "Дорога",
  cellTower: "Вежа зв'язку",
  sensor: "Освітлювач",
  region: "Область",
  district: "Район",
  communities: "Громада",
} as const;

export type FeatureTypeTitle = keyof typeof FEATURE_TYPE_TITLES;

export const FIELD_LABELS = {
  osm_id: "OSM ID",
  id: "ID",
  name: "Назва",
  street: "Вулиця",
  housenumber: "Номер будинку",

  building: "Тип будівлі",
  height: "Висота",
  levels: "Кількість поверхів",

  is_water_supply: "Водопостачання",
  is_electricity_supply: "Електропостачання",
  is_gas_supply: "Газопостачання",
  is_heat_supply: "Теплопостачання",
  state: "Стан будівлі",

  is_road_repair: "Ремонт дороги",
  repair_start: "Початок ремонту",
  repair_end: "Кінець ремонту",
  loading: "Завантаження",

  ups: "UPS",
  type_of_supply: "Тип постачання енергії",
  battery_life: "Час автономної роботи",
  is_working: "Працює",

  man_made: "Тип обʼєкта",
  tower_type: "Тип вежі",
  source_type: "Тип джерела",
  operator: "Оператор",
  ref: "Ref",
  height_m: "Висота вежі",
  lat: "Широта",
  lon: "Довгота",
  construction: "Будівництво",
  has_mobile: "Mobile",
  has_5g: "5G",
  has_gsm: "GSM",
  has_lte: "LTE",
  has_umts: "UMTS",

  // ---------- lamp
  status: "Увімкнено",
  sensor_type: "Тип",
} as const;

export type FeatureField = keyof typeof FIELD_LABELS;

export const BUILDING_TYPE_LABELS = {
  // 🏠 Житлові будинки
  apartments: "Багатоквартирний будинок",
  house: "Приватний будинок",
  residential: "Житлова будівля",
  detached: "Окремий будинок",
  semidetached_house: "Таунхаус / дуплекс",
  dormitory: "Гуртожиток",

  // 🏢 Комерційні / офіси
  commercial: "Комерційна будівля",
  office: "Офісна будівля",
  retail: "Торгова будівля",
  hotel: "Готель",

  // 🏭 Інфраструктура / промисловість
  train_station: "Залізничний вокзал",
  industrial: "Промислова будівля",
  warehouse: "Склад",
  factory: "Виробниче підприємство",
  power_plant: "Електростанція",
  substation: "Підстанція",
  utilities: "Комунальна інфраструктура",
  water_tower: "Водонапірна башта",
  ruins: "Зруйнована",

  // 🏛 Адміністративні установи
  government: "Адміністративна будівля",
  civic: "Громадська установа",
  hospital: "Лікарня",
  school: "Школа",
  university: "Університет",
  fire_station: "Пожежна частина",
  police: "Поліція",

  // ⛪ Релігійні будівлі
  church: "Церква",
  temple: "Храм",
  mosque: "Мечеть",
  synagogue: "Синагога",
  monastery: "Монастир",

  // ⚽ Спорт / публічні простори
  stadium: "Стадіон",
  sports_hall: "Спортивна зала",
  sports_centre: "Спортивний центр",

  // ❓ fallback
  yes: "Будівля",
} as const;

export type BuildingType = keyof typeof BUILDING_TYPE_LABELS;

export const STATE_LABELS = {
  in_service: "Справний",
  out_of_service: "Аварійний",
  under_construction: "Будується",
} as const;

export type StateType = keyof typeof STATE_LABELS;

export const LOADING_LABELS = {
  low_load: "Низьке",
  medium_load: "Середнє",
  high_load: "Високе",
  low: "Низьке",
  medium: "Середнє",
  high: "Високе",
} as const;

export type LoadingType = keyof typeof LOADING_LABELS;

export const TYPE_OF_SUPPLY_LABELS = {
  solar_pannel: "Сонячна панель",
  generator: "Генератор",
  battery: "Батарея",
  mixed: "Змішаний",
} as const;

export type SupplyType = keyof typeof TYPE_OF_SUPPLY_LABELS;

export const SENSOR_FIELDS = {
  sensor_type: [
    { value: "light", label: "Освітлення" },
    { value: "air_quality", label: "Повітря" },
    { value: "noise", label: "Шум" },
  ],
} as const;

export type FeatureLabelValue =
  | (typeof BUILDING_TYPE_LABELS)[keyof typeof BUILDING_TYPE_LABELS]
  | (typeof STATE_LABELS)[keyof typeof STATE_LABELS]
  | (typeof LOADING_LABELS)[keyof typeof LOADING_LABELS]
  | (typeof TYPE_OF_SUPPLY_LABELS)[keyof typeof TYPE_OF_SUPPLY_LABELS];

export type KnownFeatureField = keyof typeof FIELD_LABELS;
