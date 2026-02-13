"use client";

import { useState } from "react";
import ActivityForm from "./components/ActivityForm";
import LocationForm from "./components/LocationForm";
import Tabs from "./components/Tabs";
import SuccessModel from "./components/SuccessModel";

export default function Home() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<any>({});
  const [showModel, setShowModel] = useState(false);

  return (
    <div className="container">
      <Tabs step={step} />

      {step === 1 && (
        <ActivityForm
          next={(data:any) => {
            setFormData({ ...formData, ...data });
            setStep(2);
          }}
          defaultData={formData}
        />
      )}

      {step === 2 && (
        <LocationForm
          back={() => setStep(1)}
          submit={(data:any) => {
            console.log({ ...formData, ...data });
            setShowModel(true);
            setFormData({});
            setStep(1);
          }}
          defaultData={formData}
        />
      )}

      {showModel && <SuccessModel />}
    </div>
  );
}
