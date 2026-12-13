// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../../core/resource';
import * as ActionsAPI from './actions';
import { ActionActivateParams, ActionDeactivateParams, Actions } from './actions';
import { APIPromise } from '../../../../core/api-promise';
import {
  DefaultFlatPagination,
  type DefaultFlatPaginationParams,
  PagePromise,
} from '../../../../core/pagination';
import { RequestOptions } from '../../../../internal/request-options';
import { path } from '../../../../internal/utils/path';

/**
 * The credentials a service account authenticates with.
 */
export class Tokens extends APIResource {
  actions: ActionsAPI.Actions = new ActionsAPI.Actions(this._client);

  /**
   * Lists a service account's tokens, newest first, without their values. Deleted
   * tokens are not listed.
   *
   * Its action is `service_account_tokens.read`. The organization owner can always
   * call this endpoint. Once the organization has enabled IAM, so can a user whose
   * roles allow the action. Service account tokens get `403`.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const iamServiceAccountToken of client.iam.serviceAccounts.tokens.list(
   *   'e6cd1ff6-6e3a-4ff3-88d5-2234142c1df2',
   * )) {
   *   // ...
   * }
   * ```
   */
  list(
    id: string,
    query: TokenListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<IamServiceAccountTokensDefaultFlatPagination, IamServiceAccountToken> {
    return this._client.getAPIList(
      path`/iam/service_accounts/${id}/tokens`,
      DefaultFlatPagination<IamServiceAccountToken>,
      { query, ...options },
    );
  }

  /**
   * Creates a token for an active service account and returns its value in `token`.
   * The value is shown only in this response, so store it when it is created. The
   * workload sends it as `Authorization: Bearer <token>`. Once the organization has
   * enabled IAM, the service account's roles decide each request it sends. A token
   * without `expires_at` never expires.
   *
   * This endpoint takes an API key or a Mission Control Portal session, not an OAuth
   * access token.
   *
   * Its action is `service_account_tokens.create`. The organization owner can always
   * call this endpoint. Once the organization has enabled IAM, so can a user whose
   * roles allow the action. Service account tokens get `403`.
   *
   * @example
   * ```ts
   * const token =
   *   await client.iam.serviceAccounts.tokens.create(
   *     'e6cd1ff6-6e3a-4ff3-88d5-2234142c1df2',
   *     {
   *       name: 'release-pipeline',
   *       expires_at: '2027-05-24T00:00:00Z',
   *       tags: ['ci'],
   *     },
   *   );
   * ```
   */
  create(id: string, body: TokenCreateParams, options?: RequestOptions): APIPromise<TokenCreateResponse> {
    return this._client.post(path`/iam/service_accounts/${id}/tokens`, { body, ...options });
  }

  /**
   * Deletes a token. A deleted token no longer authenticates and cannot be activated
   * again.
   *
   * Its action is `service_account_tokens.delete`. The organization owner can always
   * call this endpoint. Once the organization has enabled IAM, so can a user whose
   * roles allow the action. Service account tokens get `403`.
   *
   * @example
   * ```ts
   * const iamServiceAccountTokenResponse =
   *   await client.iam.serviceAccounts.tokens.delete(
   *     'SAT01A1D0299A618C233DCFFB31B8490913',
   *     { id: 'e6cd1ff6-6e3a-4ff3-88d5-2234142c1df2' },
   *   );
   * ```
   */
  delete(
    tokenID: string,
    params: TokenDeleteParams,
    options?: RequestOptions,
  ): APIPromise<IamServiceAccountTokenResponse> {
    const { id } = params;
    return this._client.delete(path`/iam/service_accounts/${id}/tokens/${tokenID}`, options);
  }

  /**
   * Returns one token of a service account, without its value.
   *
   * Its action is `service_account_tokens.read`. The organization owner can always
   * call this endpoint. Once the organization has enabled IAM, so can a user whose
   * roles allow the action. Service account tokens get `403`.
   *
   * @example
   * ```ts
   * const iamServiceAccountTokenResponse =
   *   await client.iam.serviceAccounts.tokens.retrieve(
   *     'SAT01A1D0299A618C233DCFFB31B8490913',
   *     { id: 'e6cd1ff6-6e3a-4ff3-88d5-2234142c1df2' },
   *   );
   * ```
   */
  retrieve(
    tokenID: string,
    params: TokenRetrieveParams,
    options?: RequestOptions,
  ): APIPromise<IamServiceAccountTokenResponse> {
    const { id } = params;
    return this._client.get(path`/iam/service_accounts/${id}/tokens/${tokenID}`, options);
  }

  /**
   * Changes a token's name, its tags, or both. A field left out keeps its value. The
   * service account must be active.
   *
   * Its action is `service_account_tokens.update`. The organization owner can always
   * call this endpoint. Once the organization has enabled IAM, so can a user whose
   * roles allow the action. Service account tokens get `403`.
   *
   * @example
   * ```ts
   * const iamServiceAccountTokenResponse =
   *   await client.iam.serviceAccounts.tokens.update(
   *     'SAT01A1D0299A618C233DCFFB31B8490913',
   *     {
   *       id: 'e6cd1ff6-6e3a-4ff3-88d5-2234142c1df2',
   *       tags: ['ci', 'numbers'],
   *     },
   *   );
   * ```
   */
  update(
    tokenID: string,
    params: TokenUpdateParams,
    options?: RequestOptions,
  ): APIPromise<IamServiceAccountTokenResponse> {
    const { id, ...body } = params;
    return this._client.patch(path`/iam/service_accounts/${id}/tokens/${tokenID}`, { body, ...options });
  }
}

export type IamServiceAccountTokensDefaultFlatPagination = DefaultFlatPagination<IamServiceAccountToken>;

export interface IamServiceAccountToken {
  /**
   * The token's ID, starting with `SAT`.
   */
  id: string;

  /**
   * When the token was created.
   */
  created_at: string;

  /**
   * When the token expires. `null` for a token that never expires. When IAM lifetime
   * enforcement applies, creation requires an explicit expiry within
   * service_account_token_rules.max_lifetime_days from creation. Existing tokens are
   * not rewritten.
   */
  expires_at: string | null;

  /**
   * When the token last authenticated a request. `null` until it is used.
   */
  last_used_at: string | null;

  /**
   * The token's name, unique among the service account's tokens.
   */
  name: string;

  /**
   * Identifies the type of the resource.
   */
  record_type: 'service_account_token';

  /**
   * The service account the token belongs to.
   */
  service_account_id: string;

  /**
   * `inactive` once the token is deactivated, and `expired` once its `expires_at`
   * has passed.
   */
  status: 'active' | 'inactive' | 'expired';

  /**
   * Labels for grouping and filtering tokens.
   */
  tags: Array<string>;

  /**
   * When the token was last changed.
   */
  updated_at: string;
}

export interface IamServiceAccountTokenResponse {
  data: IamServiceAccountToken;
}

export interface TokenCreateResponse {
  data: TokenCreateResponse.Data;
}

export namespace TokenCreateResponse {
  export interface Data {
    /**
     * The token's ID, starting with `SAT`.
     */
    id: string;

    /**
     * The token's value, `<id>_<secret>`. It is returned only in this response.
     */
    token: string;

    /**
     * When the token was created.
     */
    created_at: string;

    /**
     * When the token expires. `null` for a token that never expires.
     */
    expires_at: string | null;

    /**
     * When the token last authenticated a request. `null` until it is used.
     */
    last_used_at: string | null;

    /**
     * The token's name, unique among the service account's tokens.
     */
    name: string;

    /**
     * Identifies the type of the resource.
     */
    record_type: 'service_account_token';

    /**
     * The service account the token belongs to.
     */
    service_account_id: string;

    /**
     * `inactive` once the token is deactivated, and `expired` once its `expires_at`
     * has passed.
     */
    status: 'active' | 'inactive' | 'expired';

    /**
     * Labels for grouping and filtering tokens.
     */
    tags: Array<string>;

    /**
     * When the token was last changed.
     */
    updated_at: string;
  }
}

export interface TokenListParams extends DefaultFlatPaginationParams {
  /**
   * Keeps the tokens whose name contains this text, without regard to case.
   */
  'filter[name][contains]'?: string;

  /**
   * Keeps the tokens with these statuses. One value, or several separated by commas.
   */
  'filter[status]'?: Array<'active' | 'inactive' | 'expired'>;

  /**
   * Keeps the tokens with at least one of these tags. Repeat the parameter for each
   * tag.
   */
  'filter[tags][overlaps]'?: Array<string>;

  /**
   * `true` keeps the tokens that have authenticated a request, and `false` the
   * tokens never used.
   */
  'filter[used]'?: boolean;
}

export interface TokenCreateParams {
  /**
   * The token's name, unique among the service account's tokens.
   */
  name: string;

  /**
   * When the token expires, in the future. Leave it out for a token that never
   * expires. When IAM lifetime enforcement applies, creation requires an explicit
   * expiry within service_account_token_rules.max_lifetime_days from creation.
   * Existing tokens are not rewritten.
   */
  expires_at?: string | null;

  /**
   * Up to 10 labels for grouping and filtering tokens, each up to 150 characters.
   */
  tags?: Array<string>;
}

export interface TokenDeleteParams {
  /**
   * The service account's ID.
   */
  id: string;
}

export interface TokenRetrieveParams {
  /**
   * The service account's ID.
   */
  id: string;
}

export interface TokenUpdateParams {
  /**
   * Path param: The service account's ID.
   */
  id: string;

  /**
   * Body param: The token's name, unique among the service account's tokens.
   */
  name?: string;

  /**
   * Body param: Up to 10 labels for grouping and filtering tokens, each up to 150
   * characters.
   */
  tags?: Array<string>;
}

Tokens.Actions = Actions;

export declare namespace Tokens {
  export {
    type IamServiceAccountToken as IamServiceAccountToken,
    type IamServiceAccountTokenResponse as IamServiceAccountTokenResponse,
    type TokenCreateResponse as TokenCreateResponse,
    type IamServiceAccountTokensDefaultFlatPagination as IamServiceAccountTokensDefaultFlatPagination,
    type TokenListParams as TokenListParams,
    type TokenCreateParams as TokenCreateParams,
    type TokenDeleteParams as TokenDeleteParams,
    type TokenRetrieveParams as TokenRetrieveParams,
    type TokenUpdateParams as TokenUpdateParams,
  };

  export {
    Actions as Actions,
    type ActionActivateParams as ActionActivateParams,
    type ActionDeactivateParams as ActionDeactivateParams,
  };
}
