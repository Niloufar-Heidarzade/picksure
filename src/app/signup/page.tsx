"use client";

import Image from "next/image";
import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";

export default function SignUp() {
  const [isPasswordHidden, setIsPasswordHidden] = useState(true);
  return (
    <section className="min-h-screen bg-background px-[clamp(20px,5vw,120px)] py-[max(10px,0.5vw)]">
      {/* header section */}
      <header className="w-full h-[70px] sm:h-[110px] flex justify-between items-center">
        {/* logo */}
        <Link
          href="/"
          className="font-heading font-extrabold text-[max(18px,1.8vw)]"
        >
          <span className="text-text-primary">Pick</span>
          <span className="text-persimmon">Sure</span>
        </Link>
        {/* nav to login */}
        <p className="font-body text-text-secondary text-[max(12px,1vw)]">
          <span className="hidden sm:inline">
            Already have an account? {"  "}
          </span>
          <Link
            href="/login"
            className="relative font-bold text-persimmon active:text-gold transition-all duration-150 ease-in-out after:absolute after:left-0 after:bottom-0 after:w-full after:h-[1.5px] after:bg-gold after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200 after:ease-out"
          >
            Log in
          </Link>
        </p>
      </header>
      {/* signup page main content */}
      <main className="flex sm:flex-row flex-col-reverse w-full pb-10">
        {/* heading and form section */}
        <div className="w-full sm:w-1/2 sm:min-h-[calc(100vh-110px)] flex flex-col gap-4 items-center justify-center pr-[20px] py-10">
          <h1 className="hidden sm:block font-heading font-extrabold text-[max(28px,2.5vw)] bg-clip-text text-transparent bg-[linear-gradient(to_right,#F2E8DA_0%,#83AFC0_25%,#B9A5D0_60%,#E78355_100%)]">
            Join our community of movie &amp; series lovers
          </h1>
          <form className="w-full flex flex-col gap-[max(20px,1.7vw)]">
            <div className="flex flex-col gap-[max(8px,0.8vw)]">
              <label
                htmlFor="email"
                className="font-body font-bold text-text-secondary text-[max(10px,1vw)]"
              >
                EMAIL ADDRESS
              </label>
              <input
                type="email"
                id="email"
                placeholder="Enter your email address"
                className="w-full h-[max(40px,3.8vw)] bg-surface border border-2 border-border rounded-[max(12px,0.8vw)] px-[max(20px,1.1vw)] text-[max(10px,1.2vw)] font-body font-regular text-text-primary placeholder:text-text-secondary hover:border-sky focus:outline-none focus:border-persimmon caret-persimmon transition-all duration-150 ease-in-out"
              />
            </div>
            <div className="flex flex-col gap-[max(8px,0.8vw)]">
              <label
                htmlFor="username"
                className="font-body font-bold text-text-secondary text-[max(10px,1vw)]"
              >
                USERNAME
              </label>
              <input
                type="text"
                id="username"
                placeholder="Choose your username"
                className="w-full h-[max(40px,3.8vw)] bg-surface border border-2 border-border rounded-[max(12px,0.8vw)] px-[max(20px,1.1vw)] text-[max(10px,1.2vw)] font-body font-regular text-text-primary placeholder:text-text-secondary hover:border-sky focus:outline-none focus:border-persimmon caret-persimmon transition-all duration-150 ease-in-out"
              />
            </div>
            <div className="flex flex-col gap-[max(8px,0.8vw)]">
              <label
                htmlFor="password"
                className="font-body font-bold text-text-secondary text-[max(10px,1vw)]"
              >
                PASSWORD
              </label>
              <div className="relative group">
                <input
                  type={isPasswordHidden ? "password" : "text"}
                  id="password"
                  placeholder="Choose your password"
                  className="w-full h-[max(40px,3.8vw)] bg-surface border border-2 border-border rounded-[max(12px,0.8vw)] px-[max(20px,1.1vw)] text-[max(10px,1.2vw)] font-body font-regular text-text-primary placeholder:text-text-secondary group-hover:border-sky focus:outline-none focus:border-persimmon caret-persimmon transition-all duration-150 ease-in-out"
                />
                <button
                  type="button"
                  className="absolute right-[max(16px,1vw)] top-1/2 -translate-y-1/2 text-text-secondary hover:text-persimmon transition-all duration-150 ease-in-out cursor-pointer"
                  onClick={() => setIsPasswordHidden(!isPasswordHidden)}
                  aria-label={
                    isPasswordHidden ? "Show password" : "Hide password"
                  }
                  title={isPasswordHidden ? "Show password" : "Hide password"}
                >
                  {isPasswordHidden ? (
                    <Eye className="w-[max(16px,1.25vw)] h-[max(16px,1.25vw)]" />
                  ) : (
                    <EyeOff className="w-[max(16px,1.25vw)] h-[max(16px,1.25vw)]" />
                  )}
                </button>
              </div>
            </div>
            <div className="flex flex-col gap-[max(8px,0.8vw)]">
              <label
                htmlFor="password"
                className="font-body font-bold text-text-secondary text-[max(10px,1vw)]"
              >
                CONFIRM PASSWORD
              </label>
              <div className="relative group">
                <input
                  type={isPasswordHidden ? "password" : "text"}
                  id="password"
                  placeholder="Re-enter your password"
                  className="w-full h-[max(40px,3.8vw)] bg-surface border border-2 border-border rounded-[max(12px,0.8vw)] px-[max(20px,1.1vw)] text-[max(10px,1.2vw)] font-body font-regular text-text-primary placeholder:text-text-secondary group-hover:border-sky focus:outline-none focus:border-persimmon caret-persimmon transition-all duration-150 ease-in-out"
                />
                <button
                  type="button"
                  className="absolute right-[max(16px,1vw)] top-1/2 -translate-y-1/2 text-text-secondary hover:text-persimmon transition-all duration-150 ease-in-out cursor-pointer"
                  onClick={() => setIsPasswordHidden(!isPasswordHidden)}
                  aria-label={
                    isPasswordHidden ? "Show password" : "Hide password"
                  }
                  title={isPasswordHidden ? "Show password" : "Hide password"}
                >
                  {isPasswordHidden ? (
                    <Eye className="w-[max(16px,1.25vw)] h-[max(16px,1.25vw)]" />
                  ) : (
                    <EyeOff className="w-[max(16px,1.25vw)] h-[max(16px,1.25vw)]" />
                  )}
                </button>
              </div>
            </div>
            <button
              type="submit"
              className="w-full h-[max(40px,3.8vw)] bg-persimmon text-text-on-accent text-[max(12px,1.2vw)] font-body font-bold rounded-[max(12px,0.8vw)] hover:bg-[#F09468] active:bg-[#CF7048] mt-5 cursor-pointer transition-all duration-150 ease-in-out"
            >
              Create my account
            </button>
          </form>
        </div>
        {/* illustration section */}
        <div className="w-full sm:w-1/2 flex justify-center items-center h-[155px] sm:h-[calc(100vh-110px)] min-pb-[30px]">
          <Image
            src="/images/signup.svg"
            alt="an illustration of a girl signing up"
            width={500}
            height={500}
            className="h-auto w-[205px] sm:w-[374px] lg:w-[500px] xl:w-full sm:max-h-full"
          />
        </div>
        <div className="sm:hidden w-full flex items-center justify-center h-[40px] px-[40px] py-[40px] mb-[30px]">
          <h1 className=" font-heading font-extrabold text-[20px] bg-clip-text text-transparent bg-[linear-gradient(to_right,#F2E8DA_0%,#83AFC0_25%,#B9A5D0_60%,#E78355_100%)]">
            Join our community of movie &amp; series lovers
          </h1>
        </div>
      </main>
    </section>
  );
}
