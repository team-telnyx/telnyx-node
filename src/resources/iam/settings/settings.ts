// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import * as ActionsAPI from './actions';
import { ActionApplyTemplateParams, ActionApplyTemplateResponse, Actions, IamError } from './actions';
import { APIPromise } from '../../../core/api-promise';
import { RequestOptions } from '../../../internal/request-options';

/**
 * Whether the organization has enabled IAM.
 */
export class Settings extends APIResource {
  actions: ActionsAPI.Actions = new ActionsAPI.Actions(this._client);

  /**
   * Returns IAM enablement and the organization's API-key and service account token
   * rules. An organization starts with IAM disabled, and `updated_at` is `null`
   * until its settings are first changed.
   *
   * Rules apply when IAM is enabled and enforcement is active. API-key lifetime caps
   * apply on creation and user updates; service account token lifetime caps apply on
   * creation only. Existing credentials are not rewritten.
   *
   * Its action is `iam_settings.read`. The organization owner can always call this
   * endpoint. Once the organization has enabled IAM, so can a user whose roles allow
   * the action. Service account tokens get `403`.
   *
   * @example
   * ```ts
   * const iamSettingsResponse =
   *   await client.iam.settings.list();
   * ```
   */
  list(options?: RequestOptions): APIPromise<IamSettingsResponse> {
    return this._client.get('/iam/settings', options);
  }

  /**
   * Updates IAM enablement and the organization's API-key and service account token
   * rules.
   *
   * Once IAM is enabled, the roles granted to each user, group, and service account
   * decide what it may do, and a user or a service account without a grant is
   * refused every action. A user signed in with a session or an OAuth token always
   * keeps seven actions that no role can remove: `account_levels.read`,
   * `in_app_notification.read`, `organization.read`, `self.read`, `self.update`,
   * `whoami.read`, and `workspace.read`. The organization owner holds no roles and
   * is never refused for a missing grant. Once IAM is on, a scope on one of the
   * owner's own API keys still narrows that key.
   *
   * While IAM is disabled, grants, API key scopes, and credential rules change
   * nothing, and users and service accounts keep their existing permissions. Roles,
   * grants, scopes, and rules stay as they are, so IAM can be enabled again without
   * rewriting them. Omitted fields keep their current values; setting a lifetime cap
   * to `null` clears it. Existing credentials are not rewritten. A change applies to
   * new requests within five seconds.
   *
   * Its action is `iam_settings.update`. The organization owner can always call this
   * endpoint. Once the organization has enabled IAM, so can a user whose roles allow
   * the action. Service account tokens get `403`.
   *
   * @example
   * ```ts
   * const iamSettingsResponse =
   *   await client.iam.settings.patchAll({ enabled: true });
   * ```
   */
  patchAll(body: SettingPatchAllParams, options?: RequestOptions): APIPromise<IamSettingsResponse> {
    return this._client.patch('/iam/settings', { body, ...options });
  }
}

export interface IamServiceAccountTokenRules {
  /**
   * Maximum lifetime in days from creation. Null clears the cap; omission preserves
   * it. Requires an explicit expires_at when enforced.
   */
  max_lifetime_days?: number | null;
}

export interface IamSettings {
  /**
   * Whether IAM is enabled, so that granted roles decide what the organization's
   * users and service accounts may do.
   */
  enabled: boolean;

  /**
   * The organization the settings belong to.
   */
  organization_id: string;

  /**
   * Identifies the type of the resource.
   */
  record_type: 'iam_settings';

  service_account_token_rules: IamServiceAccountTokenRules;

  /**
   * When the settings were last changed. `null` until they are first changed.
   */
  updated_at: string | null;

  v2_api_key_rules: IamV2APIKeyRules;
}

export interface IamSettingsResponse {
  data: IamSettings;
}

export interface IamV2APIKeyRules {
  /**
   * Maximum lifetime in days from creation. Null clears the cap; omission preserves
   * it. Requires an explicit expires_at when enforced.
   */
  max_lifetime_days?: number | null;

  /**
   * Require an explicit scope when using an API key, including on IAM-exempt
   * requests.
   */
  require_scope?: boolean;
}

export interface SettingPatchAllParams {
  /**
   * `true` enables IAM for the organization, and `false` disables it.
   */
  enabled?: boolean;

  service_account_token_rules?: IamServiceAccountTokenRules;

  v2_api_key_rules?: IamV2APIKeyRules;
}

Settings.Actions = Actions;

export declare namespace Settings {
  export {
    type IamServiceAccountTokenRules as IamServiceAccountTokenRules,
    type IamSettings as IamSettings,
    type IamSettingsResponse as IamSettingsResponse,
    type IamV2APIKeyRules as IamV2APIKeyRules,
    type SettingPatchAllParams as SettingPatchAllParams,
  };

  export {
    Actions as Actions,
    type IamError as IamError,
    type ActionApplyTemplateResponse as ActionApplyTemplateResponse,
    type ActionApplyTemplateParams as ActionApplyTemplateParams,
  };
}
