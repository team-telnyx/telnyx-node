// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as Shared from '../shared';
import { PhoneNumberWithMessagingSettingsDefaultFlatPagination } from '../shared';
import { APIPromise } from '../../core/api-promise';
import { DefaultFlatPagination, type DefaultFlatPaginationParams, PagePromise } from '../../core/pagination';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

/**
 * Configure your phone numbers
 */
export class Messaging extends APIResource {
  /**
   * Returns phone numbers with their current messaging product and messaging-profile
   * assignments.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const phoneNumberWithMessagingSettings of client.phoneNumbers.messaging.list()) {
   *   // ...
   * }
   * ```
   */
  list(
    query: MessagingListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<
    PhoneNumberWithMessagingSettingsDefaultFlatPagination,
    Shared.PhoneNumberWithMessagingSettings
  > {
    return this._client.getAPIList(
      '/phone_numbers/messaging',
      DefaultFlatPagination<Shared.PhoneNumberWithMessagingSettings>,
      { query, ...options },
    );
  }

  /**
   * Returns the messaging product and messaging-profile assignment for the specified
   * phone number.
   *
   * @example
   * ```ts
   * const messaging =
   *   await client.phoneNumbers.messaging.retrieve('id');
   * ```
   */
  retrieve(id: string, options?: RequestOptions): APIPromise<MessagingRetrieveResponse> {
    return this._client.get(path`/phone_numbers/${id}/messaging`, options);
  }

  /**
   * Updates the messaging product, messaging profile, or both for the specified
   * phone number.
   *
   * @example
   * ```ts
   * const messaging =
   *   await client.phoneNumbers.messaging.update('id');
   * ```
   */
  update(
    id: string,
    body: MessagingUpdateParams,
    options?: RequestOptions,
  ): APIPromise<MessagingUpdateResponse> {
    return this._client.patch(path`/phone_numbers/${id}/messaging`, { body, ...options });
  }
}

export interface MessagingRetrieveResponse {
  data?: Shared.PhoneNumberWithMessagingSettings;
}

export interface MessagingUpdateResponse {
  data?: Shared.PhoneNumberWithMessagingSettings;
}

export interface MessagingListParams extends DefaultFlatPaginationParams {
  /**
   * Filter by messaging profile ID.
   */
  'filter[messaging_profile_id]'?: string;

  /**
   * Filter by exact phone number (supports comma-separated list).
   */
  'filter[phone_number]'?: string;

  /**
   * Filter by phone number substring.
   */
  'filter[phone_number][contains]'?: string;

  /**
   * Filter by phone number type.
   */
  'filter[type]'?: 'tollfree' | 'longcode' | 'shortcode';

  /**
   * Sort by phone number.
   */
  'sort[phone_number]'?: 'asc' | 'desc';
}

export interface MessagingUpdateParams {
  /**
   * Configure the messaging product for this number:
   *
   * - Omit this field or set its value to `null` to keep the current value.
   * - Set this field to a quoted product ID to set this phone number to that product
   */
  messaging_product?: string;

  /**
   * Configure the messaging profile this phone number is assigned to:
   *
   * - Omit this field or set its value to `null` to keep the current value.
   * - Set this field to `""` to unassign the number from its messaging profile
   * - Set this field to a quoted UUID of a messaging profile to assign this number
   *   to that messaging profile
   */
  messaging_profile_id?: string;

  /**
   * Tags to set on this phone number.
   */
  tags?: Array<string>;

  /**
   * If true, one can send test messages from this number to the verified phone
   * number.
   */
  test_mode?: boolean;
}

export declare namespace Messaging {
  export {
    type MessagingRetrieveResponse as MessagingRetrieveResponse,
    type MessagingUpdateResponse as MessagingUpdateResponse,
    type MessagingListParams as MessagingListParams,
    type MessagingUpdateParams as MessagingUpdateParams,
  };
}

export { type PhoneNumberWithMessagingSettingsDefaultFlatPagination };
