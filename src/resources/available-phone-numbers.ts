// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import * as Shared from './shared';
import { APIPromise } from '../core/api-promise';
import { RequestOptions } from '../internal/request-options';

/**
 * Number search
 */
export class AvailablePhoneNumbers extends APIResource {
  /**
   * Searches the Telnyx inventory for available phone numbers. Filters support
   * number patterns, location, number type, features, reservability, and other
   * inventory constraints; the response includes matching numbers and search
   * metadata.
   */
  list(
    query: AvailablePhoneNumberListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<AvailablePhoneNumberListResponse> {
    return this._client.get('/available_phone_numbers', { query, ...options });
  }
}

export interface AvailablePhoneNumberListResponse {
  data?: Array<AvailablePhoneNumberListResponse.Data>;

  meta?: Shared.AvailablePhoneNumbersMetadata;

  metadata?: Shared.AvailablePhoneNumbersMetadata;
}

export namespace AvailablePhoneNumberListResponse {
  export interface Data {
    /**
     * Specifies whether the phone number is an exact match based on the search
     * criteria or not.
     */
    best_effort?: boolean;

    cost_information?: Shared.CostInformation;

    features?: Array<Shared.Feature>;

    phone_number?: string;

    /**
     * Specifies whether the phone number can receive calls immediately after purchase
     * or not.
     */
    quickship?: boolean;

    record_type?: 'available_phone_number';

    region_information?: Array<Shared.RegionInformation>;

    /**
     * Specifies whether the phone number can be reserved before purchase or not.
     */
    reservable?: boolean;

    vanity_format?: string;
  }
}

export interface AvailablePhoneNumberListParams {
  /**
   * Consolidated filter parameter (deepObject style). Originally:
   * filter[phone_number], filter[locality], filter[administrative_area],
   * filter[country_code], filter[national_destination_code], filter[rate_center],
   * filter[phone_number_type], filter[features], filter[limit], filter[best_effort],
   * filter[quickship], filter[reservable], filter[exclude_held_numbers]
   */
  filter?: AvailablePhoneNumberListParams.Filter;
}

export namespace AvailablePhoneNumberListParams {
  /**
   * Consolidated filter parameter (deepObject style). Originally:
   * filter[phone_number], filter[locality], filter[administrative_area],
   * filter[country_code], filter[national_destination_code], filter[rate_center],
   * filter[phone_number_type], filter[features], filter[limit], filter[best_effort],
   * filter[quickship], filter[reservable], filter[exclude_held_numbers]
   */
  export interface Filter {
    /**
     * Find numbers in a particular US state or CA province.
     */
    administrative_area?: string;

    /**
     * When true, filters available warehouse inventory to numbers whose modified_on
     * timestamp is at least 120 days old. Reserved or held numbers are not subject to
     * this age condition; behavior for other inventory providers may differ.
     */
    aged_numbers?: boolean;

    /**
     * Filter to determine if best effort results should be included. Only available in
     * USA/CANADA.
     */
    best_effort?: boolean;

    /**
     * Return consecutive blocks of available numbers. Determines the block size for
     * consecutive number search.
     */
    consecutive?: number;

    /**
     * Filter phone numbers by country.
     */
    country_code?: string;

    /**
     * Filter to exclude phone numbers that are currently on hold/reserved for your
     * account.
     */
    exclude_held_numbers?: boolean;

    /**
     * When true, excludes numbers previously owned by the account.
     */
    exclude_prev_owned_numbers?: boolean;

    /**
     * Filter phone numbers with specific features.
     */
    features?: Array<
      | 'sms'
      | 'mms'
      | 'voice'
      | 'fax'
      | 'emergency'
      | 'hd_voice'
      | 'international_sms'
      | 'local_calling'
      | 'sms_in'
      | 'sms_out'
    >;

    /**
     * Filter to numbers that support international SMS.
     */
    international_sms_capable?: boolean;

    /**
     * Limits the number of results. Defaults to 50. Values above the normal limit of
     * 500 are clamped; account-specific limits may differ.
     */
    limit?: number;

    /**
     * Filter phone numbers by city.
     */
    locality?: string;

    /**
     * Filter by the national destination code (area code) of the number. Accepts a
     * single value, a comma-separated list, or repeated parameters.
     */
    national_destination_code?: Array<string>;

    /**
     * When true, returns only numbers currently reserved for the account.
     */
    only_reserved_numbers?: boolean;

    /**
     * Filter phone numbers by pattern matching.
     */
    phone_number?: Filter.PhoneNumber;

    /**
     * Filter phone numbers by number type.
     */
    phone_number_type?: 'local' | 'toll_free' | 'mobile' | 'national' | 'shared_cost';

    /**
     * Filter to exclude phone numbers that need additional time after to purchase to
     * activate. Only applicable for +1 toll_free numbers.
     */
    quickship?: boolean;

    /**
     * Filter phone numbers by rate center. This filter is only applicable to USA and
     * Canada numbers.
     */
    rate_center?: string;

    /**
     * Filter to ensure only numbers that can be reserved are included in the results.
     */
    reservable?: boolean;

    /**
     * When true, filters for numbers eligible for a Telnyx bundle, not numbers already
     * assigned to a bundle.
     */
    telnyx_bundle?: boolean;
  }

  export namespace Filter {
    /**
     * Filter phone numbers by pattern matching.
     */
    export interface PhoneNumber {
      /**
       * Filter numbers containing a pattern (excludes NDC if used with
       * `national_destination_code` filter).
       */
      contains?: string;

      /**
       * Filter numbers ending with a pattern (excludes NDC if used with
       * `national_destination_code` filter).
       */
      ends_with?: string;

      /**
       * Filter numbers starting with a pattern (excludes NDC if used with
       * `national_destination_code` filter).
       */
      starts_with?: string;
    }
  }
}

export declare namespace AvailablePhoneNumbers {
  export {
    type AvailablePhoneNumberListResponse as AvailablePhoneNumberListResponse,
    type AvailablePhoneNumberListParams as AvailablePhoneNumberListParams,
  };
}
