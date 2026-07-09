export function getBoundaryType(adminLevel: number) {
  switch (adminLevel) {
    case 4:
      return "region";
    case 6:
      return "district";
    case 7:
      return "communities";
    default:
      return "region";
  }
}
