// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as AgentReposAPI from './agent-repos';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';

/**
 * Where the organization's data lives, usage counts and maintenance.
 */
export class Maintenance extends APIResource {
  /**
   * Removes pack files that no repository manifest of the organization names and
   * that are older than a 24-hour grace period. Deleted repositories leave their
   * pack files in the organization's bucket until a sweep removes them. Reads no
   * request body.
   *
   * @example
   * ```ts
   * const response =
   *   await client.agentRepos.maintenance.sweep();
   * ```
   */
  sweep(options?: RequestOptions): APIPromise<MaintenanceSweepResponse> {
    return this._client.post('/agent_repos/maintenance/sweep', options);
  }
}

export interface MaintenanceSweepResponse extends Omit<AgentReposAPI.Envelope, 'data'> {
  data?: MaintenanceSweepResponse.Data;
}

export namespace MaintenanceSweepResponse {
  export interface Data {
    /**
     * How many object files no manifest names.
     */
    candidates?: number;

    /**
     * How many candidate object files were old enough to be removed.
     */
    deleted?: number;

    /**
     * How many object files some manifest of the organization names.
     */
    referenced?: number;
  }
}

export declare namespace Maintenance {
  export { type MaintenanceSweepResponse as MaintenanceSweepResponse };
}
