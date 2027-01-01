// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import * as AgentReposAPI from '../agent-repos';
import * as TokensAPI from './tokens';
import {
  TokenCreateParams,
  TokenCreateResponse,
  TokenDeleteParams,
  TokenDeleteResponse,
  Tokens,
} from './tokens';
import * as ReposAPI from './repos/repos';
import {
  RepoCommitsParams,
  RepoCommitsResponse,
  RepoCompactParams,
  RepoCompactResponse,
  RepoCreateParams,
  RepoCreateResponse,
  RepoDeleteParams,
  RepoDeleteResponse,
  RepoForkParams,
  RepoForkResponse,
  RepoImportParams,
  RepoImportResponse,
  RepoListParams,
  RepoListResponse,
  RepoRetrieveBlobParams,
  RepoRetrieveFileParams,
  RepoRetrieveGet3Params,
  RepoRetrieveGet3Response,
  RepoRetrieveGetParams,
  RepoRetrieveGetResponse,
  RepoRetrieveLogParams,
  RepoRetrieveLogResponse,
  RepoRetrieveParams,
  RepoRetrieveRawParams,
  RepoRetrieveRefsParams,
  RepoRetrieveRefsResponse,
  RepoRetrieveResponse,
  RepoRetrieveTokensParams,
  RepoRetrieveTokensResponse,
  RepoUpdateParams,
  RepoUpdateResponse,
  Repos,
} from './repos/repos';
import * as RunsAPI from '../../ai/assistants/tests/test-suites/runs';
import { APIPromise } from '../../../core/api-promise';
import { buildHeaders } from '../../../internal/headers';
import { RequestOptions } from '../../../internal/request-options';
import { path } from '../../../internal/utils/path';

/**
 * Groups of repositories in an organization.
 */
export class Namespaces extends APIResource {
  repos: ReposAPI.Repos = new ReposAPI.Repos(this._client);
  tokens: TokensAPI.Tokens = new TokensAPI.Tokens(this._client);

  /**
   * Lists the namespaces of the organization in ascending name order, one page at a
   * time. Pass `meta.next_cursor` as `cursor` for the next page; an empty
   * `next_cursor` marks the last page.
   *
   * @example
   * ```ts
   * const namespaces =
   *   await client.agentRepos.namespaces.list();
   * ```
   */
  list(
    query: NamespaceListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<NamespaceListResponse> {
    return this._client.get('/agent_repos/namespaces', { query, ...options });
  }

  /**
   * Creates a namespace, a named group of repositories, in the organization. Names
   * are 2 to 63 characters of letters, digits, `.`, `_` and `-`, start with a letter
   * or digit, and are unique within the organization. Creating a repository in a
   * namespace that does not exist also creates it.
   *
   * @example
   * ```ts
   * const namespace = await client.agentRepos.namespaces.create(
   *   { namespace: 'prod-agents' },
   * );
   * ```
   */
  create(body: NamespaceCreateParams, options?: RequestOptions): APIPromise<NamespaceCreateResponse> {
    return this._client.post('/agent_repos/namespaces', { body, ...options });
  }

  /**
   * Deletes a namespace that holds no repositories. A namespace that still contains
   * repositories answers `409`.
   *
   * @example
   * ```ts
   * await client.agentRepos.namespaces.delete('namespace');
   * ```
   */
  delete(namespace: string, options?: RequestOptions): APIPromise<void> {
    return this._client.delete(path`/agent_repos/namespaces/${namespace}`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Returns one namespace of the organization.
   *
   * @example
   * ```ts
   * const namespace =
   *   await client.agentRepos.namespaces.retrieve('namespace');
   * ```
   */
  retrieve(namespace: string, options?: RequestOptions): APIPromise<NamespaceRetrieveResponse> {
    return this._client.get(path`/agent_repos/namespaces/${namespace}`, options);
  }
}

export interface NamespaceCreateResponse extends Omit<AgentReposAPI.Envelope, 'data'> {
  data?: NamespaceCreateResponse.Data;
}

export namespace NamespaceCreateResponse {
  export interface Data {
    /**
     * RFC 3339, UTC
     */
    created_at?: string;

    /**
     * the namespace name
     */
    name?: string;

    /**
     * empty, "us" or "eu"
     */
    region?: string;

    /**
     * Where the namespace's repositories are stored. Always `customer`: repositories
     * live in a bucket in the organization's own Telnyx Cloud Storage account.
     */
    storage?: 'customer';
  }
}

export interface NamespaceRetrieveResponse extends Omit<AgentReposAPI.Envelope, 'data'> {
  data?: NamespaceRetrieveResponse.Data;
}

export namespace NamespaceRetrieveResponse {
  export interface Data {
    /**
     * RFC 3339, UTC
     */
    created_at?: string;

    /**
     * the namespace name
     */
    name?: string;

    /**
     * empty, "us" or "eu"
     */
    region?: string;

    /**
     * Where the namespace's repositories are stored. Always `customer`: repositories
     * live in a bucket in the organization's own Telnyx Cloud Storage account.
     */
    storage?: 'customer';
  }
}

export interface NamespaceListResponse extends Omit<AgentReposAPI.Envelope, 'data'> {
  data?: Array<NamespaceListResponse.Data>;

  meta?: RunsAPI.Meta;
}

export namespace NamespaceListResponse {
  export interface Data {
    /**
     * RFC 3339, UTC
     */
    created_at?: string;

    /**
     * the namespace name
     */
    name?: string;

    /**
     * empty, "us" or "eu"
     */
    region?: string;

    /**
     * Where the namespace's repositories are stored. Always `customer`: repositories
     * live in a bucket in the organization's own Telnyx Cloud Storage account.
     */
    storage?: 'customer';
  }
}

export interface NamespaceListParams {
  /**
   * the next_cursor of a previous page; absent for the first page
   */
  cursor?: string;

  /**
   * page size, an integer from 1 to 200; the default is 50
   */
  limit?: number;
}

export interface NamespaceCreateParams {
  /**
   * the name of the namespace to create
   */
  namespace: string;

  /**
   * empty, "us" or "eu"
   */
  region?: string;

  /**
   * Where the namespace's repositories are stored. Always `customer`: repositories
   * live in a bucket in the organization's own Telnyx Cloud Storage account.
   */
  storage?: 'customer';
}

Namespaces.Repos = Repos;
Namespaces.Tokens = Tokens;

export declare namespace Namespaces {
  export {
    type NamespaceCreateResponse as NamespaceCreateResponse,
    type NamespaceRetrieveResponse as NamespaceRetrieveResponse,
    type NamespaceListResponse as NamespaceListResponse,
    type NamespaceListParams as NamespaceListParams,
    type NamespaceCreateParams as NamespaceCreateParams,
  };

  export {
    Repos as Repos,
    type RepoCreateResponse as RepoCreateResponse,
    type RepoRetrieveResponse as RepoRetrieveResponse,
    type RepoUpdateResponse as RepoUpdateResponse,
    type RepoListResponse as RepoListResponse,
    type RepoDeleteResponse as RepoDeleteResponse,
    type RepoCommitsResponse as RepoCommitsResponse,
    type RepoCompactResponse as RepoCompactResponse,
    type RepoForkResponse as RepoForkResponse,
    type RepoImportResponse as RepoImportResponse,
    type RepoRetrieveGetResponse as RepoRetrieveGetResponse,
    type RepoRetrieveGet3Response as RepoRetrieveGet3Response,
    type RepoRetrieveLogResponse as RepoRetrieveLogResponse,
    type RepoRetrieveRefsResponse as RepoRetrieveRefsResponse,
    type RepoRetrieveTokensResponse as RepoRetrieveTokensResponse,
    type RepoListParams as RepoListParams,
    type RepoCreateParams as RepoCreateParams,
    type RepoDeleteParams as RepoDeleteParams,
    type RepoRetrieveParams as RepoRetrieveParams,
    type RepoUpdateParams as RepoUpdateParams,
    type RepoRetrieveBlobParams as RepoRetrieveBlobParams,
    type RepoRetrieveGetParams as RepoRetrieveGetParams,
    type RepoCommitsParams as RepoCommitsParams,
    type RepoCompactParams as RepoCompactParams,
    type RepoRetrieveFileParams as RepoRetrieveFileParams,
    type RepoForkParams as RepoForkParams,
    type RepoImportParams as RepoImportParams,
    type RepoRetrieveLogParams as RepoRetrieveLogParams,
    type RepoRetrieveRawParams as RepoRetrieveRawParams,
    type RepoRetrieveRefsParams as RepoRetrieveRefsParams,
    type RepoRetrieveTokensParams as RepoRetrieveTokensParams,
    type RepoRetrieveGet3Params as RepoRetrieveGet3Params,
  };

  export {
    Tokens as Tokens,
    type TokenCreateResponse as TokenCreateResponse,
    type TokenDeleteResponse as TokenDeleteResponse,
    type TokenCreateParams as TokenCreateParams,
    type TokenDeleteParams as TokenDeleteParams,
  };
}
