// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import { APIPromise } from '../../../core/api-promise';
import {
  DefaultFlatPagination,
  type DefaultFlatPaginationParams,
  PagePromise,
} from '../../../core/pagination';
import { RequestOptions } from '../../../internal/request-options';
import { path } from '../../../internal/utils/path';

/**
 * Statements on one API key that narrow what it may do.
 */
export class Scopes extends APIResource {
  /**
   * Lists the scope statements of an API key, oldest first. A key without scope
   * statements may do everything its user may do.
   *
   * Its action is `organization_api_keys.read`. The organization owner can always
   * call this endpoint. Once the organization has enabled IAM, so can a user whose
   * roles allow the action. Service account tokens get `403`.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const iamAPIKeyScope of client.iam.apiKeys.scopes.list(
   *   'KEY019A6C2E5B7D4F1A8C3E9B0D2F4A6C8E',
   * )) {
   *   // ...
   * }
   * ```
   */
  list(
    id: string,
    query: ScopeListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<IamAPIKeyScopesDefaultFlatPagination, IamAPIKeyScope> {
    return this._client.getAPIList(path`/iam/api_keys/${id}/scopes`, DefaultFlatPagination<IamAPIKeyScope>, {
      query,
      ...options,
    });
  }

  /**
   * Adds one scope statement to an API key of any user of the organization, the
   * owner's own keys included. A scope narrows what the key may do and never adds to
   * it. A request with the key needs an allow from the user's roles and an allow
   * from the scope, and a deny in the scope refuses its actions. For the
   * organization owner, who holds no roles, the scope alone narrows the key.
   *
   * A scope statement has an effect, `allow` unless it says `deny`, and a list of
   * actions: exact action IDs, wildcards such as `number_order.*`, or `*`. Scopes
   * apply only while the organization has enabled IAM. While IAM is disabled, a
   * scoped key does whatever its user may do. A change applies to new requests
   * within five seconds.
   *
   * Its action is `organization_api_keys.update`. The organization owner can always
   * call this endpoint. Once the organization has enabled IAM, so can a user whose
   * roles allow the action. Service account tokens get `403`.
   *
   * @example
   * ```ts
   * const iamAPIKeyScopeResponse =
   *   await client.iam.apiKeys.scopes.create(
   *     'KEY019A6C2E5B7D4F1A8C3E9B0D2F4A6C8E',
   *     {
   *       actions: [
   *         'phone_numbers.list',
   *         'number_order.create',
   *         'number.update',
   *       ],
   *     },
   *   );
   * ```
   */
  create(id: string, body: ScopeCreateParams, options?: RequestOptions): APIPromise<IamAPIKeyScopeResponse> {
    return this._client.post(path`/iam/api_keys/${id}/scopes`, { body, ...options });
  }

  /**
   * Deletes one scope statement. A key left without scope statements is no longer
   * narrowed.
   *
   * Its action is `organization_api_keys.update`. The organization owner can always
   * call this endpoint. Once the organization has enabled IAM, so can a user whose
   * roles allow the action. Service account tokens get `403`.
   *
   * @example
   * ```ts
   * const iamAPIKeyScopeResponse =
   *   await client.iam.apiKeys.scopes.delete(
   *     '9e4a1c7b-2d58-4f63-a0b9-3c6e8d1f5a27',
   *     { id: 'KEY019A6C2E5B7D4F1A8C3E9B0D2F4A6C8E' },
   *   );
   * ```
   */
  delete(
    scopeID: string,
    params: ScopeDeleteParams,
    options?: RequestOptions,
  ): APIPromise<IamAPIKeyScopeResponse> {
    const { id } = params;
    return this._client.delete(path`/iam/api_keys/${id}/scopes/${scopeID}`, options);
  }

  /**
   * Replaces a scope statement's effect and actions. Both are required. A change
   * applies to new requests within five seconds.
   *
   * Its action is `organization_api_keys.update`. The organization owner can always
   * call this endpoint. Once the organization has enabled IAM, so can a user whose
   * roles allow the action. Service account tokens get `403`.
   *
   * @example
   * ```ts
   * const iamAPIKeyScopeResponse =
   *   await client.iam.apiKeys.scopes.update(
   *     '5d2e8f14-6a37-4b9c-8e01-7f3a9c2d4b66',
   *     {
   *       id: 'KEY019A6C2E5B7D4F1A8C3E9B0D2F4A6C8E',
   *       actions: ['phone_numbers.list', 'number_order.*'],
   *       effect: 'allow',
   *     },
   *   );
   * ```
   */
  update(
    scopeID: string,
    params: ScopeUpdateParams,
    options?: RequestOptions,
  ): APIPromise<IamAPIKeyScopeResponse> {
    const { id, ...body } = params;
    return this._client.put(path`/iam/api_keys/${id}/scopes/${scopeID}`, { body, ...options });
  }
}

export type IamAPIKeyScopesDefaultFlatPagination = DefaultFlatPagination<IamAPIKeyScope>;

export interface IamAPIKeyScope {
  /**
   * The scope statement's ID.
   */
  id: string;

  /**
   * Action IDs, wildcards such as `number_order.*`, or `*`.
   */
  actions: Array<string>;

  /**
   * The API key the statement narrows.
   */
  api_key_id: string;

  /**
   * When the statement was created.
   */
  created_at: string;

  /**
   * Whether the statement allows or denies its actions to the key.
   */
  effect: 'allow' | 'deny';

  /**
   * Identifies the type of the resource.
   */
  record_type: 'api_key_scope';

  /**
   * When the statement was last changed.
   */
  updated_at: string;
}

export interface IamAPIKeyScopeResponse {
  data: IamAPIKeyScope;
}

export interface ScopeListParams extends DefaultFlatPaginationParams {}

export interface ScopeCreateParams {
  /**
   * Exact action IDs from `GET /v2/iam/actions`, wildcards such as `number_order.*`,
   * which covers every action ID that starts with `number_order.`, or `*`, which
   * covers every action. Every entry must match the catalog. Duplicates are removed.
   */
  actions: Array<string>;

  /**
   * Whether the statement allows or denies its actions to the key.
   */
  effect?: 'allow' | 'deny';
}

export interface ScopeDeleteParams {
  /**
   * The API key's ID, starting with `KEY`.
   */
  id: string;
}

export interface ScopeUpdateParams {
  /**
   * Path param: The API key's ID, starting with `KEY`.
   */
  id: string;

  /**
   * Body param: Exact action IDs from `GET /v2/iam/actions`, wildcards such as
   * `number_order.*`, which covers every action ID that starts with `number_order.`,
   * or `*`, which covers every action. Every entry must match the catalog.
   * Duplicates are removed.
   */
  actions: Array<string>;

  /**
   * Body param: Whether the statement allows or denies its actions to the key.
   */
  effect: 'allow' | 'deny';
}

export declare namespace Scopes {
  export {
    type IamAPIKeyScope as IamAPIKeyScope,
    type IamAPIKeyScopeResponse as IamAPIKeyScopeResponse,
    type IamAPIKeyScopesDefaultFlatPagination as IamAPIKeyScopesDefaultFlatPagination,
    type ScopeListParams as ScopeListParams,
    type ScopeCreateParams as ScopeCreateParams,
    type ScopeDeleteParams as ScopeDeleteParams,
    type ScopeUpdateParams as ScopeUpdateParams,
  };
}
