// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import { APIPromise } from '../../core/api-promise';
import { DefaultFlatPagination, type DefaultFlatPaginationParams, PagePromise } from '../../core/pagination';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

/**
 * Which users and service accounts hold which roles.
 */
export class Grants extends APIResource {
  /**
   * Lists the organization's grants, newest first. Filter by role to see who holds
   * it, or by principal to see the roles a user or a service account holds.
   *
   * Its action is `iam_grants.read`. The organization owner can always call this
   * endpoint. Once the organization has enabled IAM, so can a user whose roles allow
   * the action. Service account tokens get `403`.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const iamGrant of client.iam.grants.list()) {
   *   // ...
   * }
   * ```
   */
  list(
    query: GrantListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<IamGrantsDefaultFlatPagination, IamGrant> {
    return this._client.getAPIList('/iam/grants', DefaultFlatPagination<IamGrant>, { query, ...options });
  }

  /**
   * Grants a role to a user, a service account, or a Mission Control organization
   * group of the organization. A principal can hold at most 10 roles, and the
   * organization owner cannot hold grants. Groups and their active members sync from
   * Mission Control every five minutes, keeping their Mission Control UUIDs.
   *
   * Its action is `iam_grants.create`. The organization owner can always call this
   * endpoint. Once the organization has enabled IAM, so can a user whose roles allow
   * the action. Service account tokens get `403`.
   *
   * @example
   * ```ts
   * const iamGrantResponse = await client.iam.grants.create({
   *   principal_id: 'e6cd1ff6-6e3a-4ff3-88d5-2234142c1df2',
   *   principal_type: 'service_account',
   *   role_id: '8c4a9715-0246-4c6f-9eca-390e13bd8af0',
   * });
   * ```
   */
  create(body: GrantCreateParams, options?: RequestOptions): APIPromise<IamGrantResponse> {
    return this._client.post('/iam/grants', { body, ...options });
  }

  /**
   * Revokes a grant, so the principal no longer holds the role. While IAM is
   * enabled, a user or a service account left without grants is refused every
   * action, apart from the seven actions a user signed in with a session or an OAuth
   * token always keeps: `account_levels.read`, `in_app_notification.read`,
   * `organization.read`, `self.read`, `self.update`, `whoami.read`, and
   * `workspace.read`. A change applies to new requests within five seconds.
   *
   * Its action is `iam_grants.delete`. The organization owner can always call this
   * endpoint. Once the organization has enabled IAM, so can a user whose roles allow
   * the action. Service account tokens get `403`.
   *
   * @example
   * ```ts
   * const iamGrantResponse = await client.iam.grants.delete(
   *   'c93f1a5e-7b24-4d86-9e0a-1f5b3c7d2e48',
   * );
   * ```
   */
  delete(id: string, options?: RequestOptions): APIPromise<IamGrantResponse> {
    return this._client.delete(path`/iam/grants/${id}`, options);
  }
}

export type IamGrantsDefaultFlatPagination = DefaultFlatPagination<IamGrant>;

export interface IamGrant {
  /**
   * The grant's ID.
   */
  id: string;

  /**
   * When the grant was created.
   */
  created_at: string;

  /**
   * The organization the grant belongs to.
   */
  organization_id: string;

  /**
   * The ID of the user, service account, or Mission Control organization group (UUID
   * from `GET /v2/organizations/groups`), in lower case as the API returns it.
   */
  principal_id: string;

  /**
   * Whether the principal is a user, a service account, or a group.
   */
  principal_type: 'user' | 'service_account' | 'group';

  /**
   * Identifies the type of the resource.
   */
  record_type: 'iam_grant';

  /**
   * The granted role.
   */
  role_id: string;

  /**
   * When the grant was last changed.
   */
  updated_at: string;
}

export interface IamGrantResponse {
  data: IamGrant;
}

export interface GrantListParams extends DefaultFlatPaginationParams {
  /**
   * Keeps the grants to this user or service account.
   */
  'filter[principal_id]'?: string;

  /**
   * Keep grants for this principal type: `user`, `service_account`, or `group`.
   */
  'filter[principal_type]'?: 'user' | 'service_account' | 'group';

  /**
   * Keeps the grants of this role.
   */
  'filter[role_id]'?: string;
}

export interface GrantCreateParams {
  /**
   * The ID of the user, service account, or Mission Control organization group (UUID
   * from `GET /v2/organizations/groups`), in lower case as the API returns it.
   */
  principal_id: string;

  /**
   * Whether the principal is a user, a service account, or a group.
   */
  principal_type: 'user' | 'service_account' | 'group';

  /**
   * The role to grant, one of the organization's roles.
   */
  role_id: string;
}

export declare namespace Grants {
  export {
    type IamGrant as IamGrant,
    type IamGrantResponse as IamGrantResponse,
    type IamGrantsDefaultFlatPagination as IamGrantsDefaultFlatPagination,
    type GrantListParams as GrantListParams,
    type GrantCreateParams as GrantCreateParams,
  };
}
