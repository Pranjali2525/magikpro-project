import magikpro from "../themes/magikpro";
import nutrinative from "../themes/nutrinative";

export const getTheme = (brand: string) => {
  return brand === "nutrinative" ? nutrinative : magikpro;
};