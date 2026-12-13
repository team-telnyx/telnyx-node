// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import * as ActionsAPI from './actions';
import { Actions } from './actions';
import * as ScopesAPI from './scopes';
import {
  IamAPIKeyScope,
  IamAPIKeyScopeResponse,
  IamAPIKeyScopesDefaultFlatPagination,
  ScopeCreateParams,
  ScopeDeleteParams,
  ScopeListParams,
  ScopeUpdateParams,
  Scopes,
} from './scopes';
import { APIPromise } from '../../../core/api-promise';
import {
  DefaultFlatPagination,
  type DefaultFlatPaginationParams,
  PagePromise,
} from '../../../core/pagination';
import { RequestOptions } from '../../../internal/request-options';
import { path } from '../../../internal/utils/path';

/**
 * The API keys of every user of the organization, the owner's included.
 */
export class APIKeys extends APIResource {
  actions: ActionsAPI.Actions = new ActionsAPI.Actions(this._client);
  scopes: ScopesAPI.Scopes = new ScopesAPI.Scopes(this._client);

  /**
   * Lists the API keys of every user of the organization, the owner's included,
   * newest first, with each key's user, status, and when it was last used. Deleted
   * keys and the keys of blocked users are not listed. API keys are created in
   * Mission Control Portal or at `POST /v2/api_keys`, and a key's value is never
   * returned here.
   *
   * Its action is `organization_api_keys.read`. The organization owner can always
   * call this endpoint. Once the organization has enabled IAM, so can a user whose
   * roles allow the action. Service account tokens get `403`.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const iamAPIKey of client.iam.apiKeys.list()) {
   *   // ...
   * }
   * ```
   */
  list(
    query: APIKeyListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<IamAPIKeysDefaultFlatPagination, IamAPIKey> {
    return this._client.getAPIList('/iam/api_keys', DefaultFlatPagination<IamAPIKey>, { query, ...options });
  }

  /**
   * Deletes an API key of any user of the organization, which revokes it for good.
   * The response shows the key as it was just before the deletion.
   *
   * Its action is `organization_api_keys.delete`. The organization owner can always
   * call this endpoint. Once the organization has enabled IAM, so can a user whose
   * roles allow the action. Service account tokens get `403`.
   *
   * @example
   * ```ts
   * const iamAPIKeyResponse = await client.iam.apiKeys.delete(
   *   'KEY019A6C2E5B7D4F1A8C3E9B0D2F4A6C8E',
   * );
   * ```
   */
  delete(id: string, options?: RequestOptions): APIPromise<IamAPIKeyResponse> {
    return this._client.delete(path`/iam/api_keys/${id}`, options);
  }
}

export type IamAPIKeysDefaultFlatPagination = DefaultFlatPagination<IamAPIKey>;

export interface IamAPIKey {
  /**
   * The API key's ID, starting with `KEY`. It is the part of the key before the `_`.
   */
  id: string;

  /**
   * When the key was created.
   */
  created_at: string;

  /**
   * When the key expires. `null` for a key that never expires.
   */
  expires_at: string | null;

  /**
   * When the key last authenticated a request. `null` until it is used.
   */
  last_used_at: string | null;

  /**
   * The organization the key belongs to.
   */
  organization_id: string;

  /**
   * Identifies the type of the resource.
   */
  record_type: 'api_key';

  /**
   * The key's status.
   */
  status: 'active' | 'inactive' | 'expired' | 'deleted';

  /**
   * Labels the key's user set on it.
   */
  tags: Array<string>;

  /**
   * When the key was last changed.
   */
  updated_at: string;

  /**
   * The user the key belongs to.
   */
  user_id: string;
}

export interface IamAPIKeyResponse {
  data: IamAPIKey;
}

export interface APIKeyListParams extends DefaultFlatPaginationParams {
  /**
   * Keeps the keys with these statuses. One value, or several separated by commas.
   */
  'filter[status]'?: Array<'active' | 'inactive'>;

  /**
   * Leaves out the keys with this status.
   */
  'filter[status][ne]'?: 'active' | 'inactive';

  /**
   * Keeps the keys of this user.
   */
  'filter[user_id]'?: string;
}

APIKeys.Actions = Actions;
APIKeys.Scopes = Scopes;

export declare namespace APIKeys {
  export {
    type IamAPIKey as IamAPIKey,
    type IamAPIKeyResponse as IamAPIKeyResponse,
    type IamAPIKeysDefaultFlatPagination as IamAPIKeysDefaultFlatPagination,
    type APIKeyListParams as APIKeyListParams,
  };

  export { Actions as Actions };

  export {
    Scopes as Scopes,
    type IamAPIKeyScope as IamAPIKeyScope,
    type IamAPIKeyScopeResponse as IamAPIKeyScopeResponse,
    type IamAPIKeyScopesDefaultFlatPagination as IamAPIKeyScopesDefaultFlatPagination,
    type ScopeListParams as ScopeListParams,
    type ScopeCreateParams as ScopeCreateParams,
    type ScopeDeleteParams as ScopeDeleteParams,
    type ScopeUpdateParams as ScopeUpdateParams,
  };
}
