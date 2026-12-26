/**
 * Integration-ready shipping & courier tracking module (Phase 2).
 */

export type ShipmentStage =
  "LABEL_CREATED" | "PICKED_UP" | "IN_TRANSIT" | "OUT_FOR_DELIVERY" | "DELIVERED";

export interface ShipmentStatus {
  trackingNumber: string;
  courierName: string;
  stage: ShipmentStage;
  lastUpdated: string;
}

export interface ShippingProviderAdapter {
  getTrackingStatus(trackingNumber: string): Promise<ShipmentStatus>;
}

export const stubShippingAdapter: ShippingProviderAdapter = {
  async getTrackingStatus(trackingNumber) {
    return {
      trackingNumber,
      courierName: "Integration-Ready Stub Courier",
      stage: "LABEL_CREATED",
      lastUpdated: new Date().toISOString(),
    };
  },
};
