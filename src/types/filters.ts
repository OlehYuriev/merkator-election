export interface Buildings {
  energySupply: string;
  waterSupply: string;
  gasSupply: string;
  state: string;
}

export interface CellTowers {
  ups: string;
  typeOfSupply: string;
  batteryLifeFrom: string;
  batteryLifeTo: string;
  isWorking: string;
}

export interface Roads {
  roadRepair: string;
  repairStart: string;
  repairEnd: string;
  loading: string;
}

export interface Sensors {
  status: string;
  sensor_type: string;
}
export interface Filters {
  buildings: Buildings;
  roads: Roads;
  cellTowers: CellTowers;
  sensors: Sensors;
}

export type FilterType = keyof Filters;
