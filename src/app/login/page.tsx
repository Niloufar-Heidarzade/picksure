"use client";

import { Eye, EyeOff } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Login() {
  const [isPasswordHidden, setIsPasswordHidden] = useState(true);
  return (
    <section className="min-h-screen bg-background px-[clamp(20px,5vw,120px)] py-[max(10px,1vw)]">
      {/* header section */}
      <header className="w-full h-[70px] sm:h-[110px] flex justify-between items-center ">
        {/* logo */}
        <Link
          href="/"
          className="font-heading font-extrabold text-[max(18px,1.8vw)]"
        >
          <span className="text-text-primary">Pick</span>
          <span className="text-persimmon">Sure</span>
        </Link>
        {/* nav to signup */}
        <p className="font-body text-text-secondary text-[max(12px,1vw)]">
          <span className="hidden sm:inline">
            Don't have an account? {"  "}
          </span>
          <Link
            href="/signup"
            className="relative font-bold text-persimmon active:text-gold transition-all duration-150 ease-in-out after:absolute after:left-0 after:bottom-0 after:w-full after:h-[1.5px] after:bg-gold after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200 after:ease-out"
          >
            Sign up
          </Link>
        </p>
      </header>
      {/* login page main content */}
      <main className="flex sm:flex-row flex-col-reverse w-full pb-10">
        {/* heading and form section */}
        <div className="w-full pr-[20px] sm:w-1/2 sm:min-h-[calc(100vh-110px)] flex flex-col gap-4 items-center justify-center  py-10">
          <h1 className="hidden sm:block font-heading font-extrabold text-[max(30px,3.5vw)] bg-clip-text text-transparent bg-[linear-gradient(to_right,#F2E8DA_0%,#83AFC0_25%,#B9A5D0_60%,#E78355_100%)]">
            Welcome back !
          </h1>
          <form className="w-full flex flex-col gap-[max(20px,1.7vw)] ">
            <div className="flex flex-col gap-[max(8px,0.8vw)]">
              <label
                htmlFor="email"
                className="font-body font-bold text-text-secondary text-[max(10px,1vw)]"
              >
                EMAIL / USERNAME
              </label>
              <input
                type="text"
                id="emailOrUsername"
                placeholder="Enter your email or username"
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
                  placeholder="Enter your password"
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
            {/* remember me checkbox and forgot password button */}
            <div className="w-full flex items-center justify-between text-[max(11px,0.9vw)]">
              <label className="cursor-pointer text-text-secondary font-body  flex gap-[max(4px,0.4vw)]">
                <input
                  type="checkbox"
                  name="rememberMe"
                  className="w-[max(14px,0.8vw)] h-[max(14px,0.8vw)] cursor-pointer accent-persimmon"
                />
                <span>Remember me</span>
              </label>
              <Link
                href="/forgotPassword"
                className="relative font-body text-[max(11px,0.9vw)]] text-persimmon active:text-gold transition-all duration-150 ease-in-out after:absolute after:left-0 after:bottom-0 after:w-full after:h-[1.5px] after:bg-gold after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200 after:ease-out"
              >
                Forgot password?
              </Link>
            </div>
            <button
              type="submit"
              className="w-full h-[max(40px,3.8vw)] bg-persimmon text-text-on-accent text-[max(12px,1.2vw)] font-body font-bold rounded-[max(12px,0.8vw)] hover:bg-[#F09468] active:bg-[#CF7048] mt-5 cursor-pointer transition-all duration-150 ease-in-out"
            >
              Log in
            </button>
            <div className="w-full flex items-center justify-center">
              <span className="fonr-body font-bold text-[max(14px,1vw)] text-text-primary">
                Or
              </span>
            </div>
            <button className="flex justify-center items-center gap-2 border-1 border-persimmon w-full h-[max(40px,3.8vw)] text-text-primary text-[max(12px,1.2vw)] font-body font-bold rounded-[max(12px,0.8vw)] hover:bg-surface hover:border-sky hover:border-2 active:bg-border active:border-gold active:border-2 mt-2 cursor-pointer transition-all duration-150 ease-in-out">
              <Image
                className="w-[max(18px,1.7vw)] h-[max(18px,1.7vw)]"
                src="/google.svg"
                alt="Google"
                width={20}
                height={20}
              />
              <span>Log in with Google</span>
            </button>
          </form>
        </div>
        {/* illustration section */}
        <div className="w-full sm:w-1/2 flex justify-center items-center h-[155px] sm:h-[calc(100vh-110px)] min-pb-[30px]">
          <Image
            src="/images/login-illustration.svg"
            alt="an illustration of a girl logging in"
            width={500}
            height={500}
            className="h-auto w-[205px] sm:w-[374px] lg:w-[500px] xl:w-full sm:max-h-full"
          />
        </div>
        <div className="sm:hidden w-full flex items-center justify-center h-[40px] px-[40px] py-[40px] mb-[30px]">
          <h1 className=" font-heading font-extrabold text-[20px] bg-clip-text text-transparent bg-[linear-gradient(to_right,#F2E8DA_0%,#83AFC0_25%,#B9A5D0_60%,#E78355_100%)]">
            Welcome back !
          </h1>
        </div>
      </main>
    </section>
  );
}
