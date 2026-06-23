import type { Filters } from "../../../types/filters";

export const DEFAULT_FILTERS: Filters = {
  buildings: {
    isVisible: true,
    energySupply: "",
    waterSupply: "",
    gasSupply: "",
    state: "",
  },
  roads: {
    isVisible: true,
    roadRepair: "",
    repairStart: "",
    repairEnd: "",
    loading: "",
  },
  cellTowers: {
    isVisible: true,
    ups: "",
    typeOfSupply: "",
    batteryLifeFrom: "",
    batteryLifeTo: "",
    isWorking: "",
  },
  sensors: {
    isVisible: true,
    status: "",
    sensor_type: "",
  },
};
