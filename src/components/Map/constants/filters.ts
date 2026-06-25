import type { Filters } from "../../../types/filters";

export const DEFAULT_FILTERS: Filters = {
  buildings: {
    energySupply: "",
    waterSupply: "",
    gasSupply: "",
    state: "",
  },
  roads: {
    roadRepair: "",
    repairStart: "",
    repairEnd: "",
    loading: "",
  },
  cellTowers: {
    ups: "",
    typeOfSupply: "",
    batteryLifeFrom: "",
    batteryLifeTo: "",
    isWorking: "",
  },
  sensors: {
    status: "",
    sensor_type: "",
  },
};
