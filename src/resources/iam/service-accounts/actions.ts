// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import * as ServiceAccountsAPI from './service-accounts';
import { APIPromise } from '../../../core/api-promise';
import { RequestOptions } from '../../../internal/request-options';
import { path } from '../../../internal/utils/path';

/**
 * Principals for workloads, such as servers, pipelines, and integrations.
 */
export class Actions extends APIResource {
  /**
   * Sets a service account to `inactive` and deactivates every active token it
   * holds, so none of them authenticates until the service account is enabled and
   * each token is activated again.
   *
   * Its action is `service_accounts.disable`. The organization owner can always call
   * this endpoint. Once the organization has enabled IAM, so can a user whose roles
   * allow the action. Service account tokens get `403`.
   *
   * @example
   * ```ts
   * const iamServiceAccountResponse =
   *   await client.iam.serviceAccounts.actions.disable(
   *     'e6cd1ff6-6e3a-4ff3-88d5-2234142c1df2',
   *   );
   * ```
   */
  disable(id: string, options?: RequestOptions): APIPromise<ServiceAccountsAPI.IamServiceAccountResponse> {
    return this._client.post(path`/iam/service_accounts/${id}/actions/disable`, options);
  }

  /**
   * Sets a service account back to `active`. Its tokens keep their status, so a
   * token that was deactivated, including by
   * `POST /v2/iam/service_accounts/{id}/actions/disable`, stays `inactive` until it
   * is activated.
   *
   * Its action is `service_accounts.enable`. The organization owner can always call
   * this endpoint. Once the organization has enabled IAM, so can a user whose roles
   * allow the action. Service account tokens get `403`.
   *
   * @example
   * ```ts
   * const iamServiceAccountResponse =
   *   await client.iam.serviceAccounts.actions.enable(
   *     'e6cd1ff6-6e3a-4ff3-88d5-2234142c1df2',
   *   );
   * ```
   */
  enable(id: string, options?: RequestOptions): APIPromise<ServiceAccountsAPI.IamServiceAccountResponse> {
    return this._client.post(path`/iam/service_accounts/${id}/actions/enable`, options);
  }
}
