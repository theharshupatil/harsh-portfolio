"use client";

export default function ResumeActions() {
  return (
    <button className="btn print-action" onClick={() => window.print()} type="button">
      Save as PDF
    </button>
  );
}
