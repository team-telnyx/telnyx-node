// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as ActionsAPI from './actions';
import { ActionCancelResponse, ActionRefreshResponse, Actions } from './actions';
import { APIPromise } from '../../core/api-promise';
import { DefaultFlatPagination, type DefaultFlatPaginationParams, PagePromise } from '../../core/pagination';
import { buildHeaders } from '../../internal/headers';
import { RequestOptions } from '../../internal/request-options';
import { maybeMultipartFormRequestOptions } from '../../internal/uploads';
import { path } from '../../internal/utils/path';

/**
 * Programmable fax command operations
 */
export class Faxes extends APIResource {
  actions: ActionsAPI.Actions = new ActionsAPI.Actions(this._client);

  /**
   * Retrieve a paginated list of faxes sent or received on your account.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const fax of client.faxes.list()) {
   *   // ...
   * }
   * ```
   */
  list(
    query: FaxListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<FaxesDefaultFlatPagination, Fax> {
    return this._client.getAPIList('/faxes', DefaultFlatPagination<Fax>, { query, ...options });
  }

  /**
   * Send a fax. Each media file is validated on its own:
   *
   * - **File size:** up to 50,000,000 bytes (50 MB) during media processing. Word,
   *   RTF, and text files are measured after conversion to PDF. A larger file fails
   *   with `file_size_limit_exceeded`. Uploads in the multipart `contents` field are
   *   limited to 20 MB.
   * - **Page count:** up to 350 pages. A longer file fails with
   *   `page_count_limit_exceeded`.
   * - **Page dimensions:** each PDF page's width and height (its MediaBox multiplied
   *   by its `/UserUnit`) can currently be up to 48 in (3,456 points); exactly 48 in
   *   is accepted. A larger page fails with `page_dimension_limit_exceeded`.
   *
   * Validation runs asynchronously after this request returns `202` and before any
   * call is placed. A file that fails validation fails the fax, and the `fax.failed`
   * webhook carries the matching `failure_reason`. See
   * [Media requirements and limits](https://developers.telnyx.com/docs/programmable-fax/send-a-fax-api#media-requirements-and-limits).
   *
   * **Supported file formats:**
   *
   * - PDF (`application/pdf`)
   * - TIFF (`application/tiff`, `image/tiff`)
   * - JPEG (`image/jpeg`)
   * - PNG (`image/png`)
   * - Microsoft Word `.doc` (`application/msword`)
   * - Microsoft Word `.docx`
   *   (`application/vnd.openxmlformats-officedocument.wordprocessingml.document`)
   * - Rich Text Format `.rtf` (`application/rtf`)
   * - Plain text `.txt` (`text/plain`)
   *
   * **Expected Webhooks:**
   *
   * - `fax.queued`
   * - `fax.media.processed`
   * - `fax.sending.started`
   * - `fax.delivered`
   * - `fax.failed`
   *
   * @example
   * ```ts
   * const fax = await client.faxes.create({
   *   connection_id: '234423',
   *   from: '+13125790015',
   *   to: '+13127367276',
   * });
   * ```
   */
  create(body: FaxCreateParams, options?: RequestOptions): APIPromise<FaxCreateResponse> {
    return this._client.post('/faxes', maybeMultipartFormRequestOptions({ body, ...options }, this._client));
  }

  /**
   * Delete a fax resource from your account.
   *
   * @example
   * ```ts
   * await client.faxes.delete(
   *   '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   * );
   * ```
   */
  delete(id: string, options?: RequestOptions): APIPromise<void> {
    return this._client.delete(path`/faxes/${id}`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Returns the details of a single fax, including its current status.
   *
   * @example
   * ```ts
   * const fax = await client.faxes.retrieve(
   *   '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   * );
   * ```
   */
  retrieve(id: string, options?: RequestOptions): APIPromise<FaxRetrieveResponse> {
    return this._client.get(path`/faxes/${id}`, options);
  }
}

export type FaxesDefaultFlatPagination = DefaultFlatPagination<Fax>;

export interface Fax {
  /**
   * Identifies the type of resource.
   */
  id?: string;

  /**
   * State received from a command.
   */
  client_state?: string;

  /**
   * The ID of the connection used to send the fax.
   */
  connection_id?: string;

  /**
   * ISO 8601 timestamp when resource was created
   */
  created_at?: string;

  /**
   * The direction of the fax.
   */
  direction?: 'inbound' | 'outbound';

  /**
   * Customer-facing failure reason for the fax. Present on every fax object (null
   * when the fax has not failed). Mapped from the more granular
   * `internal_failure_reason`. Common values include: `receiver_call_dropped`,
   * `sender_call_dropped`, `sender_canceled`, `carrier_lost`, `service_unavailable`,
   * `fax_signaling_error`, `receiver_communication_error`,
   * `sender_communication_error`, `receiver_decline`,
   * `receiver_recovery_on_timer_expire`, `receiver_no_response`,
   * `receiver_invalid_number_format`, `receiver_no_answer`,
   * `receiver_incompatible_destination`, `receiver_unallocated_number`,
   * `destination_unreachable`, `user_busy`, `invalid_ecm_response_from_receiver`,
   * `fax_initial_communication_timeout`, `destination_not_in_service_plan`,
   * `account_disabled`, `destination_invalid`, `no_outbound_profile`,
   * `destination_not_in_countries_whitelist`, `user_channel_limit_exceeded`,
   * `outbound_profile_channel_limit_exceeded`, `connection_channel_limit_exceeded`,
   * `outbound_profile_daily_spend_limit_exceeded`, `unverified_origination_number`,
   * `unverified_destination_not_allowed`, `file_format_invalid`,
   * `file_download_failed`, `file_size_limit_exceeded`, `page_count_limit_exceeded`,
   * `page_dimension_limit_exceeded`, `media_processing_exception`.
   */
  failure_reason?: string | null;

  /**
   * The phone number, in E.164 format, the fax will be sent from.
   */
  from?: string;

  /**
   * The string used as the caller id name (SIP From Display Name) presented to the
   * destination (`to` number).
   */
  from_display_name?: string;

  /**
   * Internal, more granular failure reason for the fax. Present on every fax object
   * (null when the fax has not failed). Useful for deeper debugging beyond the
   * customer-facing `failure_reason`.
   */
  internal_failure_reason?: string | null;

  /**
   * The media_name used for the fax's media. Must point to a file previously
   * uploaded to api.telnyx.com/v2/media by the same user/organization. Supported
   * formats: PDF, TIFF, JPEG, PNG, DOC, DOCX, RTF, and TXT. media_name and
   * media_url/contents can't be submitted together.
   */
  media_name?: string;

  /**
   * The URL (or list of URLs) to the fax document. Supported formats: PDF, TIFF,
   * JPEG, PNG, DOC, DOCX, RTF, and TXT. media_url and media_name/contents can't be
   * submitted together.
   */
  media_url?: string;

  /**
   * If `store_preview` was set to `true`, this is a link to temporary location. Link
   * expires after 10 minutes.
   */
  preview_url?: string;

  /**
   * The quality of the fax. The `ultra` settings provides the highest quality
   * available, but also present longer fax processing times. `ultra_light` is best
   * suited for images, wihle `ultra_dark` is best suited for text.
   */
  quality?: Quality;

  /**
   * Identifies the type of the resource.
   */
  record_type?: 'fax';

  /**
   * Status of the fax
   */
  status?:
    | 'queued'
    | 'media.processed'
    | 'originated'
    | 'sending'
    | 'delivered'
    | 'failed'
    | 'initiated'
    | 'receiving'
    | 'media.processing'
    | 'received';

  /**
   * Should fax media be stored on temporary URL. It does not support media_name.
   */
  store_media?: boolean;

  /**
   * If store_media was set to true, this is a link to temporary location. Link
   * expires after 10 minutes.
   */
  stored_media_url?: string;

  /**
   * The phone number, in E.164 format, the fax will be sent to or SIP URI
   */
  to?: string;

  /**
   * ISO 8601 timestamp when resource was updated
   */
  updated_at?: string;

  /**
   * Optional failover URL that will receive fax webhooks if webhook_url doesn't
   * return a 2XX response
   */
  webhook_failover_url?: string;

  /**
   * URL that will receive fax webhooks
   */
  webhook_url?: string;
}

/**
 * The quality of the fax. The `ultra` settings provides the highest quality
 * available, but also present longer fax processing times. `ultra_light` is best
 * suited for images, wihle `ultra_dark` is best suited for text.
 */
export type Quality = 'normal' | 'high' | 'very_high' | 'ultra_light' | 'ultra_dark';

export interface FaxCreateResponse {
  data?: Fax;
}

export interface FaxRetrieveResponse {
  data?: Fax;
}

export interface FaxListParams extends DefaultFlatPaginationParams {
  /**
   * Consolidated filter parameter (deepObject style). Originally:
   * filter[created_at][gte], filter[created_at][gt], filter[created_at][lte],
   * filter[created_at][lt], filter[direction][eq], filter[from][eq], filter[to][eq]
   */
  filter?: FaxListParams.Filter;
}

export namespace FaxListParams {
  /**
   * Consolidated filter parameter (deepObject style). Originally:
   * filter[created_at][gte], filter[created_at][gt], filter[created_at][lte],
   * filter[created_at][lt], filter[direction][eq], filter[from][eq], filter[to][eq]
   */
  export interface Filter {
    /**
     * Date range filtering operations for fax creation timestamp
     */
    created_at?: Filter.CreatedAt;

    /**
     * Direction filtering operations
     */
    direction?: Filter.Direction;

    /**
     * From number filtering operations
     */
    from?: Filter.From;

    /**
     * To number filtering operations
     */
    to?: Filter.To;
  }

  export namespace Filter {
    /**
     * Date range filtering operations for fax creation timestamp
     */
    export interface CreatedAt {
      /**
       * ISO 8601 date time for filtering faxes created after that date
       */
      gt?: string;

      /**
       * ISO 8601 date time for filtering faxes created after or on that date
       */
      gte?: string;

      /**
       * ISO 8601 formatted date time for filtering faxes created before that date
       */
      lt?: string;

      /**
       * ISO 8601 formatted date time for filtering faxes created on or before that date
       */
      lte?: string;
    }

    /**
     * Direction filtering operations
     */
    export interface Direction {
      /**
       * The direction, inbound or outbound, for filtering faxes sent from this account
       */
      eq?: string;
    }

    /**
     * From number filtering operations
     */
    export interface From {
      /**
       * The phone number, in E.164 format for filtering faxes sent from this number
       */
      eq?: string;
    }

    /**
     * To number filtering operations
     */
    export interface To {
      /**
       * The phone number, in E.164 format for filtering faxes sent to this number
       */
      eq?: string;
    }
  }
}

export interface FaxCreateParams {
  /**
   * The connection ID to send the fax with.
   */
  connection_id: string;

  /**
   * The phone number, in E.164 format, the fax will be sent from.
   */
  from: string;

  /**
   * The phone number, in E.164 format, the fax will be sent to or SIP URI
   */
  to: string;

  /**
   * The black threshold percentage for monochrome faxes. Only applicable if
   * `monochrome` is set to `true`.
   */
  black_threshold?: number;

  /**
   * Use this field to add state to every subsequent webhook. It must be a valid
   * Base-64 encoded string.
   */
  client_state?: string;

  /**
   * The `from_display_name` string to be used as the caller id name (SIP From
   * Display Name) presented to the destination (`to` number). The string should have
   * a maximum of 128 characters, containing only letters, numbers, spaces, and
   * -\_~!.+ special characters. If ommited, the display name will be the same as the
   * number in the `from` field.
   */
  from_display_name?: string;

  /**
   * The media_name used for the fax's media. Must point to a file previously
   * uploaded to api.telnyx.com/v2/media by the same user/organization. Supported
   * formats: PDF, TIFF, JPEG, PNG, DOC, DOCX, RTF, and TXT. media_name and
   * media_url/contents can't be submitted together.
   */
  media_name?: string;

  /**
   * The URL (or list of URLs) to the fax document. Supported formats: PDF, TIFF,
   * JPEG, PNG, DOC, DOCX, RTF, and TXT. media_url and media_name/contents can't be
   * submitted together.
   */
  media_url?: string;

  /**
   * The flag to enable monochrome, true black and white fax results.
   */
  monochrome?: boolean;

  /**
   * The format for the preview file in case the `store_preview` is `true`.
   */
  preview_format?: 'pdf' | 'tiff';

  /**
   * The quality of the fax. The `ultra` settings provides the highest quality
   * available, but also present longer fax processing times. `ultra_light` is best
   * suited for images, wihle `ultra_dark` is best suited for text.
   */
  quality?: Quality;

  /**
   * Should fax media be stored on temporary URL. It does not support media_name,
   * they can't be submitted together.
   */
  store_media?: boolean;

  /**
   * Should fax preview be stored on temporary URL.
   */
  store_preview?: boolean;

  /**
   * The flag to disable the T.38 protocol.
   */
  t38_enabled?: boolean;

  /**
   * Use this field to override the URL to which Telnyx will send subsequent webhooks
   * for this fax.
   */
  webhook_url?: string;
}

Faxes.Actions = Actions;

export declare namespace Faxes {
  export {
    type Fax as Fax,
    type Quality as Quality,
    type FaxCreateResponse as FaxCreateResponse,
    type FaxRetrieveResponse as FaxRetrieveResponse,
    type FaxesDefaultFlatPagination as FaxesDefaultFlatPagination,
    type FaxListParams as FaxListParams,
    type FaxCreateParams as FaxCreateParams,
  };

  export {
    Actions as Actions,
    type ActionCancelResponse as ActionCancelResponse,
    type ActionRefreshResponse as ActionRefreshResponse,
  };
}
