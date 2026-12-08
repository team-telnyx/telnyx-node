// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { DefaultFlatPagination, type DefaultFlatPaginationParams, PagePromise } from '../core/pagination';
import { buildHeaders } from '../internal/headers';
import { RequestOptions } from '../internal/request-options';

/**
 * Usage data reporting across Telnyx products
 */
export class UsageReports extends APIResource {
  /**
   * Get Telnyx usage data by product, broken out by the specified dimensions
   */
  list(
    params: UsageReportListParams,
    options?: RequestOptions,
  ): PagePromise<UsageReportListResponsesDefaultFlatPagination, UsageReportListResponse> {
    const { authorization_bearer, ...query } = params;
    return this._client.getAPIList('/usage_reports', DefaultFlatPagination<UsageReportListResponse>, {
      query,
      ...options,
      headers: buildHeaders([
        { ...(authorization_bearer != null ? { authorization_bearer: authorization_bearer } : undefined) },
        options?.headers,
      ]),
    });
  }

  /**
   * Get the Usage Reports options for querying usage, including the products
   * available and their respective metrics and dimensions
   */
  getOptions(
    params: UsageReportGetOptionsParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<UsageReportGetOptionsResponse> {
    const { authorization_bearer, ...query } = params ?? {};
    return this._client.get('/usage_reports/options', {
      query,
      ...options,
      headers: buildHeaders([
        { ...(authorization_bearer != null ? { authorization_bearer: authorization_bearer } : undefined) },
        options?.headers,
      ]),
    });
  }

  /**
   * List the products the account has usage on in the time range, with the record
   * count and the total cost in each currency. Products with no usage are omitted.
   * Use it to find which products to request from the usage reports endpoint.
   *
   * Provide either `date_range` or both `start_date` and `end_date`. The time range
   * can span at most 31 days. Usage is counted by the hour, so the range is widened
   * to whole UTC hours, and `meta` returns the range that was counted.
   */
  retrieveSummary(
    params: UsageReportRetrieveSummaryParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<UsageReportRetrieveSummaryResponse> {
    const { authorization_bearer, ...query } = params ?? {};
    return this._client.get('/usage_reports/summary', {
      query,
      ...options,
      headers: buildHeaders([
        { ...(authorization_bearer != null ? { authorization_bearer: authorization_bearer } : undefined) },
        options?.headers,
      ]),
    });
  }
}

export type UsageReportListResponsesDefaultFlatPagination = DefaultFlatPagination<UsageReportListResponse>;

export type UsageReportListResponse = { [key: string]: unknown };

/**
 * An object following one of the schemas published in
 * https://developers.telnyx.com/docs/api/v2/detail-records
 */
export interface UsageReportGetOptionsResponse {
  /**
   * Collection of product description
   */
  data?: Array<UsageReportGetOptionsResponse.Data>;
}

export namespace UsageReportGetOptionsResponse {
  /**
   * An object following one of the schemas published in
   * https://developers.telnyx.com/docs/api/v2/detail-records
   */
  export interface Data {
    /**
     * Telnyx Product
     */
    product?: string;

    /**
     * Telnyx Product Dimensions
     */
    product_dimensions?: Array<string>;

    /**
     * Telnyx Product Metrics
     */
    product_metrics?: Array<string>;

    /**
     * Subproducts if applicable
     */
    record_types?: Array<Data.RecordType>;
  }

  export namespace Data {
    /**
     * An object following one of the schemas published in
     * https://developers.telnyx.com/docs/api/v2/detail-records
     */
    export interface RecordType {
      /**
       * Telnyx Product Dimensions
       */
      product_dimensions?: Array<string>;

      /**
       * Telnyx Product Metrics
       */
      product_metrics?: Array<string>;

      /**
       * Telnyx Product type
       */
      record_type?: string;
    }
  }
}

export interface UsageReportRetrieveSummaryResponse {
  data?: Array<UsageReportRetrieveSummaryResponse.Data>;

  /**
   * The time range the summary covers, widened to whole UTC hours
   */
  meta?: UsageReportRetrieveSummaryResponse.Meta;
}

export namespace UsageReportRetrieveSummaryResponse {
  /**
   * Usage of one product in the time range
   */
  export interface Data {
    /**
     * Total cost per currency. Empty when the product records no cost
     */
    costs?: Array<Data.Cost>;

    /**
     * Product name, as accepted by the usage reports endpoint
     */
    product?: string;

    /**
     * Number of usage records
     */
    record_count?: number;
  }

  export namespace Data {
    /**
     * Total cost of one product in one currency
     */
    export interface Cost {
      /**
       * Total cost in that currency
       */
      amount?: number;

      /**
       * ISO 4217 currency code
       */
      currency?: string;
    }
  }

  /**
   * The time range the summary covers, widened to whole UTC hours
   */
  export interface Meta {
    /**
     * End of the range counted (exclusive). UTC, YYYY-MM-DDThh:mm:ss.fffZ
     */
    end_time?: string;

    /**
     * Start of the range counted (inclusive). UTC, YYYY-MM-DDThh:mm:ss.fffZ
     */
    start_time?: string;
  }
}

export interface UsageReportListParams extends DefaultFlatPaginationParams {
  /**
   * Query param: Breakout by specified product dimensions
   */
  dimensions: Array<string>;

  /**
   * Query param: Specified product usage values
   */
  metrics: Array<string>;

  /**
   * Query param: Product to report on, for example `sip-trunking` or `messaging`.
   * The valid values are the `product` values returned by
   * `GET /usage_reports/options`; `GET /usage_reports/summary` returns the products
   * with usage in a time range.
   */
  product: string;

  /**
   * Query param: A more user-friendly way to specify the timespan you want to filter
   * by. More options can be found in the Telnyx API Reference docs.
   */
  date_range?: string;

  /**
   * Query param: The end date for the time range you are interested in. The maximum
   * time range is 31 days. Format: YYYY-MM-DDTHH:mm:ssZ
   */
  end_date?: string;

  /**
   * Query param: Filter records on dimensions
   */
  filter?: string;

  /**
   * Query param: Specify the response format (csv or json). JSON is returned by
   * default, even if not specified.
   */
  format?: 'csv' | 'json';

  /**
   * Query param: Return the aggregations for all Managed Accounts under the user
   * making the request.
   */
  managed_accounts?: boolean;

  /**
   * Query param: Specifies the sort order for results
   */
  sort?: Array<string>;

  /**
   * Query param: The start date for the time range you are interested in. The
   * maximum time range is 31 days. Format: YYYY-MM-DDTHH:mm:ssZ
   */
  start_date?: string;

  /**
   * Header param: Authenticates the request with your Telnyx API V2 KEY
   */
  authorization_bearer?: string;
}

export interface UsageReportGetOptionsParams {
  /**
   * Query param: Product to return options (dimensions and metrics) for, for example
   * `sip-trunking` or `messaging`. Omit it to return every product, which is the
   * full list of valid `product` values.
   */
  product?: string;

  /**
   * Header param: Authenticates the request with your Telnyx API V2 KEY
   */
  authorization_bearer?: string;
}

export interface UsageReportRetrieveSummaryParams {
  /**
   * Query param: A date literal that sets the time range, used instead of
   * `start_date` and `end_date`. The range it resolves to can span at most 31 days.
   */
  date_range?: string;

  /**
   * Query param: The end of the time range (exclusive). Usage is counted by the
   * hour, so an hour that starts before the end is included in full. The maximum
   * time range is 31 days. Format: YYYY-MM-DDTHH:mm:ssZ
   */
  end_date?: string;

  /**
   * Query param: The start of the time range. Usage is counted by the hour, so the
   * start is rounded down to the hour. The maximum time range is 31 days. Format:
   * YYYY-MM-DDTHH:mm:ssZ
   */
  start_date?: string;

  /**
   * Header param: Authenticates the request with your Telnyx API V2 KEY
   */
  authorization_bearer?: string;
}

export declare namespace UsageReports {
  export {
    type UsageReportListResponse as UsageReportListResponse,
    type UsageReportGetOptionsResponse as UsageReportGetOptionsResponse,
    type UsageReportRetrieveSummaryResponse as UsageReportRetrieveSummaryResponse,
    type UsageReportListResponsesDefaultFlatPagination as UsageReportListResponsesDefaultFlatPagination,
    type UsageReportListParams as UsageReportListParams,
    type UsageReportGetOptionsParams as UsageReportGetOptionsParams,
    type UsageReportRetrieveSummaryParams as UsageReportRetrieveSummaryParams,
  };
}
