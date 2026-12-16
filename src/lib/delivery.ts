// Delivery rules. PLACEHOLDERS until the business confirms rates.
export const delivery = {
  flatFee: 400, // LKR, island-wide courier
  freeOver: 10000, // LKR, free delivery at or above this subtotal
  localAreas: ["Mawanella", "Kegalle", "Hingula", "Aranayake", "Rambukkana"],
};

export function deliveryFee(subtotal: number) {
  if (subtotal === 0) return 0;
  return subtotal >= delivery.freeOver ? 0 : delivery.flatFee;
}
