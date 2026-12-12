// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

/**
 * Look up phone number data
 */
export class NumberLookup extends APIResource {
  /**
   * Returns information about the provided phone number.
   */
  retrieve(
    phoneNumber: string,
    query: NumberLookupRetrieveParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<NumberLookupRetrieveResponse> {
    return this._client.get(path`/number_lookup/${phoneNumber}`, { query, ...options });
  }
}

export interface NumberLookupRetrieveResponse {
  data?: NumberLookupRetrieveResponse.Data;
}

export namespace NumberLookupRetrieveResponse {
  export interface Data {
    /**
     * Identity information for the phone number's owner — name and postal address plus
     * additional identity, line, and demographic detail. Populated when
     * `type=caller-identity` is requested. Person-only fields (name parts,
     * demographics) are null for a business.
     */
    caller_identity?: Data.CallerIdentity;

    caller_name?: Data.CallerName;

    carrier?: Data.Carrier;

    /**
     * Region code that matches the specific country calling code
     */
    country_code?: string;

    /**
     * Enhanced caller name for the phone number's owner. Populated when
     * `type=enhanced-caller-name` is requested.
     */
    enhanced_caller_name?: Data.EnhancedCallerName;

    /**
     * Unused
     */
    fraud?: string | null;

    /**
     * Hyphen-separated national number, preceded by the national destination code
     * (NDC), with a 0 prefix, if an NDC is found
     */
    national_format?: string;

    /**
     * Network number ID (NNID) override for the phone number, when one applies
     * (available only to accounts enabled for NNID); otherwise null.
     */
    nnid_override?: Data.NnidOverride | null;

    /**
     * E164-formatted phone number
     */
    phone_number?: string;

    /**
     * Number portability data for North American (NANP) numbers. Full portability data
     * (the complete LRN, ported status and date, and SPID and alternate SPID details)
     * comes from NPAC and is licensed. It is returned only to accounts approved as
     * Permitted NPAC Users, such as verified PTRS providers. For other accounts, `lrn`
     * is masked after the first six digits (for example, `224570XXXX`),
     * `ported_status`, `ported_date`, `spid`, `spid_carrier_type`, and the `altspid`
     * fields are empty strings, and `line_type` and `spid_carrier_name` are derived
     * from LERG data for the number block rather than from NPAC. Contact support to
     * request Permitted NPAC User access.
     */
    portability?: Data.Portability;

    /**
     * Identifies the type of record
     */
    record_type?: string;

    /**
     * Indicates whether the phone number is valid.
     */
    valid_number?: boolean;
  }

  export namespace Data {
    /**
     * Identity information for the phone number's owner — name and postal address plus
     * additional identity, line, and demographic detail. Populated when
     * `type=caller-identity` is requested. Person-only fields (name parts,
     * demographics) are null for a business.
     */
    export interface CallerIdentity {
      /**
       * Postal address associated with the phone number's owner.
       */
      address?: CallerIdentity.Address;

      /**
       * Other names associated with the owner, de-duplicated. Null when not available.
       */
      alternate_names?: Array<string> | null;

      /**
       * The identity data source's view of the carrier. May differ from the LRN-derived
       * carrier data. Null when not available.
       */
      carrier?: string | null;

      /**
       * How strongly the phone number is linked to the returned name, on a scale of 50
       * to 90 (higher means more supporting signals). Reflects signal strength, not
       * probability: 70 indicates stronger, more consistent evidence than 60, not a 70%
       * chance of being correct. As a guide, 70+ is high confidence, 60 moderate, and 50
       * limited. Below 50 no name is returned, so scores under 50 are never present.
       */
      confidence_score?: number | null;

      /**
       * The number's country calling (dial) code. Null when not available.
       */
      country_calling_code?: string | null;

      /**
       * Demographic detail for a person owner. Present on a successful lookup; its
       * fields are null for a business.
       */
      demographics?: CallerIdentity.Demographics | null;

      /**
       * Approximate date the owner was first associated with this phone number, if
       * available. Null when not available.
       */
      entity_linked_since?: string | null;

      /**
       * Whether the number's owner is a `person` or a `business`. Null when not
       * available.
       */
      entity_type?: 'person' | 'business' | null;

      /**
       * A lookup-specific error code if the identity could not be resolved; otherwise
       * null.
       */
      error_code?: string | null;

      /**
       * Owner's first name. Returned for a person; null for a business.
       */
      first_name?: string | null;

      /**
       * Industries associated with a business owner. Empty array when none; null on a
       * failed lookup.
       */
      industry?: Array<string> | null;

      /**
       * Whether the line is commercial (a business indicator). Null when not available.
       */
      is_commercial?: boolean | null;

      /**
       * Whether the line is prepaid. Null when not available.
       */
      is_prepaid?: boolean | null;

      /**
       * The identity data source's view of whether the number is valid. May differ from
       * the top-level `valid_number`, which comes from LRN data. Null when not
       * available.
       */
      is_valid?: boolean | null;

      /**
       * Owner's last name. Returned for a person; null for a business.
       */
      last_name?: string | null;

      /**
       * The identity data source's view of the line type, at finer granularity than
       * `portability.line_type`. May disagree with `portability.*`, which comes from LRN
       * data. Null when not available.
       */
      line_type?:
        | 'landline'
        | 'mobile'
        | 'fixed_voip'
        | 'non_fixed_voip'
        | 'premium'
        | 'toll_free'
        | 'voicemail'
        | 'other'
        | null;

      /**
       * Owner's middle name. Returned for a person; null for a business.
       */
      middle_name?: string | null;

      /**
       * The name associated with the phone number.
       */
      name?: string | null;

      /**
       * The looked-up phone number, echoed back for request/response verification.
       */
      phone_number?: string | null;

      /**
       * Warnings about the request, as Telnyx-owned codes. Null or empty when there are
       * none.
       */
      warnings?: Array<
        'invalid_input' | 'missing_input' | 'international_not_authorized' | 'not_available'
      > | null;
    }

    export namespace CallerIdentity {
      /**
       * Postal address associated with the phone number's owner.
       */
      export interface Address {
        /**
         * City.
         */
        city?: string | null;

        /**
         * Two-letter ISO 3166-1 country code.
         */
        country_code?: string | null;

        /**
         * Delivery-point classification of the address, for example `SingleUnit`,
         * `MultiUnit`, `POBox`, or `PartialAddress`. Null when not available.
         */
        delivery_point?: string | null;

        /**
         * Approximate date the owner was first associated with this address, if available.
         * Null when not available.
         */
        entity_linked_since?: string | null;

        /**
         * Whether the address is currently active for the owner. Null when not available.
         */
        is_active?: boolean | null;

        /**
         * Classification of the address, for example `Address` or `ZipPlus4`. Null when
         * not available.
         */
        location_type?: string | null;

        /**
         * Postal or ZIP code.
         */
        postal_code?: string | null;

        /**
         * Two-letter state or province code.
         */
        state_code?: string | null;

        /**
         * First line of the street address.
         */
        street_line_1?: string | null;

        /**
         * Second line of the street address, if any.
         */
        street_line_2?: string | null;

        /**
         * ZIP+4 extension, if available.
         */
        zip4?: string | null;
      }

      /**
       * Demographic detail for a person owner. Present on a successful lookup; its
       * fields are null for a business.
       */
      export interface Demographics {
        /**
         * Owner's approximate age range. Null for a business or when not available.
         */
        age_range?: string | null;

        /**
         * Owner's gender as provided by the identity data source. Null for a business or
         * when not available.
         */
        gender?: string | null;
      }
    }

    export interface CallerName {
      /**
       * The name of the requested phone number's owner as per the CNAM database
       */
      caller_name?: string;

      /**
       * A caller-name lookup specific error code, expressed as a stringified 5-digit
       * integer
       */
      error_code?: string;
    }

    export interface Carrier {
      /**
       * Unused
       */
      error_code?: string | null;

      /**
       * Region code that matches the specific country calling code if the requested
       * phone number type is mobile
       */
      mobile_country_code?: string;

      /**
       * National destination code (NDC), with a 0 prefix, if an NDC is found and the
       * requested phone number type is mobile
       */
      mobile_network_code?: string;

      /**
       * SPID (Service Provider ID) name, if the requested phone number has been ported;
       * otherwise, the name of carrier who owns the phone number block
       */
      name?: string;

      /**
       * If known to Telnyx and applicable, the primary network carrier.
       */
      normalized_carrier?: string;

      /**
       * A phone number type that identifies the type of service associated with the
       * requested phone number
       */
      type?:
        | 'fixed line'
        | 'mobile'
        | 'voip'
        | 'fixed line or mobile'
        | 'toll free'
        | 'premium rate'
        | 'shared cost'
        | 'personal number'
        | 'pager'
        | 'uan'
        | 'voicemail'
        | 'unknown';
    }

    /**
     * Enhanced caller name for the phone number's owner. Populated when
     * `type=enhanced-caller-name` is requested.
     */
    export interface EnhancedCallerName {
      /**
       * The name associated with the phone number.
       */
      caller_name?: string | null;

      /**
       * The entity type of the phone number's owner, from the enhanced caller name data
       * source — `Person` or `Business`. Null when not available.
       */
      entity_type?: string | null;

      /**
       * A lookup-specific error code if the enhanced caller name could not be resolved;
       * otherwise null.
       */
      error_code?: string | null;
    }

    /**
     * Network number ID (NNID) override for the phone number, when one applies
     * (available only to accounts enabled for NNID); otherwise null.
     */
    export interface NnidOverride {
      /**
       * Name associated with the NNID.
       */
      name?: string;

      /**
       * The network number ID.
       */
      nnid?: string;

      /**
       * The NNID type.
       */
      type?: string;
    }

    /**
     * Number portability data for North American (NANP) numbers. Full portability data
     * (the complete LRN, ported status and date, and SPID and alternate SPID details)
     * comes from NPAC and is licensed. It is returned only to accounts approved as
     * Permitted NPAC Users, such as verified PTRS providers. For other accounts, `lrn`
     * is masked after the first six digits (for example, `224570XXXX`),
     * `ported_status`, `ported_date`, `spid`, `spid_carrier_type`, and the `altspid`
     * fields are empty strings, and `line_type` and `spid_carrier_name` are derived
     * from LERG data for the number block rather than from NPAC. Contact support to
     * request Permitted NPAC User access.
     */
    export interface Portability {
      /**
       * Alternative SPID (Service Provider ID). Often used when a carrier is using a
       * number from another carrier. Empty string unless the account is a Permitted NPAC
       * User.
       */
      altspid?: string;

      /**
       * Alternative service provider name. Empty string unless the account is a
       * Permitted NPAC User.
       */
      altspid_carrier_name?: string;

      /**
       * Alternative service provider type. Empty string unless the account is a
       * Permitted NPAC User.
       */
      altspid_carrier_type?: string;

      /**
       * City name extracted from the locality in the Local Exchange Routing Guide (LERG)
       * database
       */
      city?: string;

      /**
       * The line type of the phone number. Uses the same value set as carrier.type; see
       * the API reference for the full list. For Permitted NPAC Users this reflects the
       * number's current service type in NPAC, including ports between wireless and
       * wireline; for other accounts it is derived from the LERG type of the number
       * block and does not reflect ports.
       */
      line_type?:
        | 'fixed line'
        | 'mobile'
        | 'voip'
        | 'fixed line or mobile'
        | 'toll free'
        | 'premium rate'
        | 'shared cost'
        | 'personal number'
        | 'pager'
        | 'uan'
        | 'voicemail'
        | 'unknown';

      /**
       * Local Routing Number, if assigned to the requested phone number. The full
       * 10-digit LRN is returned only to Permitted NPAC Users; for other accounts it is
       * masked after the first six digits (for example, `224570XXXX`).
       */
      lrn?: string;

      /**
       * Operating Company Name (OCN) as per the Local Exchange Routing Guide (LERG)
       * database
       */
      ocn?: string;

      /**
       * ISO-formatted date when the requested phone number has been ported. Empty string
       * unless the account is a Permitted NPAC User.
       */
      ported_date?: string;

      /**
       * Indicates whether or not the requested phone number has been ported. Empty
       * string unless the account is a Permitted NPAC User.
       */
      ported_status?: 'Y' | 'N' | '';

      /**
       * SPID (Service Provider ID). Empty string unless the account is a Permitted NPAC
       * User.
       */
      spid?: string;

      /**
       * Service provider name. For Permitted NPAC Users this is the current service
       * provider from NPAC; for other accounts it is derived from LERG data.
       */
      spid_carrier_name?: string;

      /**
       * Service provider type. Empty string unless the account is a Permitted NPAC User.
       */
      spid_carrier_type?: string;

      state?: string;
    }
  }
}

export interface NumberLookupRetrieveParams {
  /**
   * Specifies the type of number lookup to be performed. May be supplied more than
   * once to request several data sources in a single call (for example,
   * `?type=carrier&type=enhanced-caller-name`). Each requested type populates the
   * corresponding object in the response.
   */
  type?: 'carrier' | 'caller-name' | 'caller-identity' | 'enhanced-caller-name';
}

export declare namespace NumberLookup {
  export {
    type NumberLookupRetrieveResponse as NumberLookupRetrieveResponse,
    type NumberLookupRetrieveParams as NumberLookupRetrieveParams,
  };
}
