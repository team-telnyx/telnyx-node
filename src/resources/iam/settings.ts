// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';

/**
 * Whether the organization has enabled IAM.
 */
export class Settings extends APIResource {
  /**
   * Returns whether the organization has enabled IAM. An organization starts with
   * IAM disabled, and `updated_at` is `null` until its settings are first changed.
   *
   * Only the organization owner can call this endpoint. Its action is
   * `iam_settings.read`. Other users and service account tokens get `403`.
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
   * Enables or disables IAM for the organization.
   *
   * Once IAM is enabled, the roles granted to each user and service account decide
   * what it may do, and a user or a service account without a grant is refused every
   * action. A user signed in with a session or an OAuth token always keeps seven
   * actions that no role can remove: `account_levels.read`,
   * `in_app_notification.read`, `organization.read`, `self.read`, `self.update`,
   * `whoami.read`, and `workspace.read`. The organization owner holds no roles and
   * is never refused for a missing grant. Once IAM is on, a scope on one of the
   * owner's own API keys still narrows that key.
   *
   * While IAM is disabled, grants and API key scopes change nothing, and users and
   * service accounts keep their existing permissions. Roles, grants, and scopes stay
   * as they are, so IAM can be enabled again without rewriting them. A change
   * applies to new requests within five seconds.
   *
   * Only the organization owner can call this endpoint. Its action is
   * `iam_settings.update`. Other users and service account tokens get `403`.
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

export interface IamSettingsResponse {
  data: IamSettingsResponse.Data;
}

export namespace IamSettingsResponse {
  export interface Data {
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

    /**
     * When the settings were last changed. `null` until they are first changed.
     */
    updated_at: string | null;
  }
}

export interface SettingPatchAllParams {
  /**
   * `true` enables IAM for the organization, and `false` disables it.
   */
  enabled?: boolean;
}

export declare namespace Settings {
  export {
    type IamSettingsResponse as IamSettingsResponse,
    type SettingPatchAllParams as SettingPatchAllParams,
  };
}
