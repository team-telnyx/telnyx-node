// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import * as AgentReposAPI from '../agent-repos';
import { APIPromise } from '../../../core/api-promise';
import { RequestOptions } from '../../../internal/request-options';
import { path } from '../../../internal/utils/path';

/**
 * Per-repository Git credentials.
 */
export class Tokens extends APIResource {
  /**
   * Mints a token for one repository. The plaintext token is shown once, in this
   * answer, and only its digest is stored. A token without an explicit scope
   * defaults to write and one without an explicit ttl defaults to 86400 seconds; ttl
   * must be between 60 seconds and one year.
   *
   * @example
   * ```ts
   * const token =
   *   await client.agentRepos.namespaces.tokens.create(
   *     'namespace',
   *     {
   *       repo: 'run-42',
   *       scope: 'read',
   *       ttl: 3600,
   *     },
   *   );
   * ```
   */
  create(
    namespace: string,
    body: TokenCreateParams,
    options?: RequestOptions,
  ): APIPromise<TokenCreateResponse> {
    return this._client.post(path`/agent_repos/namespaces/${namespace}/tokens`, { body, ...options });
  }

  /**
   * Revokes the token with this id. The token is identified by id alone; the
   * namespace in the path is not checked against the token record.
   *
   * @example
   * ```ts
   * const token =
   *   await client.agentRepos.namespaces.tokens.delete('id', {
   *     namespace: 'namespace',
   *   });
   * ```
   */
  delete(id: string, params: TokenDeleteParams, options?: RequestOptions): APIPromise<TokenDeleteResponse> {
    const { namespace } = params;
    return this._client.delete(path`/agent_repos/namespaces/${namespace}/tokens/${id}`, options);
  }
}

export interface TokenCreateResponse extends Omit<AgentReposAPI.Envelope, 'data'> {
  data?: TokenCreateResponse.Data;
}

export namespace TokenCreateResponse {
  export interface Data {
    /**
     * The identifier of the token, used to revoke it.
     */
    id: string;

    /**
     * The moment the token expires.
     */
    expires_at: string;

    /**
     * The plaintext token, shown exactly once.
     */
    plaintext: string;

    /**
     * The scope of the token, read or write.
     */
    scope: string;
  }
}

export interface TokenDeleteResponse extends Omit<AgentReposAPI.Envelope, 'data'> {
  data?: TokenDeleteResponse.Data;
}

export namespace TokenDeleteResponse {
  export interface Data {
    /**
     * The identifier of the revoked token.
     */
    id: string;
  }
}

export interface TokenCreateParams {
  /**
   * The name of the repository the token may act on.
   */
  repo: string;

  /**
   * What the token lets a git client do; read or write. The default is write.
   */
  scope?: 'read' | 'write';

  /**
   * The lifetime of the token, in seconds; between 60 and one year. The default is
   * 86400, one day.
   */
  ttl?: number;
}

export interface TokenDeleteParams {
  /**
   * The namespace of the request.
   */
  namespace: string;
}

export declare namespace Tokens {
  export {
    type TokenCreateResponse as TokenCreateResponse,
    type TokenDeleteResponse as TokenDeleteResponse,
    type TokenCreateParams as TokenCreateParams,
    type TokenDeleteParams as TokenDeleteParams,
  };
}
