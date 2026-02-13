"use client";

import { useForm } from "react-hook-form";

export default function LocationForm({
  back,
  submit,
  defaultData,
}: any) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: defaultData,
  });

  return (
    <form onSubmit={handleSubmit(submit)}>
      <h2>Location Details</h2>

      <input
        {...register("city", {
          required: "City required",
        })}
        placeholder="City"
      />

      {errors.city && (
        <p style={{ color: "red" }}>
          {String(errors.city?.message)}
        </p>
      )}

      <input
        {...register("address", {
          required: "Address required",
        })}
        placeholder="Address"
      />

      {errors.address && (
        <p style={{ color: "red" }}>
          {String(errors.address?.message)}
        </p>
      )}

      <button type="button" onClick={back}>
        Previous
      </button>

      <button type="submit">Submit</button>
    </form>
  );
}
