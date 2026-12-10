
import { MdOutlineEmail } from "react-icons/md";
import { useState } from "react";

export default function NewsletterSection() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // Add newsletter API integration here.
  };

  return (
    <section className="bg-white px-5 py-12 transition-colors duration-200 dark:bg-[#0f1424] md:py-16">
      <div className="mx-auto max-w-7xl rounded-xl bg-gradient-to-r from-[#4d35df] to-[#3921c7] px-6 py-12 text-center text-white md:py-16">

        <MdOutlineEmail className="mx-auto mb-4 text-3xl !text-white" />

        <h2 className="mb-2 text-2xl font-bold !text-white">
          Stay Updated
        </h2>

        <p className="mx-auto mb-7 max-w-md text-sm leading-6 !text-purple-100">
          Subscribe to our newsletter and get exclusive deals
          and new arrivals first.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mx-auto flex max-w-md flex-col gap-3 sm:flex-row"
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
            className="min-w-0 flex-1 rounded-lg border border-white/30 bg-white/10 px-4 py-3 text-sm !text-white outline-none placeholder:!text-purple-200 focus:border-white"
          />

          <button
            type="submit"
            className="rounded-lg bg-white px-6 py-3 text-sm font-semibold !text-[#4932df] transition hover:bg-purple-50"
          >
            Subscribe
          </button>
        </form>

      </div>
    </section>
  );
}
