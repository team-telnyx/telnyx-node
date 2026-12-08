// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../../core/resource';
import * as BatchDetailRecordsAPI from './batch-detail-records';
import { APIPromise } from '../../../../core/api-promise';
import {
  DefaultFlatPagination,
  type DefaultFlatPaginationParams,
  PagePromise,
} from '../../../../core/pagination';
import { RequestOptions } from '../../../../internal/request-options';
import { path } from '../../../../internal/utils/path';

/**
 * Messaging batch detail records
 */
export class Messaging extends APIResource {
  /**
   * Retrieves all MDR detailed report requests for the authenticated user
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const mdrDetailReportResponse of client.legacy.reporting.batchDetailRecords.messaging.list()) {
   *   // ...
   * }
   * ```
   */
  list(
    query: MessagingListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<MdrDetailReportResponsesDefaultFlatPagination, MdrDetailReportResponse> {
    return this._client.getAPIList(
      '/legacy/reporting/batch_detail_records/messaging',
      DefaultFlatPagination<MdrDetailReportResponse>,
      { query, ...options },
    );
  }

  /**
   * Creates a new MDR detailed report request with the specified filters
   *
   * @example
   * ```ts
   * const messaging =
   *   await client.legacy.reporting.batchDetailRecords.messaging.create(
   *     {
   *       end_time: '2024-02-12T23:59:59Z',
   *       start_time: '2024-02-01T00:00:00Z',
   *     },
   *   );
   * ```
   */
  create(body: MessagingCreateParams, options?: RequestOptions): APIPromise<MessagingCreateResponse> {
    return this._client.post('/legacy/reporting/batch_detail_records/messaging', { body, ...options });
  }

  /**
   * Deletes a specific MDR detailed report request by ID
   *
   * @example
   * ```ts
   * const messaging =
   *   await client.legacy.reporting.batchDetailRecords.messaging.delete(
   *     '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *   );
   * ```
   */
  delete(id: string, options?: RequestOptions): APIPromise<MessagingDeleteResponse> {
    return this._client.delete(path`/legacy/reporting/batch_detail_records/messaging/${id}`, options);
  }

  /**
   * Retrieves a specific MDR detailed report request by ID
   *
   * @example
   * ```ts
   * const messaging =
   *   await client.legacy.reporting.batchDetailRecords.messaging.retrieve(
   *     '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *   );
   * ```
   */
  retrieve(id: string, options?: RequestOptions): APIPromise<MessagingRetrieveResponse> {
    return this._client.get(path`/legacy/reporting/batch_detail_records/messaging/${id}`, options);
  }
}

export type MdrDetailReportResponsesDefaultFlatPagination = DefaultFlatPagination<MdrDetailReportResponse>;

export interface BatchCsvPaginationMeta {
  page_number: number;

  total_pages: number;

  page_size?: number;

  total_results?: number;
}

export interface BatchCsvPaginationMeta705dfa7312 {
  page_number?: number;

  page_size?: number;

  total_pages?: number;

  total_results?: number;
}

export interface MdrDetailReportResponse {
  /**
   * Identifies the resource
   */
  id?: string;

  connections?: Array<number>;

  created_at?: string;

  directions?: Array<'INBOUND' | 'OUTBOUND'>;

  end_date?: string;

  filters?: Array<BatchDetailRecordsAPI.Filter>;

  /**
   * List of messaging profile IDs
   */
  profiles?: Array<string>;

  record_type?: string;

  record_types?: Array<'INCOMPLETE' | 'COMPLETED' | 'ERRORS'>;

  report_name?: string;

  report_url?: string;

  start_date?: string;

  status?: 'PENDING' | 'COMPLETE' | 'FAILED' | 'EXPIRED';

  updated_at?: string;
}

export interface MessagingCreateResponse {
  data?: MdrDetailReportResponse;
}

export interface MessagingRetrieveResponse {
  data?: MdrDetailReportResponse;
}

export interface MessagingDeleteResponse {
  data?: MdrDetailReportResponse;
}

export interface MessagingListParams extends DefaultFlatPaginationParams {}

export interface MessagingCreateParams {
  /**
   * End time in ISO format. Note: If end time includes the last 4 hours, some MDRs
   * might not appear in this report, due to wait time for downstream message
   * delivery confirmation
   */
  end_time: string;

  /**
   * Start time in ISO format
   */
  start_time: string;

  /**
   * List of connections to filter by
   */
  connections?: Array<number>;

  /**
   * List of directions to filter by (Inbound = 1, Outbound = 2)
   */
  directions?: Array<number>;

  /**
   * List of filters to apply
   */
  filters?: Array<BatchDetailRecordsAPI.Filter>;

  /**
   * Whether to include message body in the report
   */
  include_message_body?: boolean;

  /**
   * List of managed accounts to include
   */
  managed_accounts?: Array<string>;

  /**
   * List of messaging profile IDs to filter by
   */
  profiles?: Array<string>;

  /**
   * List of record types to filter by (Complete = 1, Incomplete = 2, Errors = 3)
   */
  record_types?: Array<number>;

  /**
   * Name of the report
   */
  report_name?: string;

  /**
   * Whether to select all managed accounts
   */
  select_all_managed_accounts?: boolean;

  /**
   * Timezone for the report
   */
  timezone?: string;
}

export declare namespace Messaging {
  export {
    type BatchCsvPaginationMeta as BatchCsvPaginationMeta,
    type BatchCsvPaginationMeta705dfa7312 as BatchCsvPaginationMeta705dfa7312,
    type MdrDetailReportResponse as MdrDetailReportResponse,
    type MessagingCreateResponse as MessagingCreateResponse,
    type MessagingRetrieveResponse as MessagingRetrieveResponse,
    type MessagingDeleteResponse as MessagingDeleteResponse,
    type MdrDetailReportResponsesDefaultFlatPagination as MdrDetailReportResponsesDefaultFlatPagination,
    type MessagingListParams as MessagingListParams,
    type MessagingCreateParams as MessagingCreateParams,
  };
}
