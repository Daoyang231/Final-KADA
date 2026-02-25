import z, { email } from "zod";

export type ProductType = {
    id: number | string;
    name: string;
    shortDescription: string;
    description: string;
    prince: number;
    sizes: string[];
    colors: string[];
    images: Record<string, string>;
};

export type ProductsType = ProductType[]

export type CartItemType = ProductType & {
    quantity: number,
    selectedSize: string,
    selectedColor: string,
};
export type CartItemsType = CartItemType[]

export const shippingFormSchema = z.object({
    name: z.string().min(1, "Name is require"),
    email: z.email().min(1, "Email is require"),
    phone: z.string()
    .min(7, "Phone number must be between 7 and 10 digital!")
    .max(10, "Phone number must be between 7 and 10 digital!")
    .regex(/^\d+$/, "Phone number must contain only numbers"),
    address: z.string().min(1, "Address require!"),
    city: z.string().min(1, "City is require"),
});

export type ShippingFormInputs = z.infer<typeof shippingFormSchema>;

export const PaymentFormSchema = z.object({
    cardHolder: z.string().min(1, "Card holder is require"),
    cardNumber: z.string()
    .min(16, "Card Number is require!")
    .max(16, "Card Number is require!"),
    expirationData: z.string()
    .regex(
        /^(0[1-9]|1[0-2])\/\d{2}$/,
        "Expiration data must be in MM/YY format!"
    ),
    cvv: z.string().min(3, "CVV is require!").max(3, "CVV is require!"),
});

export type PaymentFormInputs = z.infer<typeof PaymentFormSchema>;

export type CartStoreStateType = {
  cart: CartItemType[]
}

export type CartStoreActionsType = {
  addToCart: (product: Omit<CartItemType, "quantity">) => void
  removeFromCart: (id: number) => void
  increaseQuantity: (id: number) => void
  decreaseQuantity: (id: number) => void
  clearCart: () => void
}

export type UserType = {
  id: string;
  name: string;
  email: string;
  password: string;
};

export type AuthStateType = {
  user: UserType | null;
};

export type AuthActionsType = {
  signup: (user: UserType) => void;
  login: (email: string, password: string) => boolean;
  logout: () => void;
};