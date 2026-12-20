"use client";
import Image from "next/image";
import { Suspense } from "react";
import { updateGuestData } from "@/app/_lib/actions";
import { useFormStatus } from "react-dom";

function UpdateProfileForm({ guest, children }) {
  const { fullName, email, countryFlag, nationality, nationalID } = guest;
  // const countryFlag = "/pt.jpg";
  return (
    <form
      action={updateGuestData}
      className="bg-primary-900 py-8 px-12 text-lg flex gap-6 flex-col"
    >
      <div className="space-y-2">
        <label>Full name</label>
        <input
          disabled
          name="fullName"
          defaultValue={fullName}
          className="px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm disabled:cursor-not-allowed disabled:bg-gray-600 disabled:text-gray-400"
        />
      </div>

      <div className="space-y-2">
        <label>Email address</label>
        <input
          disabled
          name="email"
          defaultValue={email}
          className="px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm disabled:cursor-not-allowed disabled:bg-gray-600 disabled:text-gray-400"
        />
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label htmlFor="nationality">Where are you from?</label>
          <Image
            src={`/${countryFlag}.jpg`}
            width={20}
            height={20}
            alt="Country flag"
            className="h-5 rounded-sm"
          />
        </div>
        <Suspense fallback={<div>Loading...</div>}>{children}</Suspense>
      </div>

      <div className="space-y-2">
        <label htmlFor="nationalID">National ID number</label>
        <input
          name="nationalID"
          defaultValue={nationalID}
          className="px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm"
        />
      </div>

      <div className="flex justify-end items-center gap-6">
        <Button />
      </div>
    </form>
  );
}

function Button() {
  const { pending } = useFormStatus();
  return (
    <button
      className="bg-accent-500 px-8 py-4 text-primary-800 font-semibold hover:bg-accent-600 transition-all disabled:cursor-not-allowed disabled:bg-gray-500 disabled:text-gray-300"
      disabled={pending}
    >
      {pending ? "Updating..." : "Update profile"}
    </button>
  );
}

export default UpdateProfileForm;

/*
You should use useFormStatus() inside a separate component that is rendered inside the <form> element, not directly inside the component that creates the form.
Because useFormStatus() only tracks the status of a parent form.
4. Important things to remember
- Import useFormStatus from react-dom, not react.
- It must be used in a Client Component.
- The component using it must be rendered inside the form.
- It tracks the nearest parent form.
- You don't need to pass pending as a prop

Situation	pending
Before submission	            false
Server Action executing	      true
Server Action finishes	      false
*/
