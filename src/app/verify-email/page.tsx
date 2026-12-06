"use client";

import Image from "next/image";
import Link from "next/link";

export default function VerifyEmail() {
  return (
    <section className="bg-background min-h-screen px-[clamp(20px,5vw,120px)] py-[max(10px,1vw)]">
      <header className="w-full pt-[40px] flex justify-between items-center">
        {/* logo */}
        <Link
          href="/"
          className="font-heading font-extrabold text-[max(18px,1.8vw)]"
        >
          <span className="text-text-primary">Pick</span>
          <span className="text-persimmon">Sure</span>
        </Link>
      </header>
      <main className="flex flex-col justify-center items-center lg:-mt-10 2xl:mt-10 mb-40">
        <Image
          src="/images/verify-email.svg"
          alt="verification illustration"
          width={40}
          height={40}
          className="w-[max(300px,40vw)] h-auto"
        />
        <h1 className="font-heading font-extrabold text-text-primary text-[max(24px,3vw)] ">
          Verify your email
        </h1>
        <p className="text-text-secondary font-body font-medium text-[max(11px,1.4vw)] w-[max(280px,60vw)] text-center my-3">
          We've sent a 6-digit verification code to{" "}
          <span className="text-gold">hello@example.com</span> Enter the code
          below to verify your account.
        </p>
        <form className="w-[max(280px,40vw)]">
          {/* verify code inputs */}
          <div className="flex justify-between">
            <input
              type="text"
              inputMode="numeric"
              maxLength={1}
              autoComplete="one-time-code"
              onKeyDown={(e) => {
                if(!/[0-9]/.test(e.key) && !["Backspace" , "Delete" , "Tab" , "ArrowRight" , "ArrowLeft"].includes(e.key)) {
                  e.preventDefault();
                }
              }}
              className="w-[max(40px,5vw)] h-[max(44px,5vw)] bg-surface border border-2 border-border rounded-[max(12px,1vw)]
              hover:border-sky focus:outline-none focus:border-persimmon caret-persimmon transition-all duration-150 ease-in-out text-center text-[max(12px,2vw)] text-text-primary"
            />
            <input
              type="text"
              inputMode="numeric"
              maxLength={1}
              autoComplete="one-time-code"
              onKeyDown={(e) => {
                if(!/[0-9]/.test(e.key) && !["Backspace" , "Delete" , "Tab" , "ArrowRight" , "ArrowLeft"].includes(e.key)) {
                  e.preventDefault();
                }
              }}
              className="w-[max(40px,5vw)] h-[max(44px,5vw)] bg-surface border border-2 border-border rounded-[max(12px,1vw)]
              hover:border-sky focus:outline-none focus:border-persimmon caret-persimmon transition-all duration-150 ease-in-out text-center text-[max(12px,2vw)] text-text-primary"
            />
            <input
              type="text"
              inputMode="numeric"
              maxLength={1}
              autoComplete="one-time-code"
              onKeyDown={(e) => {
                if(!/[0-9]/.test(e.key) && !["Backspace" , "Delete" , "Tab" , "ArrowRight" , "ArrowLeft"].includes(e.key)) {
                  e.preventDefault();
                }
              }}
              className="w-[max(40px,5vw)] h-[max(44px,5vw)] bg-surface border border-2 border-border rounded-[max(12px,1vw)]
              hover:border-sky focus:outline-none focus:border-persimmon caret-persimmon transition-all duration-150 ease-in-out text-center text-[max(12px,2vw)] text-text-primary"
            />
            <input
              type="text"
              inputMode="numeric"
              maxLength={1}
              autoComplete="one-time-code"
              onKeyDown={(e) => {
                if(!/[0-9]/.test(e.key) && !["Backspace" , "Delete" , "Tab" , "ArrowRight" , "ArrowLeft"].includes(e.key)) {
                  e.preventDefault();
                }
              }}
              className="w-[max(40px,5vw)] h-[max(44px,5vw)] bg-surface border border-2 border-border rounded-[max(12px,1vw)]
              hover:border-sky focus:outline-none focus:border-persimmon caret-persimmon transition-all duration-150 ease-in-out text-center text-[max(12px,2vw)] text-text-primary"
            />
            <input
              type="text"
              inputMode="numeric"
              maxLength={1}
              autoComplete="one-time-code"
              onKeyDown={(e) => {
                if(!/[0-9]/.test(e.key) && !["Backspace" , "Delete" , "Tab" , "ArrowRight" , "ArrowLeft"].includes(e.key)) {
                  e.preventDefault();
                }
              }}
              className="w-[max(40px,5vw)] h-[max(44px,5vw)] bg-surface border border-2 border-border rounded-[max(12px,1vw)]
              hover:border-sky focus:outline-none focus:border-persimmon caret-persimmon transition-all duration-150 ease-in-out text-center text-[max(12px,2vw)] text-text-primary"
            />
            <input
              type="text"
              inputMode="numeric"
              maxLength={1}
              autoComplete="one-time-code"
              onKeyDown={(e) => {
                if(!/[0-9]/.test(e.key) && !["Backspace" , "Delete" , "Tab" , "ArrowRight" , "ArrowLeft"].includes(e.key)) {
                  e.preventDefault();
                }
              }}
              className="w-[max(40px,5vw)] h-[max(44px,5vw)] bg-surface border border-2 border-border rounded-[max(12px,1vw)]
              hover:border-sky focus:outline-none focus:border-persimmon caret-persimmon transition-all duration-150 ease-in-out text-center text-[max(12px,2vw)] text-text-primary"
            />
          </div>
          <button
            type="submit"
            className="w-[max(280px,40vw)] h-[max(40px,3.8vw)] bg-persimmon text-text-on-accent text-[max(12px,1.2vw)] font-body font-bold rounded-[max(12px,0.8vw)] hover:bg-[#F09468] active:bg-[#CF7048] mt-5 cursor-pointer transition-all duration-150 ease-in-out"
          >
            Verify email
          </button>
        </form>
        <p className="text-text-secondary font-body font-medium text-[max(11px,1vw)] my-5">Didn't recieve a code? <button className="relative font-bold text-persimmon active:text-gold transition-all duration-150 ease-in-out after:absolute after:left-0 after:bottom-0 after:w-full after:h-[1.5px] after:bg-gold after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200 after:ease-out cursor-pointer">Resend code</button></p>
        <p className="text-text-secondary font-body font-medium text-[max(11px,1vw)]">Wrong email address? <Link href="/login"  className="relative font-bold text-persimmon active:text-gold transition-all duration-150 ease-in-out after:absolute after:left-0 after:bottom-0 after:w-full after:h-[1.5px] after:bg-gold after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200 after:ease-out cursor-pointer">Change email</Link></p>
      </main>
    </section>
  );
}
