// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import { APIPromise } from '../../core/api-promise';
import { DefaultFlatPagination, type DefaultFlatPaginationParams, PagePromise } from '../../core/pagination';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

/**
 * Custom CA certificates an instance trusts for outbound HTTPS calls.
 */
export class CaCertificates extends APIResource {
  /**
   * Lists the custom CA certificates the instance trusts for outbound HTTPS calls,
   * oldest first, one page at a time.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const agentGatewayCaCertificate of client.agentGateways.caCertificates.list(
   *   '4c11a359-ce65-4daf-b754-af9e2f321c20',
   * )) {
   *   // ...
   * }
   * ```
   */
  list(
    instanceID: string,
    query: CaCertificateListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<AgentGatewayCaCertificatesDefaultFlatPagination, AgentGatewayCaCertificate> {
    return this._client.getAPIList(
      path`/agent_gateways/${instanceID}/ca_certificates`,
      DefaultFlatPagination<AgentGatewayCaCertificate>,
      { query, ...options },
    );
  }

  /**
   * Adds a PEM-encoded CA certificate to the instance's trust store. One CA list
   * applies to the whole instance (up to 10 certificates) and is trusted for every
   * outbound HTTPS call the gateway makes. Adding a certificate restarts the gateway
   * once and takes effect within about two minutes. Instances on a chart before
   * `0.3.21` need an upgrade first.
   *
   * @example
   * ```ts
   * const agentGatewayCaCertificateResponse =
   *   await client.agentGateways.caCertificates.create(
   *     '4c11a359-ce65-4daf-b754-af9e2f321c20',
   *     {
   *       certificate:
   *         '-----BEGIN CERTIFICATE-----\nMIID...\n-----END CERTIFICATE-----\n',
   *       name: 'corp-ca',
   *     },
   *   );
   * ```
   */
  create(
    instanceID: string,
    body: CaCertificateCreateParams,
    options?: RequestOptions,
  ): APIPromise<AgentGatewayCaCertificateResponse> {
    return this._client.post(path`/agent_gateways/${instanceID}/ca_certificates`, { body, ...options });
  }

  /**
   * Removes a CA certificate from the instance and returns it as it was. The gateway
   * restarts once and stops trusting it within about two minutes.
   *
   * @example
   * ```ts
   * const agentGatewayCaCertificateResponse =
   *   await client.agentGateways.caCertificates.delete(
   *     '57be77cf-dd91-4fe6-8465-7f9d92bfec59',
   *     { instance_id: '4c11a359-ce65-4daf-b754-af9e2f321c20' },
   *   );
   * ```
   */
  delete(
    certificateID: string,
    params: CaCertificateDeleteParams,
    options?: RequestOptions,
  ): APIPromise<AgentGatewayCaCertificateResponse> {
    const { instance_id } = params;
    return this._client.delete(
      path`/agent_gateways/${instance_id}/ca_certificates/${certificateID}`,
      options,
    );
  }

  /**
   * Returns one CA certificate trusted by the instance.
   *
   * @example
   * ```ts
   * const agentGatewayCaCertificateResponse =
   *   await client.agentGateways.caCertificates.retrieve(
   *     '57be77cf-dd91-4fe6-8465-7f9d92bfec59',
   *     { instance_id: '4c11a359-ce65-4daf-b754-af9e2f321c20' },
   *   );
   * ```
   */
  retrieve(
    certificateID: string,
    params: CaCertificateRetrieveParams,
    options?: RequestOptions,
  ): APIPromise<AgentGatewayCaCertificateResponse> {
    const { instance_id } = params;
    return this._client.get(path`/agent_gateways/${instance_id}/ca_certificates/${certificateID}`, options);
  }
}

export type AgentGatewayCaCertificatesDefaultFlatPagination =
  DefaultFlatPagination<AgentGatewayCaCertificate>;

/**
 * A custom CA certificate trusted by an Agent Gateway instance for outbound HTTPS
 * calls.
 */
export interface AgentGatewayCaCertificate {
  /**
   * The CA certificate's unique identifier.
   */
  id: string;

  /**
   * The normalized PEM-encoded X.509 CA certificate.
   */
  certificate: string;

  /**
   * When the certificate was added to the instance.
   */
  created_at: string;

  /**
   * The certificate's `notAfter` expiration timestamp.
   */
  expires_at: string;

  /**
   * Lowercase hexadecimal SHA-256 fingerprint of the certificate.
   */
  fingerprint_sha256: string;

  /**
   * The label given when the certificate was added.
   */
  name: string;
}

export interface AgentGatewayCaCertificateResponse {
  /**
   * A custom CA certificate trusted by an Agent Gateway instance for outbound HTTPS
   * calls.
   */
  data: AgentGatewayCaCertificate;
}

export interface CaCertificateListParams extends DefaultFlatPaginationParams {}

export interface CaCertificateCreateParams {
  /**
   * A single PEM-encoded X.509 CA certificate (`-----BEGIN CERTIFICATE-----` ...
   * `-----END CERTIFICATE-----`).
   */
  certificate: string;

  /**
   * A human-readable label for the CA certificate.
   */
  name: string;
}

export interface CaCertificateDeleteParams {
  /**
   * The Agent Gateway's `id`.
   */
  instance_id: string;
}

export interface CaCertificateRetrieveParams {
  /**
   * The Agent Gateway's `id`.
   */
  instance_id: string;
}

export declare namespace CaCertificates {
  export {
    type AgentGatewayCaCertificate as AgentGatewayCaCertificate,
    type AgentGatewayCaCertificateResponse as AgentGatewayCaCertificateResponse,
    type AgentGatewayCaCertificatesDefaultFlatPagination as AgentGatewayCaCertificatesDefaultFlatPagination,
    type CaCertificateListParams as CaCertificateListParams,
    type CaCertificateCreateParams as CaCertificateCreateParams,
    type CaCertificateDeleteParams as CaCertificateDeleteParams,
    type CaCertificateRetrieveParams as CaCertificateRetrieveParams,
  };
}
