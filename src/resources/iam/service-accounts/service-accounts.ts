// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import * as ActionsAPI from './actions';
import { Actions } from './actions';
import * as FederatedCredentialsAPI from './federated-credentials';
import {
  FederatedCredentialCreateParams,
  FederatedCredentialDeleteParams,
  FederatedCredentialListParams,
  FederatedCredentials,
  IamServiceAccountFederatedCredential,
  IamServiceAccountFederatedCredentialGitHubParams,
  IamServiceAccountFederatedCredentialResponse,
  IamServiceAccountFederatedCredentialsDefaultFlatPagination,
} from './federated-credentials';
import * as TokensAPI from './tokens/tokens';
import {
  IamServiceAccountToken,
  IamServiceAccountTokenResponse,
  IamServiceAccountTokensDefaultFlatPagination,
  TokenCreateParams,
  TokenCreateResponse,
  TokenDeleteParams,
  TokenListParams,
  TokenRetrieveParams,
  TokenUpdateParams,
  Tokens,
} from './tokens/tokens';
import { APIPromise } from '../../../core/api-promise';
import {
  DefaultFlatPagination,
  type DefaultFlatPaginationParams,
  PagePromise,
} from '../../../core/pagination';
import { RequestOptions } from '../../../internal/request-options';
import { path } from '../../../internal/utils/path';

/**
 * Principals for workloads, such as servers, pipelines, and integrations.
 */
export class ServiceAccounts extends APIResource {
  actions: ActionsAPI.Actions = new ActionsAPI.Actions(this._client);
  tokens: TokensAPI.Tokens = new TokensAPI.Tokens(this._client);
  federatedCredentials: FederatedCredentialsAPI.FederatedCredentials =
    new FederatedCredentialsAPI.FederatedCredentials(this._client);

  /**
   * Lists the organization's service accounts, newest first. Deleted service
   * accounts are not listed.
   *
   * Its action is `service_accounts.read`. The organization owner can always call
   * this endpoint. Once the organization has enabled IAM, so can a user whose roles
   * allow the action. Service account tokens get `403`.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const iamServiceAccount of client.iam.serviceAccounts.list()) {
   *   // ...
   * }
   * ```
   */
  list(
    query: ServiceAccountListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<IamServiceAccountsDefaultFlatPagination, IamServiceAccount> {
    return this._client.getAPIList('/iam/service_accounts', DefaultFlatPagination<IamServiceAccount>, {
      query,
      ...options,
    });
  }

  /**
   * Creates a service account, a principal for a workload such as a server, a
   * pipeline, or an integration. It starts `active` and authenticates with tokens of
   * its own, created at `POST /v2/iam/service_accounts/{id}/tokens`. Give it roles
   * with `POST /v2/iam/grants`.
   *
   * Its action is `service_accounts.create`. The organization owner can always call
   * this endpoint. Once the organization has enabled IAM, so can a user whose roles
   * allow the action. Service account tokens get `403`.
   *
   * @example
   * ```ts
   * const iamServiceAccountResponse =
   *   await client.iam.serviceAccounts.create({
   *     name: 'test-number-ci',
   *     description:
   *       'Orders test numbers from the release pipeline',
   *   });
   * ```
   */
  create(body: ServiceAccountCreateParams, options?: RequestOptions): APIPromise<IamServiceAccountResponse> {
    return this._client.post('/iam/service_accounts', { body, ...options });
  }

  /**
   * Deletes a service account and every token it holds. A deleted service account is
   * no longer listed, and its tokens no longer authenticate.
   *
   * Its action is `service_accounts.delete`. The organization owner can always call
   * this endpoint. Once the organization has enabled IAM, so can a user whose roles
   * allow the action. Service account tokens get `403`.
   *
   * @example
   * ```ts
   * const iamServiceAccountResponse =
   *   await client.iam.serviceAccounts.delete(
   *     'e6cd1ff6-6e3a-4ff3-88d5-2234142c1df2',
   *   );
   * ```
   */
  delete(id: string, options?: RequestOptions): APIPromise<IamServiceAccountResponse> {
    return this._client.delete(path`/iam/service_accounts/${id}`, options);
  }

  /**
   * Returns one of the organization's service accounts.
   *
   * Its action is `service_accounts.read`. The organization owner can always call
   * this endpoint. Once the organization has enabled IAM, so can a user whose roles
   * allow the action. Service account tokens get `403`.
   *
   * @example
   * ```ts
   * const iamServiceAccountResponse =
   *   await client.iam.serviceAccounts.retrieve(
   *     'e6cd1ff6-6e3a-4ff3-88d5-2234142c1df2',
   *   );
   * ```
   */
  retrieve(id: string, options?: RequestOptions): APIPromise<IamServiceAccountResponse> {
    return this._client.get(path`/iam/service_accounts/${id}`, options);
  }

  /**
   * Changes a service account's name, its description, or both. A field left out
   * keeps its value.
   *
   * Its action is `service_accounts.update`. The organization owner can always call
   * this endpoint. Once the organization has enabled IAM, so can a user whose roles
   * allow the action. Service account tokens get `403`.
   *
   * @example
   * ```ts
   * const iamServiceAccountResponse =
   *   await client.iam.serviceAccounts.update(
   *     'e6cd1ff6-6e3a-4ff3-88d5-2234142c1df2',
   *     { name: 'release-ci' },
   *   );
   * ```
   */
  update(
    id: string,
    body: ServiceAccountUpdateParams,
    options?: RequestOptions,
  ): APIPromise<IamServiceAccountResponse> {
    return this._client.patch(path`/iam/service_accounts/${id}`, { body, ...options });
  }
}

export type IamServiceAccountsDefaultFlatPagination = DefaultFlatPagination<IamServiceAccount>;

export interface IamServiceAccount {
  /**
   * The service account's ID.
   */
  id: string;

  /**
   * Actions the service account holds directly, from before IAM. They no longer
   * apply once the organization has enabled IAM.
   */
  action_ids: Array<string>;

  /**
   * When the service account was created.
   */
  created_at: string;

  /**
   * What the service account is for.
   */
  description: string | null;

  /**
   * The service account's name, unique among the organization's service accounts.
   */
  name: string;

  /**
   * The organization the service account belongs to.
   */
  organization_id: string;

  /**
   * Identifies the type of the resource.
   */
  record_type: 'service_account';

  /**
   * Telnyx roles the service account holds directly, from before IAM. These are not
   * IAM roles, and they no longer apply once the organization has enabled IAM.
   */
  role_ids: Array<string>;

  /**
   * `inactive` once the service account is disabled. Its tokens authenticate only
   * while it is `active`.
   */
  status: 'active' | 'inactive';

  /**
   * When the service account was last changed.
   */
  updated_at: string;
}

export interface IamServiceAccountResponse {
  data: IamServiceAccount;
}

export interface ServiceAccountListParams extends DefaultFlatPaginationParams {
  /**
   * Keeps the service accounts whose name contains this text, without regard to
   * case.
   */
  'filter[name][contains]'?: string;

  /**
   * Keeps the service accounts with these statuses. One value, or several separated
   * by commas.
   */
  'filter[status]'?: Array<'active' | 'inactive'>;
}

export interface ServiceAccountCreateParams {
  /**
   * The service account's name, unique among the organization's service accounts.
   */
  name: string;

  /**
   * What the service account is for.
   */
  description?: string | null;
}

export interface ServiceAccountUpdateParams {
  /**
   * What the service account is for.
   */
  description?: string | null;

  /**
   * The service account's name, unique among the organization's service accounts.
   */
  name?: string;
}

ServiceAccounts.Actions = Actions;
ServiceAccounts.Tokens = Tokens;
ServiceAccounts.FederatedCredentials = FederatedCredentials;

export declare namespace ServiceAccounts {
  export {
    type IamServiceAccount as IamServiceAccount,
    type IamServiceAccountResponse as IamServiceAccountResponse,
    type IamServiceAccountsDefaultFlatPagination as IamServiceAccountsDefaultFlatPagination,
    type ServiceAccountListParams as ServiceAccountListParams,
    type ServiceAccountCreateParams as ServiceAccountCreateParams,
    type ServiceAccountUpdateParams as ServiceAccountUpdateParams,
  };

  export { Actions as Actions };

  export {
    Tokens as Tokens,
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
    FederatedCredentials as FederatedCredentials,
    type IamServiceAccountFederatedCredential as IamServiceAccountFederatedCredential,
    type IamServiceAccountFederatedCredentialGitHubParams as IamServiceAccountFederatedCredentialGitHubParams,
    type IamServiceAccountFederatedCredentialResponse as IamServiceAccountFederatedCredentialResponse,
    type IamServiceAccountFederatedCredentialsDefaultFlatPagination as IamServiceAccountFederatedCredentialsDefaultFlatPagination,
    type FederatedCredentialListParams as FederatedCredentialListParams,
    type FederatedCredentialCreateParams as FederatedCredentialCreateParams,
    type FederatedCredentialDeleteParams as FederatedCredentialDeleteParams,
  };
}
