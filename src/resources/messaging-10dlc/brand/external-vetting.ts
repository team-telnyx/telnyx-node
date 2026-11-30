// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import { APIPromise } from '../../../core/api-promise';
import { RequestOptions } from '../../../internal/request-options';
import { path } from '../../../internal/utils/path';

/**
 * Brand operations
 */
export class ExternalVettingResource extends APIResource {
  /**
   * Get list of external vetting records for a given brand. Only ACTIVE records are
   * returned unless `vettingStatus` is set.
   *
   * @example
   * ```ts
   * const externalVettings =
   *   await client.messaging10dlc.brand.externalVetting.list(
   *     'brandId',
   *   );
   * ```
   */
  list(
    brandID: string,
    query: ExternalVettingListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<ExternalVettingListResponse> {
    return this._client.get(path`/10dlc/brand/${brandID}/externalVetting`, { query, ...options });
  }

  /**
   * Order new external vetting for a brand.
   *
   * Duplicate orders for the same `evpId` and `vettingClass` return `400` with code
   * `10012` if a successful vetting exists within the last 180 days, or one is
   * currently being processed. Failed vettings can be retried immediately.
   *
   * @example
   * ```ts
   * const externalVetting10dlc =
   *   await client.messaging10dlc.brand.externalVetting.order(
   *     'brandId',
   *     { evpId: 'Evpid', vettingClass: 'Vettingclass' },
   *   );
   * ```
   */
  order(
    brandID: string,
    body: ExternalVettingOrderParams,
    options?: RequestOptions,
  ): APIPromise<ExternalVetting10dlc> {
    return this._client.post(path`/10dlc/brand/${brandID}/externalVetting`, { body, ...options });
  }

  /**
   * This operation can be used to import an external vetting record from a
   * TCR-approved vetting provider. If the vetting provider confirms validity of the
   * record, it will be saved with the brand and will be considered for future
   * campaign qualification.
   *
   * @example
   * ```ts
   * const externalVetting10dlc =
   *   await client.messaging10dlc.brand.externalVetting.imports(
   *     'brandId',
   *     {
   *       evpId: 'Evpid',
   *       vettingId: 'Vettingid',
   *       vettingToken: 'Vettingtoken',
   *     },
   *   );
   * ```
   */
  imports(
    brandID: string,
    body: ExternalVettingImportsParams,
    options?: RequestOptions,
  ): APIPromise<ExternalVetting10dlc> {
    return this._client.put(path`/10dlc/brand/${brandID}/externalVetting`, { body, ...options });
  }
}

export interface ExternalVetting {
  /**
   * Vetting submission date. This is the date when the vetting request is generated
   * in ISO 8601 format.
   */
  createDate?: string;

  /**
   * External vetting provider ID for the brand.
   */
  evpId?: string;

  /**
   * Vetting effective date. This is the date when vetting was completed, or the
   * starting effective date in ISO 8601 format. If this date is missing, then the
   * vetting was not complete or not valid.
   */
  vettedDate?: string;

  /**
   * Identifies the vetting classification.
   */
  vettingClass?: string;

  /**
   * Unique ID that identifies a vetting transaction performed by a vetting provider.
   * This ID is provided by the vetting provider at time of vetting.
   */
  vettingId?: string;

  /**
   * Vetting score ranging from 0-100.
   */
  vettingScore?: number;

  /**
   * Required by some providers for vetting record confirmation.
   */
  vettingToken?: string;
}

export interface ExternalVetting10dlc {
  /**
   * Vetting submission date. This is the date when the vetting request is generated
   * in ISO 8601 format.
   */
  createDate?: string;

  /**
   * External vetting provider ID for the brand.
   */
  evpId?: string;

  /**
   * Date the vet actually expired, in ISO 8601 format. Null while the record is
   * active, and can also be null on some expired records.
   */
  expirationDate?: string | null;

  /**
   * Expiry date assigned to the vet by the vetting provider, in ISO 8601 format.
   * This may differ from the date the vet actually expired (see expirationDate).
   */
  validUntil?: string | null;

  /**
   * Vetting effective date. This is the date when vetting was completed, or the
   * starting effective date in ISO 8601 format. If this date is missing, then the
   * vetting was not complete or not valid.
   */
  vettedDate?: string;

  /**
   * Identifies the vetting classification.
   */
  vettingClass?: string;

  /**
   * Unique ID that identifies a vetting transaction performed by a vetting provider.
   * This ID is provided by the vetting provider at time of vetting.
   */
  vettingId?: string;

  /**
   * Vetting score ranging from 0-100.
   */
  vettingScore?: number;

  /**
   * Status of the vetting record.
   */
  vettingStatus?: 'PENDING' | 'UNSCORE' | 'ACTIVE' | 'FAILED' | 'EXPIRED';

  /**
   * Required by some providers for vetting record confirmation.
   */
  vettingToken?: string;
}

export type ExternalVettingListResponse = Array<ExternalVetting>;

export interface ExternalVettingListParams {
  /**
   * Filter vetting records by status. Repeat the parameter to include multiple
   * statuses, for example `?vettingStatus=ACTIVE&vettingStatus=EXPIRED`.
   */
  vettingStatus?: Array<'PENDING' | 'UNSCORE' | 'ACTIVE' | 'FAILED' | 'EXPIRED'>;
}

export interface ExternalVettingOrderParams {
  /**
   * External vetting provider ID for the brand.
   */
  evpId: string;

  /**
   * Identifies the vetting classification.
   */
  vettingClass: string;
}

export interface ExternalVettingImportsParams {
  /**
   * External vetting provider ID for the brand.
   */
  evpId: string;

  /**
   * Unique ID that identifies a vetting transaction performed by a vetting provider.
   * This ID is provided by the vetting provider at time of vetting.
   */
  vettingId: string;

  /**
   * Required by some providers for vetting record confirmation.
   */
  vettingToken?: string;
}

export declare namespace ExternalVettingResource {
  export {
    type ExternalVetting as ExternalVetting,
    type ExternalVetting10dlc as ExternalVetting10dlc,
    type ExternalVettingListResponse as ExternalVettingListResponse,
    type ExternalVettingListParams as ExternalVettingListParams,
    type ExternalVettingOrderParams as ExternalVettingOrderParams,
    type ExternalVettingImportsParams as ExternalVettingImportsParams,
  };
}
