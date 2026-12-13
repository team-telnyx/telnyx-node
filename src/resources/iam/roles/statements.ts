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
 * The statements of a role, each allowing or denying a list of actions.
 */
export class Statements extends APIResource {
  /**
   * Lists a role's statements, oldest first.
   *
   * Its action is `iam_roles.read`. The organization owner can always call this
   * endpoint. Once the organization has enabled IAM, so can a user whose roles allow
   * the action. Service account tokens get `403`.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const iamRoleStatement of client.iam.roles.statements.list(
   *   '8c4a9715-0246-4c6f-9eca-390e13bd8af0',
   * )) {
   *   // ...
   * }
   * ```
   */
  list(
    roleID: string,
    query: StatementListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<IamRoleStatementsDefaultFlatPagination, IamRoleStatement> {
    return this._client.getAPIList(
      path`/iam/roles/${roleID}/statements`,
      DefaultFlatPagination<IamRoleStatement>,
      { query, ...options },
    );
  }

  /**
   * Adds one statement to a role. A statement has an effect, `allow` unless it says
   * `deny`, and a list of actions: exact action IDs, wildcards such as
   * `number_order.*`, or `*`. Every entry must match the catalog, and there is no
   * upper limit on the number of entries. A role can hold both an allow and a deny,
   * such as an allow of `number.*` and a deny of `number.delete`. A statement can
   * also carry `conditions.ip`, a list of IPv4 or IPv6 addresses or CIDR ranges, and
   * then applies only to requests from those addresses. A change applies to new
   * requests within five seconds.
   *
   * Its action is `iam_roles.update`. The organization owner can always call this
   * endpoint. Once the organization has enabled IAM, so can a user whose roles allow
   * the action. Service account tokens get `403`.
   *
   * @example
   * ```ts
   * const iamRoleStatementResponse =
   *   await client.iam.roles.statements.create(
   *     '8c4a9715-0246-4c6f-9eca-390e13bd8af0',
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
  create(
    roleID: string,
    body: StatementCreateParams,
    options?: RequestOptions,
  ): APIPromise<IamRoleStatementResponse> {
    return this._client.post(path`/iam/roles/${roleID}/statements`, { body, ...options });
  }

  /**
   * Deletes one statement from a role. A role without statements allows nothing.
   *
   * Its action is `iam_roles.update`. The organization owner can always call this
   * endpoint. Once the organization has enabled IAM, so can a user whose roles allow
   * the action. Service account tokens get `403`.
   *
   * @example
   * ```ts
   * const iamRoleStatementResponse =
   *   await client.iam.roles.statements.delete(
   *     'a52c8e71-3d94-4f0b-b6e2-9c17d4f8a023',
   *     { role_id: '8c4a9715-0246-4c6f-9eca-390e13bd8af0' },
   *   );
   * ```
   */
  delete(
    statementID: string,
    params: StatementDeleteParams,
    options?: RequestOptions,
  ): APIPromise<IamRoleStatementResponse> {
    const { role_id } = params;
    return this._client.delete(path`/iam/roles/${role_id}/statements/${statementID}`, options);
  }

  /**
   * Replaces a statement's effect, actions, and conditions. `effect` and `actions`
   * are required, and leaving out `conditions` clears them. A change applies to new
   * requests within five seconds.
   *
   * Its action is `iam_roles.update`. The organization owner can always call this
   * endpoint. Once the organization has enabled IAM, so can a user whose roles allow
   * the action. Service account tokens get `403`.
   *
   * @example
   * ```ts
   * const iamRoleStatementResponse =
   *   await client.iam.roles.statements.update(
   *     'f319340f-b0f0-4c3e-a0e5-d5f65bc1bc4a',
   *     {
   *       role_id: '8c4a9715-0246-4c6f-9eca-390e13bd8af0',
   *       actions: [
   *         'number.*',
   *         'number_order.*',
   *         'phone_numbers.list',
   *       ],
   *       effect: 'allow',
   *     },
   *   );
   * ```
   */
  update(
    statementID: string,
    params: StatementUpdateParams,
    options?: RequestOptions,
  ): APIPromise<IamRoleStatementResponse> {
    const { role_id, ...body } = params;
    return this._client.put(path`/iam/roles/${role_id}/statements/${statementID}`, { body, ...options });
  }
}

export type IamRoleStatementsDefaultFlatPagination = DefaultFlatPagination<IamRoleStatement>;

export interface IamRoleStatement {
  /**
   * The statement's ID.
   */
  id: string;

  /**
   * Action IDs, wildcards such as `number_order.*`, or `*`.
   */
  actions: Array<string>;

  /**
   * The statement's conditions. `ip` is `null` when the statement has no IP
   * condition.
   */
  conditions: IamRoleStatementConditions;

  /**
   * When the statement was created.
   */
  created_at: string;

  /**
   * Whether the statement allows or denies its actions.
   */
  effect: 'allow' | 'deny';

  /**
   * Identifies the type of the resource.
   */
  record_type: 'iam_role_statement';

  /**
   * The role the statement belongs to.
   */
  role_id: string;

  /**
   * When the statement was last changed.
   */
  updated_at: string;
}

/**
 * Conditions a request must meet for the statement to apply to it.
 */
export interface IamRoleStatementConditions {
  /**
   * IPv4 or IPv6 addresses or CIDR ranges, such as `203.0.113.0/24`. The statement
   * applies only to requests from one of them. A bare address is a single host.
   * `null` means no IP condition.
   */
  ip?: Array<string> | null;
}

export interface IamRoleStatementResponse {
  data: IamRoleStatement;
}

export interface StatementListParams extends DefaultFlatPaginationParams {}

export interface StatementCreateParams {
  /**
   * Exact action IDs from `GET /v2/iam/actions`, wildcards such as `number_order.*`,
   * which covers every action ID that starts with `number_order.`, or `*`, which
   * covers every action. Every entry must match the catalog. Duplicates are removed.
   */
  actions: Array<string>;

  /**
   * Optional conditions. Without them, the statement applies to every request.
   */
  conditions?: IamRoleStatementConditions;

  /**
   * Whether the statement allows or denies its actions.
   */
  effect?: 'allow' | 'deny';
}

export interface StatementDeleteParams {
  /**
   * The role's ID.
   */
  role_id: string;
}

export interface StatementUpdateParams {
  /**
   * Path param: The role's ID.
   */
  role_id: string;

  /**
   * Body param: Exact action IDs from `GET /v2/iam/actions`, wildcards such as
   * `number_order.*`, which covers every action ID that starts with `number_order.`,
   * or `*`, which covers every action. Every entry must match the catalog.
   * Duplicates are removed.
   */
  actions: Array<string>;

  /**
   * Body param: Whether the statement allows or denies its actions.
   */
  effect: 'allow' | 'deny';

  /**
   * Body param: Optional conditions. Leaving them out clears the statement's
   * conditions.
   */
  conditions?: IamRoleStatementConditions;
}

export declare namespace Statements {
  export {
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
