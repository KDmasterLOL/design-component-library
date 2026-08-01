export const COMPONENT_AVAILABILITY_STYLE: string;

export type AvailabilityController = {
  apply(document: Document, unavailable: boolean): void;
  reset(): void;
};

export function createAvailabilityController(): AvailabilityController;
