// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import { APIPromise } from '../../core/api-promise';
import { DefaultFlatPagination, type DefaultFlatPaginationParams, PagePromise } from '../../core/pagination';
import { buildHeaders } from '../../internal/headers';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

/**
 * Endpoints related to porting orders management.
 */
export class AdditionalDocuments extends APIResource {
  /**
   * Returns a list of additional documents for a porting order.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const portingAdditionalDocument of client.portingOrders.additionalDocuments.list(
   *   '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   * )) {
   *   // ...
   * }
   * ```
   */
  list(
    id: string,
    query: AdditionalDocumentListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<PortingAdditionalDocumentsDefaultFlatPagination, PortingAdditionalDocument> {
    return this._client.getAPIList(
      path`/porting_orders/${id}/additional_documents`,
      DefaultFlatPagination<PortingAdditionalDocument>,
      { query, ...options },
    );
  }

  /**
   * Creates a list of additional documents for a porting order.
   *
   * @example
   * ```ts
   * const additionalDocument =
   *   await client.portingOrders.additionalDocuments.create(
   *     '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *   );
   * ```
   */
  create(
    id: string,
    body: AdditionalDocumentCreateParams,
    options?: RequestOptions,
  ): APIPromise<AdditionalDocumentCreateResponse> {
    return this._client.post(path`/porting_orders/${id}/additional_documents`, { body, ...options });
  }

  /**
   * Deletes an additional document for a porting order.
   *
   * @example
   * ```ts
   * await client.portingOrders.additionalDocuments.delete(
   *   '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *   { id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e' },
   * );
   * ```
   */
  delete(
    additionalDocumentID: string,
    params: AdditionalDocumentDeleteParams,
    options?: RequestOptions,
  ): APIPromise<void> {
    const { id } = params;
    return this._client.delete(path`/porting_orders/${id}/additional_documents/${additionalDocumentID}`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }
}

export type PortingAdditionalDocumentsDefaultFlatPagination =
  DefaultFlatPagination<PortingAdditionalDocument>;

export interface PortingAdditionalDocument {
  /**
   * Uniquely identifies this additional document
   */
  id?: string;

  /**
   * The content type of the related document.
   */
  content_type?: string;

  /**
   * ISO 8601 formatted date indicating when the resource was created.
   */
  created_at?: string;

  /**
   * Identifies the associated document
   */
  document_id?: string;

  /**
   * Identifies the type of additional document
   */
  document_type?: 'loa' | 'invoice' | 'csr' | 'other';

  /**
   * The filename of the related document.
   */
  filename?: string;

  /**
   * Identifies the associated porting order
   */
  porting_order_id?: string;

  /**
   * Identifies the type of the resource.
   */
  record_type?: string;

  /**
   * Human-readable detail matching reject_reason; null unless validation_status is
   * rejected.
   */
  reject_details?: string | null;

  /**
   * Structured reason the document was rejected; null unless validation_status is
   * rejected. other is used only for documents too large for automated processing
   * (upload a smaller file or contact support).
   */
  reject_reason?:
    | 'blank_or_unreadable'
    | 'unsupported_format'
    | 'corrupted_file'
    | 'data_mismatch'
    | 'download_failed'
    | 'other'
    | null;

  /**
   * ISO 8601 formatted date indicating when the resource was updated.
   */
  updated_at?: string;

  /**
   * Document validation outcome. pending: the document passed sync checks and awaits
   * a possible async AI verdict, or sync validation failed open on a newly inserted
   * row (transient download error or unexpected exception — sync checks not known to
   * have passed). An async verdict is possible only when the porting order is not in
   * draft status, the document_validation_worker feature flag is enabled, the
   * document type is invoice or csr, the row is not a re-upload conflict, and
   * enqueue succeeded — otherwise the row keeps its sync verdict (pending stays
   * pending; rejected stays rejected). Sync validation produces only pending or
   * rejected; validated and validated_with_warnings are produced exclusively by the
   * async validator. rejected is the document's most recent validation outcome — fix
   * per reject_details and re-upload under a NEW document_id (re-posting the same
   * porting_order_id + document_id + document_type is a conflict: the stored verdict
   * is preserved and no new validation is enqueued) — and is not guaranteed
   * permanent: a later successful async pass can overwrite it. Transient async
   * download failures preserve the stored verdict.
   */
  validation_status?: 'pending' | 'validated' | 'validated_with_warnings' | 'rejected' | null;
}

export interface AdditionalDocumentCreateResponse {
  data?: Array<PortingAdditionalDocument>;
}

export interface AdditionalDocumentListParams extends DefaultFlatPaginationParams {
  /**
   * Consolidated filter parameter (deepObject style). Originally:
   * filter[document_type]
   */
  filter?: AdditionalDocumentListParams.Filter;

  /**
   * Consolidated sort parameter (deepObject style). Originally: sort[value]
   */
  sort?: AdditionalDocumentListParams.Sort;
}

export namespace AdditionalDocumentListParams {
  /**
   * Consolidated filter parameter (deepObject style). Originally:
   * filter[document_type]
   */
  export interface Filter {
    /**
     * Filter additional documents by a list of document types
     */
    document_type?: Array<'loa' | 'invoice' | 'csr' | 'other'>;
  }

  /**
   * Consolidated sort parameter (deepObject style). Originally: sort[value]
   */
  export interface Sort {
    /**
     * Specifies the sort order for results. If not given, results are sorted by
     * created_at in descending order.
     */
    value?: 'created_at' | '-created_at';
  }
}

export interface AdditionalDocumentCreateParams {
  additional_documents?: Array<AdditionalDocumentCreateParams.AdditionalDocument>;
}

export namespace AdditionalDocumentCreateParams {
  export interface AdditionalDocument {
    /**
     * The document identification
     */
    document_id?: string;

    /**
     * The type of document being created.
     */
    document_type?: 'loa' | 'invoice' | 'csr' | 'other';
  }
}

export interface AdditionalDocumentDeleteParams {
  /**
   * Porting Order id
   */
  id: string;
}

export declare namespace AdditionalDocuments {
  export {
    type PortingAdditionalDocument as PortingAdditionalDocument,
    type AdditionalDocumentCreateResponse as AdditionalDocumentCreateResponse,
    type PortingAdditionalDocumentsDefaultFlatPagination as PortingAdditionalDocumentsDefaultFlatPagination,
    type AdditionalDocumentListParams as AdditionalDocumentListParams,
    type AdditionalDocumentCreateParams as AdditionalDocumentCreateParams,
    type AdditionalDocumentDeleteParams as AdditionalDocumentDeleteParams,
  };
}
