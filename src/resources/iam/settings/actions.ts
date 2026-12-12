// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import * as ActionsAPI from './actions';
import { APIPromise } from '../../../core/api-promise';
import { RequestOptions } from '../../../internal/request-options';

/**
 * Whether the organization has enabled IAM.
 */
export class Actions extends APIResource {
  /**
   * Organization owner only. Seeds an empty guardrail, denies v2_api_key
   * authentication on regular IAM requests, denies API-key creation, and sets the
   * SAT lifetime cap to exactly 90 days. Preserves IAM enablement and API-key rules.
   * Existing tokens and IAM-exempt routes are unchanged. Steps persist
   * independently; on failure earlier successes remain and later steps are skipped.
   * Repeating the request reuses existing statements.
   *
   * @example
   * ```ts
   * const response =
   *   await client.iam.settings.actions.applyTemplate({
   *     template: 'enterprise',
   *   });
   * ```
   */
  applyTemplate(
    body: ActionApplyTemplateParams,
    options?: RequestOptions,
  ): APIPromise<ActionApplyTemplateResponse> {
    return this._client.post('/iam/settings/actions/apply_template', { body, ...options });
  }
}

export interface IamError {
  /**
   * The Telnyx error code.
   */
  code: string;

  /**
   * A short summary of the error.
   */
  title: string;

  /**
   * What went wrong.
   */
  detail?: string;

  meta?: IamError.Meta;

  /**
   * The part of the request that caused the error.
   */
  source?: IamError.Source;
}

export namespace IamError {
  export interface Meta {
    /**
     * The granted roles whose deny statements refused the request, when a role refused
     * it.
     */
    denied_role_ids?: Array<string>;

    /**
     * The documentation page for the error code.
     */
    url?: string;
  }

  /**
   * The part of the request that caused the error.
   */
  export interface Source {
    /**
     * A JSON pointer to the field that caused the error.
     */
    pointer?: string;

    /**
     * The value that caused the error.
     */
    value?: unknown;
  }
}

export interface ActionApplyTemplateResponse {
  data?: ActionApplyTemplateResponse.Data;

  errors?: Array<IamError>;
}

export namespace ActionApplyTemplateResponse {
  export interface Data {
    record_type: 'iam_template_application';

    steps: Array<Data.Step>;

    success: boolean;

    template: string;
  }

  export namespace Data {
    export interface Step {
      status: 'succeeded' | 'failed' | 'skipped';

      step: 'seed_guardrail' | 'deny_api_key_authentication' | 'deny_api_key_creation' | 'set_sat_lifetime';

      id?: string | null;

      errors?: Array<ActionsAPI.IamError>;
    }
  }
}

export interface ActionApplyTemplateParams {
  template: 'enterprise';
}

export declare namespace Actions {
  export {
    type IamError as IamError,
    type ActionApplyTemplateResponse as ActionApplyTemplateResponse,
    type ActionApplyTemplateParams as ActionApplyTemplateParams,
  };
}
