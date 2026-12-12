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
 * Which workloads outside Telnyx, such as a GitHub Actions workflow, act as a service account with the token their own platform signs.
 */
export class FederatedCredentials extends APIResource {
  /**
   * Lists a service account's federated credentials.
   *
   * Its action is `service_accounts.read`. The organization owner can always call
   * this endpoint. Once the organization has enabled IAM, so can a user whose roles
   * allow the action. Service account tokens get `403`.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const iamServiceAccountFederatedCredential of client.iam.serviceAccounts.federatedCredentials.list(
   *   'e6cd1ff6-6e3a-4ff3-88d5-2234142c1df2',
   * )) {
   *   // ...
   * }
   * ```
   */
  list(
    id: string,
    query: FederatedCredentialListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<
    IamServiceAccountFederatedCredentialsDefaultFlatPagination,
    IamServiceAccountFederatedCredential
  > {
    return this._client.getAPIList(
      path`/iam/service_accounts/${id}/federated_credentials`,
      DefaultFlatPagination<IamServiceAccountFederatedCredential>,
      { query, ...options },
    );
  }

  /**
   * Adds a federated credential to an active service account. A federated credential
   * names GitHub Actions workflow runs of a repository. A token GitHub signs for one
   * of those runs then authenticates as the service account, when its audience is
   * `https://api.telnyx.com/v2/iam/service_accounts/{id}`, so the workload stores no
   * Telnyx credential.
   *
   * This endpoint takes an API key or a Mission Control Portal session, not an OAuth
   * access token.
   *
   * Its action is `service_accounts.update`. The organization owner can always call
   * this endpoint. Once the organization has enabled IAM, so can a user whose roles
   * allow the action. Service account tokens get `403`.
   *
   * @example
   * ```ts
   * const iamServiceAccountFederatedCredentialResponse =
   *   await client.iam.serviceAccounts.federatedCredentials.create(
   *     'e6cd1ff6-6e3a-4ff3-88d5-2234142c1df2',
   *     {
   *       params: {
   *         owner: 'acme',
   *         repository: 'voice-ivr',
   *         ref: 'refs/heads/main',
   *       },
   *       type: 'github',
   *     },
   *   );
   * ```
   */
  create(
    id: string,
    body: FederatedCredentialCreateParams,
    options?: RequestOptions,
  ): APIPromise<IamServiceAccountFederatedCredentialResponse> {
    return this._client.post(path`/iam/service_accounts/${id}/federated_credentials`, { body, ...options });
  }

  /**
   * Deletes a federated credential. Tokens of the workloads it named no longer
   * authenticate as the service account, unless another of its federated credentials
   * names them.
   *
   * Its action is `service_accounts.update`. The organization owner can always call
   * this endpoint. Once the organization has enabled IAM, so can a user whose roles
   * allow the action. Service account tokens get `403`.
   *
   * @example
   * ```ts
   * const iamServiceAccountFederatedCredentialResponse =
   *   await client.iam.serviceAccounts.federatedCredentials.delete(
   *     '7c9e6679-7425-40de-944b-e07fc1f90ae7',
   *     { id: 'e6cd1ff6-6e3a-4ff3-88d5-2234142c1df2' },
   *   );
   * ```
   */
  delete(
    credentialID: string,
    params: FederatedCredentialDeleteParams,
    options?: RequestOptions,
  ): APIPromise<IamServiceAccountFederatedCredentialResponse> {
    const { id } = params;
    return this._client.delete(
      path`/iam/service_accounts/${id}/federated_credentials/${credentialID}`,
      options,
    );
  }
}

export type IamServiceAccountFederatedCredentialsDefaultFlatPagination =
  DefaultFlatPagination<IamServiceAccountFederatedCredential>;

export interface IamServiceAccountFederatedCredential {
  /**
   * The federated credential's ID.
   */
  id: string;

  /**
   * When the federated credential was added.
   */
  created_at: string;

  /**
   * The GitHub Actions workflow runs a federated credential of type `github` names.
   */
  params: IamServiceAccountFederatedCredentialGitHubParams;

  /**
   * Identifies the type of the resource.
   */
  record_type: 'service_account_federated_credential';

  /**
   * The ID of the service account the workloads act as.
   */
  service_account_id: string;

  /**
   * The platform that signs the workloads' tokens.
   */
  type: 'github';

  /**
   * When the federated credential last changed.
   */
  updated_at: string;
}

/**
 * The GitHub Actions workflow runs a federated credential of type `github` names.
 */
export interface IamServiceAccountFederatedCredentialGitHubParams {
  /**
   * The name of the GitHub user or organization that owns the repository, compared
   * without regard to case.
   */
  owner: string;

  /**
   * The repository's name, without the owner, compared without regard to case.
   */
  repository: string;

  /**
   * The Git ref the workflow must run on, such as `refs/heads/main`. Leave it out
   * for any ref.
   */
  ref?: string | null;
}

export interface IamServiceAccountFederatedCredentialResponse {
  data: IamServiceAccountFederatedCredential;
}

export interface FederatedCredentialListParams extends DefaultFlatPaginationParams {}

export interface FederatedCredentialCreateParams {
  /**
   * The GitHub Actions workflow runs a federated credential of type `github` names.
   */
  params: IamServiceAccountFederatedCredentialGitHubParams;

  /**
   * The platform that signs the workloads' tokens.
   */
  type: 'github';
}

export interface FederatedCredentialDeleteParams {
  /**
   * The service account's ID.
   */
  id: string;
}

export declare namespace FederatedCredentials {
  export {
    type IamServiceAccountFederatedCredential as IamServiceAccountFederatedCredential,
    type IamServiceAccountFederatedCredentialGitHubParams as IamServiceAccountFederatedCredentialGitHubParams,
    type IamServiceAccountFederatedCredentialResponse as IamServiceAccountFederatedCredentialResponse,
    type IamServiceAccountFederatedCredentialsDefaultFlatPagination as IamServiceAccountFederatedCredentialsDefaultFlatPagination,
    type FederatedCredentialListParams as FederatedCredentialListParams,
    type FederatedCredentialCreateParams as FederatedCredentialCreateParams,
    type FederatedCredentialDeleteParams as FederatedCredentialDeleteParams,
  };
}
