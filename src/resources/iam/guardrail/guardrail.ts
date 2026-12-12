// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import * as StatementsAPI from './statements';
import {
  IamGuardrailStatement,
  IamGuardrailStatementConditions,
  IamGuardrailStatementResponse,
  IamGuardrailStatementsDefaultFlatPagination,
  StatementCreateParams,
  StatementListParams,
  StatementUpdateParams,
  Statements,
} from './statements';
import { APIPromise } from '../../../core/api-promise';
import { buildHeaders } from '../../../internal/headers';
import { RequestOptions } from '../../../internal/request-options';

/**
 * Statements on the whole organization that every request must pass while IAM is enabled, the owner's included.
 */
export class Guardrail extends APIResource {
  statements: StatementsAPI.Statements = new StatementsAPI.Statements(this._client);

  /**
   * Deletes every statement of the organization's guardrail, so the organization has
   * no guardrail.
   *
   * Its action is `iam_guardrail.update`.
   *
   * @example
   * ```ts
   * await client.iam.guardrail.deleteAll();
   * ```
   */
  deleteAll(options?: RequestOptions): APIPromise<void> {
    return this._client.delete('/iam/guardrail', {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }
}

Guardrail.Statements = Statements;

export declare namespace Guardrail {
  export {
    Statements as Statements,
    type IamGuardrailStatement as IamGuardrailStatement,
    type IamGuardrailStatementConditions as IamGuardrailStatementConditions,
    type IamGuardrailStatementResponse as IamGuardrailStatementResponse,
    type IamGuardrailStatementsDefaultFlatPagination as IamGuardrailStatementsDefaultFlatPagination,
    type StatementListParams as StatementListParams,
    type StatementCreateParams as StatementCreateParams,
    type StatementUpdateParams as StatementUpdateParams,
  };
}
