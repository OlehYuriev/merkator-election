export type User = {
  id: number;
  login: string;
  email: string;
  role: string;
  layers: string[];
  additionalPermissions: string[];
  lock: boolean;
};
