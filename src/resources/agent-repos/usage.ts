// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as AgentReposAPI from './agent-repos';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';

/**
 * Where the organization's data lives, usage counts and maintenance.
 */
export class Usage extends APIResource {
  /**
   * Returns the stored usage of the request's organization: the number of
   * namespaces, repositories, object files and stored bytes.
   *
   * @example
   * ```ts
   * const usages = await client.agentRepos.usage.list();
   * ```
   */
  list(options?: RequestOptions): APIPromise<UsageListResponse> {
    return this._client.get('/agent_repos/usage', options);
  }

  /**
   * Returns how often each billable operation was counted for the request's
   * organization, added up over a time range. The range defaults to the current
   * calendar month so far, from to the first of the month at 00:00 UTC; to defaults
   * to now. from and to are RFC 3339 times, a to before from or a range over 92 days
   * is refused.
   *
   * @example
   * ```ts
   * const response =
   *   await client.agentRepos.usage.retrieveOperations();
   * ```
   */
  retrieveOperations(
    query: UsageRetrieveOperationsParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<UsageRetrieveOperationsResponse> {
    return this._client.get('/agent_repos/usage/operations', { query, ...options });
  }
}

export interface UsageListResponse extends Omit<AgentReposAPI.Envelope, 'data'> {
  data?: UsageListResponse.Data;
}

export namespace UsageListResponse {
  export interface Data {
    /**
     * How many bytes of object files the organization stores.
     */
    bytes?: number;

    /**
     * How many namespaces the organization has.
     */
    namespaces?: number;

    /**
     * How many object files the organization stores; files shared with a fork are one
     * file.
     */
    object_files?: number;

    /**
     * How many repositories the organization has.
     */
    repos?: number;
  }
}

export interface UsageRetrieveOperationsResponse extends Omit<AgentReposAPI.Envelope, 'data'> {
  data?: UsageRetrieveOperationsResponse.Data;
}

export namespace UsageRetrieveOperationsResponse {
  export interface Data {
    /**
     * The start of the range that was answered, as the query asked or as the default
     * filled it in.
     */
    from?: string;

    /**
     * One count per billable operation kind.
     */
    operations?: Data.Operations;

    /**
     * The end of the range that was answered.
     */
    to?: string;
  }

  export namespace Data {
    /**
     * One count per billable operation kind.
     */
    export interface Operations {
      /**
       * How often a token operation was counted in the range.
       */
      token?: number;

      /**
       * How often a repository was cloned in the range.
       */
      clone?: number;

      /**
       * How often a repository was created in the range.
       */
      create?: number;

      /**
       * How often a repository was deleted in the range.
       */
      delete?: number;

      /**
       * How often objects were fetched in the range.
       */
      fetch?: number;

      /**
       * How often a repository was forked in the range.
       */
      fork?: number;

      /**
       * How often an import ran in the range.
       */
      import?: number;

      /**
       * How often a pack was pushed in the range.
       */
      push?: number;

      /**
       * How often an object was read in the range.
       */
      read?: number;
    }
  }
}

export interface UsageRetrieveOperationsParams {
  /**
   * The start of the range, an RFC 3339 time. Defaults to the first day of the
   * current month at 00:00 UTC.
   */
  from?: string;

  /**
   * The end of the range, an RFC 3339 time. Defaults to now.
   */
  to?: string;
}

export declare namespace Usage {
  export {
    type UsageListResponse as UsageListResponse,
    type UsageRetrieveOperationsResponse as UsageRetrieveOperationsResponse,
    type UsageRetrieveOperationsParams as UsageRetrieveOperationsParams,
  };
}
