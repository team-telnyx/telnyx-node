// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import * as StatementsAPI from './statements';
import {
  IamRoleStatement,
  IamRoleStatementConditions,
  IamRoleStatementResponse,
  IamRoleStatementsDefaultFlatPagination,
  StatementCreateParams,
  StatementDeleteParams,
  StatementListParams,
  StatementUpdateParams,
  Statements,
} from './statements';
import { APIPromise } from '../../../core/api-promise';
import {
  DefaultFlatPagination,
  type DefaultFlatPaginationParams,
  PagePromise,
} from '../../../core/pagination';
import { RequestOptions } from '../../../internal/request-options';
import { path } from '../../../internal/utils/path';

/**
 * Named sets of statements that the organization gives to users and service accounts with grants.
 */
export class Roles extends APIResource {
  statements: StatementsAPI.Statements = new StatementsAPI.Statements(this._client);

  /**
   * Lists the organization's roles, newest first.
   *
   * Its action is `iam_roles.read`. The organization owner can always call this
   * endpoint. Once the organization has enabled IAM, so can a user whose roles allow
   * the action. Service account tokens get `403`.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const iamRole of client.iam.roles.list()) {
   *   // ...
   * }
   * ```
   */
  list(
    query: RoleListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<IamRolesDefaultFlatPagination, IamRole> {
    return this._client.getAPIList('/iam/roles', DefaultFlatPagination<IamRole>, { query, ...options });
  }

  /**
   * Creates a role with a name and an optional description. The name must be unique
   * in the organization, without regard to case. A new role allows nothing until it
   * has a statement. Add statements with `POST /v2/iam/roles/{role_id}/statements`,
   * and give the role to users and service accounts with `POST /v2/iam/grants`.
   *
   * Its action is `iam_roles.create`. The organization owner can always call this
   * endpoint. Once the organization has enabled IAM, so can a user whose roles allow
   * the action. Service account tokens get `403`.
   *
   * @example
   * ```ts
   * const iamRoleResponse = await client.iam.roles.create({
   *   name: 'test-number-provisioner',
   *   description: 'Searches, orders and assigns test numbers',
   * });
   * ```
   */
  create(body: RoleCreateParams, options?: RequestOptions): APIPromise<IamRoleResponse> {
    return this._client.post('/iam/roles', { body, ...options });
  }

  /**
   * Deletes a role and its statements. A role that is still granted to a user or a
   * service account cannot be deleted and answers `409`, so revoke its grants first.
   *
   * Its action is `iam_roles.delete`. The organization owner can always call this
   * endpoint. Once the organization has enabled IAM, so can a user whose roles allow
   * the action. Service account tokens get `403`.
   *
   * @example
   * ```ts
   * const iamRoleResponse = await client.iam.roles.delete(
   *   '2f9c4e71-6a05-4d38-9b1e-c4a7f2d8e530',
   * );
   * ```
   */
  delete(id: string, options?: RequestOptions): APIPromise<IamRoleResponse> {
    return this._client.delete(path`/iam/roles/${id}`, options);
  }

  /**
   * Returns one of the organization's roles. A role of another organization answers
   * `404`.
   *
   * Its action is `iam_roles.read`. The organization owner can always call this
   * endpoint. Once the organization has enabled IAM, so can a user whose roles allow
   * the action. Service account tokens get `403`.
   *
   * @example
   * ```ts
   * const iamRoleResponse = await client.iam.roles.retrieve(
   *   '8c4a9715-0246-4c6f-9eca-390e13bd8af0',
   * );
   * ```
   */
  retrieve(id: string, options?: RequestOptions): APIPromise<IamRoleResponse> {
    return this._client.get(path`/iam/roles/${id}`, options);
  }

  /**
   * Changes a role's name, its description, or both. A field left out keeps its
   * value. What a role allows is changed through its statements.
   *
   * Its action is `iam_roles.update`. The organization owner can always call this
   * endpoint. Once the organization has enabled IAM, so can a user whose roles allow
   * the action. Service account tokens get `403`.
   *
   * @example
   * ```ts
   * const iamRoleResponse = await client.iam.roles.update(
   *   '8c4a9715-0246-4c6f-9eca-390e13bd8af0',
   *   {
   *     description:
   *       'Searches, orders, updates and assigns test numbers',
   *   },
   * );
   * ```
   */
  update(id: string, body: RoleUpdateParams, options?: RequestOptions): APIPromise<IamRoleResponse> {
    return this._client.patch(path`/iam/roles/${id}`, { body, ...options });
  }
}

export type IamRolesDefaultFlatPagination = DefaultFlatPagination<IamRole>;

export interface IamRole {
  /**
   * The role's ID.
   */
  id: string;

  /**
   * When the role was created.
   */
  created_at: string;

  /**
   * What the role is for.
   */
  description: string | null;

  /**
   * The role's name, unique in the organization without regard to case.
   */
  name: string;

  /**
   * The organization the role belongs to.
   */
  organization_id: string;

  /**
   * Identifies the type of the resource.
   */
  record_type: 'iam_role';

  /**
   * When the role was last changed.
   */
  updated_at: string;
}

export interface IamRoleResponse {
  data: IamRole;
}

export interface RoleListParams extends DefaultFlatPaginationParams {}

export interface RoleCreateParams {
  /**
   * The role's name, unique in the organization without regard to case.
   */
  name: string;

  /**
   * What the role is for.
   */
  description?: string | null;
}

export interface RoleUpdateParams {
  /**
   * The role's new description.
   */
  description?: string | null;

  /**
   * The role's new name, unique in the organization without regard to case.
   */
  name?: string;
}

Roles.Statements = Statements;

export declare namespace Roles {
  export {
    type IamRole as IamRole,
    type IamRoleResponse as IamRoleResponse,
    type IamRolesDefaultFlatPagination as IamRolesDefaultFlatPagination,
    type RoleListParams as RoleListParams,
    type RoleCreateParams as RoleCreateParams,
    type RoleUpdateParams as RoleUpdateParams,
  };

  export {
    Statements as Statements,
    type IamRoleStatement as IamRoleStatement,
    type IamRoleStatementConditions as IamRoleStatementConditions,
    type IamRoleStatementResponse as IamRoleStatementResponse,
    type IamRoleStatementsDefaultFlatPagination as IamRoleStatementsDefaultFlatPagination,
    type StatementListParams as StatementListParams,
    type StatementCreateParams as StatementCreateParams,
    type StatementDeleteParams as StatementDeleteParams,
    type StatementUpdateParams as StatementUpdateParams,
  };
}
