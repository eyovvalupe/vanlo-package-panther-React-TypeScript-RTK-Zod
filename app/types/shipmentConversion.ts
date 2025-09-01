import type { ShipmentRequest as BackendShipmentRequest } from 'api/shipmentApi';

import type { ShipmentPayload as FrontendShipmentPayload } from './shipment';
import { deepCamelToSnake, deepSnakeToCamel } from './caseConversion';


export function toBackendShipmentRequest(frontend: FrontendShipmentPayload): BackendShipmentRequest {
  // Deeply map all keys to snake_case for backend
  return deepCamelToSnake({ shipment: frontend }) as BackendShipmentRequest;
}

export function fromBackendShipmentRequest(backend: BackendShipmentRequest): FrontendShipmentPayload {
  // Deeply convert all shipment keys from snake_case to camelCase for frontend
  const camel = deepSnakeToCamel(backend) as { shipment: FrontendShipmentPayload };
  return camel.shipment;
}

