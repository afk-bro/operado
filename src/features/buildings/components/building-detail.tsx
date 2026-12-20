import Link from "next/link";
import { ArrowLeft, Building2, MapPin, Ruler } from "lucide-react";

import { ContractorDirectory } from "@/features/buildings/components/contractor-directory";
import { getSampleBuildingDetails } from "@/features/buildings/lib/sample-building-details";
import type { Building, BuildingDetails } from "@/features/buildings/types/building";

type BuildingDetailProps = {
  building: Building;
};

export function BuildingDetail({ building }: BuildingDetailProps) {
  const details = getSampleBuildingDetails(building);
  const propertyFields: Array<[string, string]> = [
    ["Owner", details.owner],
    ["Property type", building.propertyType],
    ["Address", building.address],
    ["City", building.city],
    ["Postal code", building.postalCode],
    ["PA", details.pa],
    ["AP code", details.apCode],
    ["Total building size (property list)", `${building.totalSquareFeet.toLocaleString()} sq ft`],
    ["Number of tenants", String(details.numberOfTenants)],
    ["Property age", `${details.propertyAgeYears} years`],
    ["Site size", details.siteSize],
    ["Approval date", details.approvalDate],
    ["Mortgage", details.mortgage],
    ["BC assessment", `$${details.bcAssessment.toLocaleString()}`],
    ["Acquisition date", details.acquisitionDate],
    ["Notable features", details.notableFeatures],
    ["Owner information", details.ownerInformation],
  ];
  if (details.hasContractorSummary) {
    propertyFields.splice(
      5,
      0,
      ["Office square footage (contractor sheet)", `${details.officeSquareFeet.toLocaleString()} sq ft`],
      ["Retail square footage (contractor sheet)", `${details.retailSquareFeet.toLocaleString()} sq ft`],
      ["Industrial square footage (contractor sheet)", `${details.industrialSquareFeet.toLocaleString()} sq ft`],
      ["Total square footage (contractor sheet)", `${details.contractorTotalSquareFeet.toLocaleString()} sq ft`],
    );
  }

  return (
    <div className="space-y-7">
      <Link
        href="/"
        className="inline-flex min-h-10 items-center gap-2 rounded-lg pr-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <ArrowLeft aria-hidden="true" className="size-4" />
        Buildings
      </Link>

      <header className="space-y-3">
        <p className="font-mono text-sm font-semibold tracking-wide text-primary">
          {building.number}
        </p>
        <h1 className="text-3xl font-semibold tracking-tight">{building.name}</h1>
      </header>

      <section aria-labelledby="building-overview-title" className="space-y-3">
        <h2 id="building-overview-title" className="text-lg font-semibold">
          Building overview
        </h2>
        <div className="grid gap-3 sm:grid-cols-3">
          <article className="rounded-xl border bg-card p-4 shadow-sm">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Building2 aria-hidden="true" className="size-4" />
              Property type
            </div>
            <p className="mt-3 text-lg font-semibold">{building.propertyType}</p>
          </article>
          <article className="rounded-xl border bg-card p-4 shadow-sm">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Ruler aria-hidden="true" className="size-4" />
              Total building size
            </div>
            <p className="mt-3 text-lg font-semibold">
              {building.totalSquareFeet.toLocaleString()} <span className="text-sm font-medium">sq ft</span>
            </p>
          </article>
          <article className="rounded-xl border bg-card p-4 shadow-sm">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin aria-hidden="true" className="size-4" />
              City
            </div>
            <p className="mt-3 text-lg font-semibold">{building.city}</p>
          </article>
        </div>
      </section>

      <section aria-labelledby="contractors-title" className="space-y-3">
        <ContractorDirectory contractors={details.contractors} />
        {details.monitoringInformation && (
          <div className="rounded-xl border bg-card p-4">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Monitoring
            </p>
            <p className="mt-1.5 text-sm">{details.monitoringInformation}</p>
          </div>
        )}
      </section>

      <section aria-labelledby="contacts-title" className="space-y-3">
        <h2 id="contacts-title" className="text-lg font-semibold">
          Key contacts
        </h2>
        <div className="grid gap-3 md:grid-cols-3">
          <ContactCard
            title={details.propertyManagerContact ? "Property manager (contractor sheet)" : "Property manager"}
            name={details.propertyManagerContact?.name ?? details.propertyManagerName}
            contact={details.propertyManagerContact}
          />
          <ContactCard
            title={details.buildingOperatorContact ? "Building operator (contractor sheet)" : "Building operator"}
            name={details.buildingOperatorContact?.name ?? details.buildingOperatorName}
            contact={details.buildingOperatorContact}
            fallbackPhone={details.buildingOperatorPhone}
          />
          <article className="rounded-xl border bg-card p-4 shadow-sm">
            <h3 className="text-sm font-semibold">Owner</h3>
            <p className="mt-2 text-sm">{details.owner}</p>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm">
              <a className="break-all text-primary underline-offset-4 hover:underline" href={`mailto:${details.ownerEmail}`}>
                {details.ownerEmail}
              </a>
              <a className="text-primary underline-offset-4 hover:underline" href={`tel:${phoneHref(details.ownerPhone)}`}>
                {details.ownerPhone}
              </a>
            </div>
          </article>
        </div>
      </section>

      <section aria-labelledby="building-notes-title" className="space-y-3">
        <h2 id="building-notes-title" className="text-lg font-semibold">
          Notes
        </h2>
        {details.buildingNotes.length > 0 ? (
          <ul className="space-y-2">
            {details.buildingNotes.map((note) => (
              <li key={note} className="rounded-xl border bg-card px-4 py-3 text-sm leading-6">
                {note}
              </li>
            ))}
          </ul>
        ) : (
          <p className="rounded-xl border border-dashed bg-card px-4 py-3 text-sm text-muted-foreground">
            No building-level notes are present in the sample workbooks. Contractor notes appear with each service.
          </p>
        )}
      </section>

      <details className="group rounded-xl border bg-card">
        <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-4 py-3 font-semibold marker:content-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:px-5 [&::-webkit-details-marker]:hidden">
          <span>Property information</span>
          <span className="text-sm font-normal text-muted-foreground group-open:hidden">Show details</span>
          <span className="hidden text-sm font-normal text-muted-foreground group-open:inline">Hide details</span>
        </summary>
        <div className="border-t px-4 py-4 sm:px-5">
          <FieldGrid fields={propertyFields} />
          <div className="mt-5 border-t pt-4">
            <h3 className="text-sm font-semibold">Source identifiers</h3>
            <div className="mt-3">
              <FieldGrid
                fields={[
                  ["K-number", building.number],
                  ["IHA building number", details.ihaBuildingNumber],
                  ["HSA code", details.hsaCode],
                  ["IHA town/city", details.ihaTownCity],
                  ["IHA site name", details.ihaSiteName],
                  ["IHA address", details.ihaAddress],
                  ["IHA square footage", `${details.ihaSquareFeet.toLocaleString()} sq ft`],
                  ["IHA building operator", details.ihaBuildingOperator],
                  ["Collier’s vendor number", details.colliersVendorNumber],
                  ["Contractor sheet building name", details.contractorSheetBuildingName ?? "Not provided"],
                  ["Contractor sheet address", details.contractorSheetAddress ?? "Not provided"],
                ]}
              />
            </div>
          </div>
        </div>
      </details>

      <details className="group rounded-xl border bg-card">
        <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-4 py-3 font-semibold marker:content-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:px-5 [&::-webkit-details-marker]:hidden">
          <span>Management and accounting contacts</span>
          <span className="text-sm font-normal text-muted-foreground group-open:hidden">Show details</span>
          <span className="hidden text-sm font-normal text-muted-foreground group-open:inline">Hide details</span>
        </summary>
        <div className="border-t px-4 py-4 sm:px-5">
          <FieldGrid
            fields={[
              ["Accounting manager", details.accountingManager],
              ["Property accountant", details.propertyAccountant],
              ["Revenue accountant", details.revenueAccountant],
              ["Accounts payable", details.accountsPayable],
              ["Broker", details.broker],
              ["Year-end", details.yearEnd],
              ["Property manager (property list)", details.propertyManagerName],
              ["Building operator (property list)", details.buildingOperatorName],
              ["Building operator phone (property list)", details.buildingOperatorPhone],
            ]}
          />
        </div>
      </details>

      <details className="group rounded-xl border bg-card">
        <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-4 py-3 font-semibold marker:content-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:px-5 [&::-webkit-details-marker]:hidden">
          <span>Inspections</span>
          <span className="text-sm font-normal text-muted-foreground group-open:hidden">Show details</span>
          <span className="hidden text-sm font-normal text-muted-foreground group-open:inline">Hide details</span>
        </summary>
        <div className="border-t px-4 py-4 sm:px-5">
          <FieldGrid
            fields={[
              ["Building inspection required in Yardi", details.buildingInspectionRequiredInYardi],
              ["Building inspection frequency", details.buildingInspectionFrequency],
              ["Tenant interior inspections required", details.tenantInteriorInspectionsRequired],
            ]}
          />
        </div>
      </details>

      <details className="group rounded-xl border border-amber-200 bg-amber-50/50">
        <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-4 py-3 font-semibold marker:content-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:px-5 [&::-webkit-details-marker]:hidden">
          <span>Codes / Access</span>
          <span className="text-sm font-normal text-muted-foreground group-open:hidden">Show details</span>
          <span className="hidden text-sm font-normal text-muted-foreground group-open:inline">Hide details</span>
        </summary>
        <div className="space-y-3 border-t border-amber-200 px-4 py-4 sm:px-5">
          <p className="text-sm text-muted-foreground">
            Sample placeholders only. Real access details should be stored and shared through an approved secure process.
          </p>
          {details.accessItems.length > 0 ? (
            details.accessItems.map((item) => (
              <article key={`${item.item}-${item.location}`} className="rounded-lg border bg-background p-3">
                <h3 className="text-sm font-semibold">{item.item} · {item.location}</h3>
                <p className="mt-1 font-mono text-sm">{item.codeOrCombination}</p>
                <p className="mt-1 text-xs text-muted-foreground">{item.notes}</p>
              </article>
            ))
          ) : (
            <p className="text-sm text-muted-foreground">
              No Codes / Access rows are present in the contractor sample for this building.
            </p>
          )}
        </div>
      </details>
    </div>
  );
}

function ContactCard({
  title,
  name,
  contact,
  fallbackPhone,
}: {
  title: string;
  name: string;
  contact: BuildingDetails["propertyManagerContact"];
  fallbackPhone?: string;
}) {
  return (
    <article className="rounded-xl border bg-card p-4 shadow-sm">
      <h3 className="text-sm font-semibold">{title}</h3>
      <p className="mt-2 text-sm">{name}</p>
      {contact ? (
        <div className="mt-3 grid gap-2 text-sm">
          <a className="text-primary underline-offset-4 hover:underline" href={`tel:${phoneHref(contact.officePhone)}`}>
            Office {contact.officePhone}
          </a>
          <a className="text-primary underline-offset-4 hover:underline" href={`tel:${phoneHref(contact.cellPhone)}`}>
            Cell {contact.cellPhone}
          </a>
          <a className="break-all text-primary underline-offset-4 hover:underline" href={`mailto:${contact.email}`}>
            {contact.email}
          </a>
        </div>
      ) : fallbackPhone ? (
        <a className="mt-3 inline-block text-sm text-primary underline-offset-4 hover:underline" href={`tel:${phoneHref(fallbackPhone)}`}>
          {fallbackPhone}
        </a>
      ) : (
        <p className="mt-3 text-sm text-muted-foreground">No additional contact details in the sample.</p>
      )}
    </article>
  );
}

function FieldGrid({ fields }: { fields: Array<[string, string]> }) {
  return (
    <dl className="grid gap-x-5 gap-y-4 sm:grid-cols-2">
      {fields.map(([label, value]) => (
        <div key={label}>
          <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{label}</dt>
          <dd className="mt-1.5 break-words text-sm font-medium">{value || "Not provided"}</dd>
        </div>
      ))}
    </dl>
  );
}

function phoneHref(value: string) {
  return value.replace(/[^\d+]/g, "");
}
