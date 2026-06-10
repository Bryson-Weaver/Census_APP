/**
 * Census TypeScript Interfaces
 * ----------------------------
 * Mirror the MongoDB/Mongoose schema on the client side.
 * Used by CensusService and all form/list components for type safety.
 */
export interface HouseholdAddress {
  street: string;
  city: string;
  state: string;
  zipCode: string;
}

export interface Census {
  _id?: string;
  year: number;
  censusTakerName: string;
  numPeopleInHousehold: number;
  householdAddress: HouseholdAddress;
}
