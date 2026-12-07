"use client";

export default function ResumeActions() {
  return (
    <button className="print-link" onClick={() => window.print()} type="button">
      Print this page
    </button>
  );
}
