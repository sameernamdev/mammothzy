"use client";

import { useForm } from "react-hook-form";

export default function ActivityForm({ next, defaultData }: any) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ defaultValues: defaultData });

  return (
    <form onSubmit={handleSubmit(next)}>
      <h2>Activity Details</h2>

      <input
        {...register("activityName", {
          required: "Activity name required",
        })}
        placeholder="Activity Name"
      />

      {errors.activityName && (
        <p style={{ color: "red" }}>
         {String(errors.activityName?.message)}
        </p>
      )}

      <textarea
        {...register("description", {
          required: "Description required",
          minLength: {
            value: 5,
            message: "Minimum 5 characters",
          },
        })}
        placeholder="Description"
      />

     {errors.description && (
  <p style={{ color: "red" }}>
    {String(errors.description.message)}
  </p>
)}


      <button type="submit">Next</button>
    </form>
  );
}
