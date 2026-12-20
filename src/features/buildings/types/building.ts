export type Building = {
  number: string;
  name: string;
  address: string;
  city: string;
  postalCode: string;
  propertyType: string;
  totalSquareFeet: number;
};

export type BuildingContact = {
  name: string;
  officePhone: string;
  cellPhone: string;
  email: string;
};

export type ContractorAssignment = {
  buildingNumber: string;
  service: string;
  company: string;
  officePhone: string;
  contactName: string;
  email: string;
  cellPhone: string;
  notes: string;
};

export type BuildingAccessItem = {
  item: string;
  location: string;
  codeOrCombination: string;
  notes: string;
};

export type BuildingDetails = {
  buildingNumber: string;
  owner: string;
  ownerEmail: string;
  ownerPhone: string;
  ownerInformation: string;
  ihaBuildingNumber: string;
  hsaCode: string;
  ihaTownCity: string;
  ihaSiteName: string;
  ihaAddress: string;
  ihaSquareFeet: number;
  ihaBuildingOperator: string;
  colliersVendorNumber: string;
  contractorSheetBuildingName: string | null;
  contractorSheetAddress: string | null;
  pa: string;
  apCode: string;
  accountingManager: string;
  propertyAccountant: string;
  revenueAccountant: string;
  accountsPayable: string;
  broker: string;
  yearEnd: string;
  propertyManagerName: string;
  buildingOperatorName: string;
  buildingOperatorPhone: string;
  officeSquareFeet: number;
  retailSquareFeet: number;
  industrialSquareFeet: number;
  contractorTotalSquareFeet: number;
  hasContractorSummary: boolean;
  numberOfTenants: number;
  propertyAgeYears: number;
  siteSize: string;
  approvalDate: string;
  mortgage: string;
  bcAssessment: number;
  acquisitionDate: string;
  notableFeatures: string;
  buildingInspectionRequiredInYardi: string;
  buildingInspectionFrequency: string;
  tenantInteriorInspectionsRequired: string;
  propertyManagerContact: BuildingContact | null;
  buildingOperatorContact: BuildingContact | null;
  monitoringInformation: string | null;
  buildingNotes: string[];
  contractors: ContractorAssignment[];
  accessItems: BuildingAccessItem[];
};
