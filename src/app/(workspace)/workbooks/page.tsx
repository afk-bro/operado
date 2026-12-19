import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Workbooks",
};

export default function WorkbooksPage() {
  return (
    <div className="space-y-2">
      <h1 className="text-2xl font-semibold tracking-tight">Workbooks</h1>
      <p className="text-sm text-muted-foreground">
        Imported workbooks will be organized here.
      </p>
    </div>
  );
}
