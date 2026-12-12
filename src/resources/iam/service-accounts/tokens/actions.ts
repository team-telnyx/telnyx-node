// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../../core/resource';
import * as TokensAPI from './tokens';
import { APIPromise } from '../../../../core/api-promise';
import { RequestOptions } from '../../../../internal/request-options';
import { path } from '../../../../internal/utils/path';

/**
 * The credentials a service account authenticates with.
 */
export class Actions extends APIResource {
  /**
   * Sets a token to `active`. The service account must be active. A token
   * authenticates while it is `active`, its service account is `active`, and it has
   * not expired.
   *
   * Its action is `service_account_tokens.activate`. The organization owner can
   * always call this endpoint. Once the organization has enabled IAM, so can a user
   * whose roles allow the action. Service account tokens get `403`.
   *
   * @example
   * ```ts
   * const iamServiceAccountTokenResponse =
   *   await client.iam.serviceAccounts.tokens.actions.activate(
   *     'SAT01A1D0299A618C233DCFFB31B8490913',
   *     { id: 'e6cd1ff6-6e3a-4ff3-88d5-2234142c1df2' },
   *   );
   * ```
   */
  activate(
    tokenID: string,
    params: ActionActivateParams,
    options?: RequestOptions,
  ): APIPromise<TokensAPI.IamServiceAccountTokenResponse> {
    const { id } = params;
    return this._client.post(path`/iam/service_accounts/${id}/tokens/${tokenID}/actions/activate`, options);
  }

  /**
   * Sets a token to `inactive`, so it stops authenticating until it is activated
   * again. The service account must be active. To stop every token of a service
   * account at once, disable the service account.
   *
   * Its action is `service_account_tokens.deactivate`. The organization owner can
   * always call this endpoint. Once the organization has enabled IAM, so can a user
   * whose roles allow the action. Service account tokens get `403`.
   *
   * @example
   * ```ts
   * const iamServiceAccountTokenResponse =
   *   await client.iam.serviceAccounts.tokens.actions.deactivate(
   *     'SAT01A1D0299A618C233DCFFB31B8490913',
   *     { id: 'e6cd1ff6-6e3a-4ff3-88d5-2234142c1df2' },
   *   );
   * ```
   */
  deactivate(
    tokenID: string,
    params: ActionDeactivateParams,
    options?: RequestOptions,
  ): APIPromise<TokensAPI.IamServiceAccountTokenResponse> {
    const { id } = params;
    return this._client.post(path`/iam/service_accounts/${id}/tokens/${tokenID}/actions/deactivate`, options);
  }
}

export interface ActionActivateParams {
  /**
   * The service account's ID.
   */
  id: string;
}

export interface ActionDeactivateParams {
  /**
   * The service account's ID.
   */
  id: string;
}

export declare namespace Actions {
  export {
    type ActionActivateParams as ActionActivateParams,
    type ActionDeactivateParams as ActionDeactivateParams,
  };
}
