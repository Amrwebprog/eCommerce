import { z } from "zod";
export type ProductType = {
  id: string | number;
  name: string;
  shortDescription: string;
  description: string;
  price: number;
  sizes: string[];
  colors: string[];
  images: Record<string, string>;
};
export type ProductListType = ProductType[];
export type CartItemType = ProductType & {
  quantity: number;
  selectedSize: string;
  selectedColor: string;
};
export type cartitemsType = CartItemType[];
export const shipingFormSchecma = z.object({
  name: z.string().min(1, "name is required"),
  email: z.email().min(1, "email is required"),
  phone: z
    .string()
    .min(7, "phone number must be between 7 and 10 digits!")
    .max(10, "phone number must be betwween 7 and 10 digits !")
    .regex(/^\d+$/, "Phone number must contain only numbers!"),
  address: z.string().min(1, "Adress is required!"),
  city: z.string().min(1, "city is required"),
});
export type shippingFromInputs = z.infer<typeof shipingFormSchecma>;

export const PaymentFormSchecma = z.object({
  cardHolder: z.string().min(1, "Card holder is required"),
  cardNumber: z
    .string()
    .min(16, "Card Number is required")
    .max(16, "Card Number is required"),
  expirationDate: z
    .string()

    .regex(
      /^(0[1-9]|1[0-2])\/\d{2}$/,
      "Expiration date must be in MM/YY format"
    ),
  cvv: z.string().min(3, "CW is required!").max(3, "CW is required!"),
});
export type PaymentFromInputs = z.infer<typeof PaymentFormSchecma>;

export type CartStoreStateType = {
  cart: cartitemsType;
  hasHydrated: boolean;
};
export type CartStoreActionsType = {
  addToCart: (product: CartItemType) => void;
  removeFromCart: (product: CartItemType) => void;
  clearCart: () => void;
};
