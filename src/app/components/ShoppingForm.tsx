import { SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ShippingFormInputs, shippingFormSchema } from "@/Types";
import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";

const ShoppingForm = ({setShippingForm}: {
  setShippingForm: (data: ShippingFormInputs) => void;
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ShippingFormInputs>({
    resolver: zodResolver(shippingFormSchema),
  });
  const router = useRouter();

  const handleShippingForm: SubmitHandler<ShippingFormInputs> = (data) => {
    setShippingForm(data);
    router.push("/cart?step=3", { scroll: false });
  };

  return (
    <form className="flex flex-col gap-4" onSubmit={handleSubmit(handleShippingForm)}>
      <div className="flex flex-col gap-1">
        <label htmlFor="name" className="text-gray-500 font-medium">
          Name:
        </label>
        <input
          type="text"
          id="name"
          placeholder="John Doe"
          {...register("name")}
          className="border-b border-gray-200 outline-none text-sm py-1 focus:border-gray-800 transition-colors"
        />
        {errors.name && (
          <p className="text-xs text-red-500">{errors.name.message}</p>
        )}
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="email" className="text-gray-500 font-medium">
          Email:
        </label>
        <input
          type="email"
          id="email"
          placeholder="jonhdoe@gmail.com"
          {...register("email")}
          className="border-b border-gray-200 outline-none text-sm py-1 focus:border-gray-800 transition-colors"
        />
        {errors.email && (
          <p className="text-xs text-red-500">{errors.email.message}</p>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="phone" className="text-gray-500 font-medium">
          Phone number:
        </label>
        <input
          type="tel"
          id="phone"
          placeholder="+1 234 567 8900"
          {...register("phone")}
          className="border-b border-gray-200 outline-none text-sm py-1 focus:border-gray-800 transition-colors"
        />
        {errors.phone && (
          <p className="text-xs text-red-500">{errors.phone.message}</p>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="address" className="text-gray-500 font-medium">
          Address:
        </label>
        <input
          type="text"
          id="address"
          placeholder="123 Main St, Anytown"
          {...register("address")}
          className="border-b border-gray-200 outline-none text-sm py-1 focus:border-gray-800 transition-colors"
        />
        {errors.address && (
          <p className="text-xs text-red-500">{errors.address.message}</p>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="city" className="text-gray-500 font-medium">
          City:
        </label>
        <input
          type="text"
          id="city"
          placeholder="Vientiane "
          {...register("city")}  // FIXED: was "name", now "city"
          className="border-b border-gray-200 outline-none text-sm py-1 focus:border-gray-800 transition-colors"
        />
        {errors.city && (  // FIXED: was errors.address, now errors.city
          <p className="text-xs text-red-500">{errors.city.message}</p>
        )}
      </div>

      <button
        type="submit"
        className="w-full mt-4 bg-gray-800 hover:bg-gray-900 text-white transition-all duration-300 p-3 rounded-lg flex items-center justify-center gap-2"
      >
        Continue
        <ArrowRight className="w-4 h-4" />
      </button>
    </form>
  );
};

export default ShoppingForm;