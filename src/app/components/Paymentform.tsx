import { SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { PaymentFormInputs, PaymentFormSchema } from "@/Types";
import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import Image from "next/image";

const PaymentForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PaymentFormInputs>({
    resolver: zodResolver(PaymentFormSchema),
  });
  const router = useRouter();

  const handlePaymentForm: SubmitHandler<PaymentFormInputs> = (data) => {};
  return (
    <form
      className="flex flex-col gap-4"
      onSubmit={handleSubmit(handlePaymentForm)}
    >
      <div className="flex flex-col gap-1">
        <label htmlFor="cardHolder">Name on card</label>
        <input
          type="text"
          id="cardHolder"
          placeholder="John Doe"
          {...register("cardHolder")}
          className="border-b border-gray-200 outline-none text-sm"
        />
        {errors.cardHolder && (
          <p className="text-xs text-red-500">{errors.cardHolder.message}</p>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="cardNumber" className="text-gray-500 font-medium">
          Card Number:
        </label>
        <input
          type="text"
          id="cardNumber"
          placeholder="123456789012"
          {...register("cardNumber")}
        />
        {errors.cardNumber && (
          <p className="text-xs text-red-500">{errors.cardNumber.message}</p>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="expirationData" className="text-gray-500 font-medium">
          Expiration Data
        </label>
        <input
          type="text"
          id="expirationData"
          placeholder="02/32"
          {...register("expirationData")}
        />
        {errors.expirationData && (
          <p className="text-xs text-red-500">
            {errors.expirationData.message}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="cvv" className="text-gray-500 font-medium">
          CVV
        </label>
        <input type="text" id="cvv" placeholder="123" {...register("cvv")} />
        {errors.cvv && (
          <p className="text-xs text-red-500">{errors.cvv.message}</p>
        )}
      </div>
      <div className="flex items-center gap-4">
        <Image src={'/images/klarna.png'} width={50} height={25} className="rounded-md" alt={"klarna"}/>
        <Image src={'/images/visa.png'} width={50} height={25} className="rounded-md" alt={"visa"}/>
        <Image src={'/images/stripe.peg'} width={50} height={25} className="rounded-md" alt={"stripe"}/>
      </div>
      <button
        type="submit"
        className="w-full mt-4 bg-gray-800 hover:bg-gray-900 text-white transition-all duration-300 p-3 rounded-lg flex items-center justify-center gap-2"
      >
        Checkout
        <ArrowRight className="w-4 h-4" />
      </button>
    </form>
  );
};

export default PaymentForm;
