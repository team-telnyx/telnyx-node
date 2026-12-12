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
 * Statements on the whole organization that every request must pass while IAM is enabled, the owner's included.
 */
export class Statements extends APIResource {
  /**
   * Lists the statements of the organization's guardrail, oldest first. An
   * organization without statements has no guardrail.
   *
   * Its action is `iam_guardrail.read`.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const iamGuardrailStatement of client.iam.guardrail.statements.list()) {
   *   // ...
   * }
   * ```
   */
  list(
    query: StatementListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<IamGuardrailStatementsDefaultFlatPagination, IamGuardrailStatement> {
    return this._client.getAPIList(
      '/iam/guardrail/statements',
      DefaultFlatPagination<IamGuardrailStatement>,
      { query, ...options },
    );
  }

  /**
   * Adds one statement to the organization's guardrail. A statement has an effect,
   * `allow` unless it says `deny`, and a list of actions: exact action IDs,
   * wildcards such as `number.*`, or `*`. Every entry must match the catalog. Start
   * with an allow of `*` and add denies.
   *
   * While the organization has enabled IAM, every request in it must pass the
   * guardrail, the organization owner's included: a guardrail statement must allow
   * the request's action, and none may deny it. The seven actions a signed-in user
   * always keeps are exempt, except for the owner. An organization without
   * statements has no guardrail. The guardrail only takes away: it never allows more
   * than roles and API key scopes allow. A request sent into a managed organization
   * with `X-Managed-Account-Id` must pass the managed organization's guardrail
   * instead of the sender's own, when the managed organization has enabled IAM,
   * whether or not the sender's organization has. The sender's own guardrail still
   * decides `managed_account.impersonate`.
   *
   * A change that would leave the guardrail not allowing `iam_guardrail.update`
   * answers `422`, so the first statement must allow it, for example with an allow
   * of `*`.
   *
   * Its action is `iam_guardrail.update`.
   *
   * @example
   * ```ts
   * const iamGuardrailStatementResponse =
   *   await client.iam.guardrail.statements.create({
   *     actions: ['*'],
   *   });
   * ```
   */
  create(body: StatementCreateParams, options?: RequestOptions): APIPromise<IamGuardrailStatementResponse> {
    return this._client.post('/iam/guardrail/statements', { body, ...options });
  }

  /**
   * Deletes one statement from the organization's guardrail. A guardrail left
   * without statements has no effect.
   *
   * A change that would leave the guardrail not allowing `iam_guardrail.update`
   * answers `422`, so the first statement must allow it, for example with an allow
   * of `*`.
   *
   * Its action is `iam_guardrail.update`.
   *
   * @example
   * ```ts
   * const iamGuardrailStatementResponse =
   *   await client.iam.guardrail.statements.delete(
   *     'b7e2d9f4-1a3c-4f6e-8d20-5c9a0e3f7b61',
   *   );
   * ```
   */
  delete(statementID: string, options?: RequestOptions): APIPromise<IamGuardrailStatementResponse> {
    return this._client.delete(path`/iam/guardrail/statements/${statementID}`, options);
  }

  /**
   * Replaces a guardrail statement's effect and actions. Both are required.
   *
   * A change that would leave the guardrail not allowing `iam_guardrail.update`
   * answers `422`, so the first statement must allow it, for example with an allow
   * of `*`.
   *
   * Its action is `iam_guardrail.update`.
   *
   * @example
   * ```ts
   * const iamGuardrailStatementResponse =
   *   await client.iam.guardrail.statements.update(
   *     'b7e2d9f4-1a3c-4f6e-8d20-5c9a0e3f7b61',
   *     { actions: ['number.delete'], effect: 'deny' },
   *   );
   * ```
   */
  update(
    statementID: string,
    body: StatementUpdateParams,
    options?: RequestOptions,
  ): APIPromise<IamGuardrailStatementResponse> {
    return this._client.put(path`/iam/guardrail/statements/${statementID}`, { body, ...options });
  }
}

export type IamGuardrailStatementsDefaultFlatPagination = DefaultFlatPagination<IamGuardrailStatement>;

export interface IamGuardrailStatement {
  /**
   * The guardrail statement's ID.
   */
  id: string;

  /**
   * Action IDs, wildcards such as `number.*`, or `*`.
   */
  actions: Array<string>;

  conditions: IamGuardrailStatementConditions;

  /**
   * When the statement was created.
   */
  created_at: string;

  /**
   * Whether the statement allows or denies its actions.
   */
  effect: 'allow' | 'deny';

  /**
   * The organization the guardrail belongs to.
   */
  organization_id: string;

  /**
   * Identifies the type of the resource.
   */
  record_type: 'iam_guardrail_statement';

  /**
   * When the statement was last changed.
   */
  updated_at: string;
}

export interface IamGuardrailStatementConditions {
  /**
   * Methods matching the statement. Null or omission means unconditional; unknown
   * condition fields are ignored.
   */
  auth_methods?: Array<'v2_api_key'> | null;

  [k: string]: unknown;
}

export interface IamGuardrailStatementResponse {
  data: IamGuardrailStatement;
}

export interface StatementListParams extends DefaultFlatPaginationParams {}

export interface StatementCreateParams {
  /**
   * Exact action IDs from `GET /v2/iam/actions`, wildcards such as `number.*`, which
   * covers every action ID that starts with `number.`, or `*`, which covers every
   * action. Every entry must match the catalog. Duplicates are removed.
   */
  actions: Array<string>;

  conditions?: IamGuardrailStatementConditions;

  /**
   * Whether the statement allows or denies its actions.
   */
  effect?: 'allow' | 'deny';
}

export interface StatementUpdateParams {
  /**
   * Exact action IDs from `GET /v2/iam/actions`, wildcards such as `number.*`, which
   * covers every action ID that starts with `number.`, or `*`, which covers every
   * action. Every entry must match the catalog. Duplicates are removed.
   */
  actions: Array<string>;

  /**
   * Whether the statement allows or denies its actions.
   */
  effect: 'allow' | 'deny';

  /**
   * Omitting conditions or auth_methods on replacement clears the existing
   * condition. Null conditions are invalid.
   */
  conditions?: IamGuardrailStatementConditions;
}

export declare namespace Statements {
  export {
    type IamGuardrailStatement as IamGuardrailStatement,
    type IamGuardrailStatementConditions as IamGuardrailStatementConditions,
    type IamGuardrailStatementResponse as IamGuardrailStatementResponse,
    type IamGuardrailStatementsDefaultFlatPagination as IamGuardrailStatementsDefaultFlatPagination,
    type StatementListParams as StatementListParams,
    type StatementCreateParams as StatementCreateParams,
    type StatementUpdateParams as StatementUpdateParams,
  };
}
