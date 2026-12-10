
import { CiShop } from "react-icons/ci";
import { FaShoppingBag, FaCarSide } from "react-icons/fa";
const steps = [
  {
    icon: <CiShop />,
    title: "Browse Products",
    description: "Explore our wide range of premium products",
  },
  {
    icon: <FaShoppingBag />,
    title: "Add to Cart",
    description: "Select your favorites and add them to your cart",
  },
  {
    icon: <FaCarSide />,
    title: "Order & Receive",
    description: "Place your order and get it delivered to your doorstep",
  },
];

export default function HowItWorksSection() {
  return (
    <section className="bg-white px-5 py-16 md:py-20">
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-12 text-center text-2xl font-bold text-slate-900">
          How It Works
        </h2>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          {steps.map((step) => (
            <div key={step.title} className="text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-purple-50 text-3xl text-[#6045df]">
                {step.icon}
              </div>

              <h3 className="mt-5 font-semibold text-slate-800">
                {step.title}
              </h3>

              <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-slate-500">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
