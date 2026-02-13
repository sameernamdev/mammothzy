export default function Tabs({ step }: any) {
  return (
    <div className="tabs">
      <span className={step === 1 ? "active" : ""}>
        Activity Details
      </span>
      <span className={step === 2 ? "active" : ""}>
        Location Details
      </span>
    </div>
  );
}
