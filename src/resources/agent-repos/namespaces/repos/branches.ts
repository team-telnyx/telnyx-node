// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../../core/resource';
import * as AgentReposAPI from '../../agent-repos';
import { APIPromise } from '../../../../core/api-promise';
import { buildHeaders } from '../../../../internal/headers';
import { RequestOptions } from '../../../../internal/request-options';
import { path } from '../../../../internal/utils/path';

/**
 * Write commits and manage branches over REST.
 */
export class Branches extends APIResource {
  /**
   * Creates one branch, refs/heads/<name>, pointing at the commit the body's from
   * names: a ref or a 40-hex hash; empty means HEAD, the default branch.
   *
   * @example
   * ```ts
   * const branch =
   *   await client.agentRepos.namespaces.repos.branches.create(
   *     'name',
   *     {
   *       namespace: 'namespace',
   *       name: 'experiment',
   *       from: 'refs/heads/main',
   *     },
   *   );
   * ```
   */
  create(
    name: string,
    params: BranchCreateParams,
    options?: RequestOptions,
  ): APIPromise<BranchCreateResponse> {
    const { namespace, ...body } = params;
    return this._client.post(path`/agent_repos/namespaces/${namespace}/repos/${name}/branches`, {
      body,
      ...options,
    });
  }

  /**
   * Removes refs/heads/<branch> from the repository. The default branch cannot be
   * deleted. A branch name may contain slashes.
   *
   * @example
   * ```ts
   * await client.agentRepos.namespaces.repos.branches.delete(
   *   'branch',
   *   { namespace: 'namespace', name: 'name' },
   * );
   * ```
   */
  delete(branch: string, params: BranchDeleteParams, options?: RequestOptions): APIPromise<void> {
    const { namespace, name } = params;
    return this._client.delete(path`/agent_repos/namespaces/${namespace}/repos/${name}/branches/${branch}`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }
}

export interface BranchCreateResponse extends Omit<AgentReposAPI.Envelope, 'data'> {
  data?: BranchCreateResponse.Data;
}

export namespace BranchCreateResponse {
  export interface Data {
    /**
     * 40-character lowercase hex hash the branch points at
     */
    hash: string;

    /**
     * full ref name of the new branch, refs/heads/<name>
     */
    name: string;
  }
}

export interface BranchCreateParams {
  /**
   * Path param: the namespace of the repository
   */
  namespace: string;

  /**
   * Body param: the new branch's name, without the refs/heads/ prefix; no empty
   * name, no "..", no space or ~^:?\*[, no backslash, no leading or trailing slash,
   * no .lock suffix
   */
  name: string;

  /**
   * Body param: a ref or 40-character hex hash the branch starts at; empty or
   * omitted means HEAD
   */
  from?: string;
}

export interface BranchDeleteParams {
  /**
   * the namespace of the repository
   */
  namespace: string;

  /**
   * the name of the repository
   */
  name: string;
}

export declare namespace Branches {
  export {
    type BranchCreateResponse as BranchCreateResponse,
    type BranchCreateParams as BranchCreateParams,
    type BranchDeleteParams as BranchDeleteParams,
  };
}
