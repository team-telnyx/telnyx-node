// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as ActionsAPI from './actions';
import {
  ActionListParams,
  ActionRetrieveResponse,
  Actions,
  IamAction,
  IamActionsDefaultFlatPagination,
  IamPaginationMeta,
} from './actions';
import * as GrantsAPI from './grants';
import {
  GrantCreateParams,
  GrantListParams,
  Grants,
  IamGrant,
  IamGrantResponse,
  IamGrantsDefaultFlatPagination,
} from './grants';
import * as APIKeysAPI from './api-keys/api-keys';
import {
  APIKeyListParams,
  APIKeys,
  IamAPIKey,
  IamAPIKeyResponse,
  IamAPIKeysDefaultFlatPagination,
} from './api-keys/api-keys';
import * as GuardrailAPI from './guardrail/guardrail';
import { Guardrail } from './guardrail/guardrail';
import * as RolesAPI from './roles/roles';
import {
  IamRole,
  IamRoleResponse,
  IamRolesDefaultFlatPagination,
  RoleCreateParams,
  RoleListParams,
  RoleUpdateParams,
  Roles,
} from './roles/roles';
import * as ServiceAccountsAPI from './service-accounts/service-accounts';
import {
  IamServiceAccount,
  IamServiceAccountResponse,
  IamServiceAccountsDefaultFlatPagination,
  ServiceAccountCreateParams,
  ServiceAccountListParams,
  ServiceAccountUpdateParams,
  ServiceAccounts,
} from './service-accounts/service-accounts';
import * as SettingsAPI from './settings/settings';
import {
  IamServiceAccountTokenRules,
  IamSettings,
  IamSettingsResponse,
  IamV2APIKeyRules,
  SettingPatchAllParams,
  Settings,
} from './settings/settings';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';

export class Iam extends APIResource {
  actions: ActionsAPI.Actions = new ActionsAPI.Actions(this._client);
  apiKeys: APIKeysAPI.APIKeys = new APIKeysAPI.APIKeys(this._client);
  grants: GrantsAPI.Grants = new GrantsAPI.Grants(this._client);
  roles: RolesAPI.Roles = new RolesAPI.Roles(this._client);
  serviceAccounts: ServiceAccountsAPI.ServiceAccounts = new ServiceAccountsAPI.ServiceAccounts(this._client);
  settings: SettingsAPI.Settings = new SettingsAPI.Settings(this._client);
  guardrail: GuardrailAPI.Guardrail = new GuardrailAPI.Guardrail(this._client);

  /**
   * Lists the organization's requests that IAM allowed or denied, oldest first, with
   * the action each needed, the decision, the reason, and the roles behind it.
   * Requests IAM does not decide are not listed. The organization owner's requests
   * appear only when IAM refuses them, and an organization that has not enabled IAM
   * has entries only for the seven actions a signed-in user always keeps, apart from
   * requests sent into it from a manager organization.
   *
   * A request sent into a managed organization with `X-Managed-Account-Id` is
   * decided for its sender but listed in the managed organization's access logs,
   * with the managed organization's ID as `user_id`. For such a request, the
   * sender's organization lists only a refused `managed_account.impersonate`.
   *
   * The time range runs from `start_time` to `end_time` and spans at most 14 days.
   * `end_time` defaults to now, and `start_time` to 14 days before `end_time`. Pages
   * hold up to 500 entries, 249 by default. Pass `metadata.cursors.after` as
   * `page[after]` to get the next page.
   *
   * Its action is `iam_access_logs.read`. The organization owner can always call
   * this endpoint. Once the organization has enabled IAM, so can a user whose roles
   * allow the action. Service account tokens get `403`.
   *
   * @example
   * ```ts
   * const response = await client.iam.retrieveAccessLogs();
   * ```
   */
  retrieveAccessLogs(
    query: IamRetrieveAccessLogsParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<IamRetrieveAccessLogsResponse> {
    return this._client.get('/iam/access_logs', { query, ...options });
  }

  /**
   * Returns what IAM decides for one action and one user or service account of the
   * organization, from the principal's current grants, with the roles behind the
   * decision. Nothing is changed.
   *
   * The action is an exact action ID, and a wildcard or an unknown action answers
   * `422`. Explain decides for the principal, not for a credential, so it does not
   * apply an API key's scope. While the organization has enabled IAM, explain
   * applies the organization's guardrail, to the owner too. For a user other than
   * the owner and one of the seven actions a signed-in user always keeps, it answers
   * `allow` whether or not IAM is enabled. Explain does not check that the principal
   * exists, so an unknown ID is decided like a principal without grants.
   *
   * Its action is `iam.explain`. The organization owner can always call this
   * endpoint. Once the organization has enabled IAM, so can a user whose roles allow
   * the action. Service account tokens get `403`.
   *
   * @example
   * ```ts
   * const response = await client.iam.explain({
   *   action: 'number_order.create',
   *   auth_method: 'oauth2',
   *   principal_id: 'e6cd1ff6-6e3a-4ff3-88d5-2234142c1df2',
   *   principal_type: 'service_account',
   * });
   * ```
   */
  explain(body: IamExplainParams, options?: RequestOptions): APIPromise<IamExplainResponse> {
    return this._client.post('/iam/explain', { body, ...options });
  }

  /**
   * Decides a list of requests for a user or a service account as if it held exactly
   * the given roles instead of its current grants, whether or not the organization
   * has enabled IAM. Nothing is changed, so this is how a role is tested before it
   * is granted. One decision comes back per request, in the same order.
   *
   * A simulate names 1 to 10 roles of the organization and 1 to 50 requests, each an
   * exact action ID. A role of another organization, a wildcard, or an unknown
   * action answers `422`. Simulate decides from the given roles only, so it applies
   * neither an API key's scope nor the actions a signed-in user always keeps. It
   * applies the organization's guardrail whether or not IAM is enabled, to the owner
   * too. The organization owner holds no roles, so the given roles do not change the
   * owner's decisions.
   *
   * Its action is `iam.simulate`. The organization owner can always call this
   * endpoint. Once the organization has enabled IAM, so can a user whose roles allow
   * the action. Service account tokens get `403`.
   *
   * @example
   * ```ts
   * const response = await client.iam.simulate({
   *   principal_id: 'b1d7e2c4-9a3f-4e58-8c61-0f2a7d5e9b13',
   *   principal_type: 'user',
   *   requests: [
   *     {
   *       action: 'number_order.create',
   *       auth_method: 'oauth2',
   *     },
   *     { action: 'number.delete', auth_method: 'oauth2' },
   *   ],
   *   with_role_ids: ['8c4a9715-0246-4c6f-9eca-390e13bd8af0'],
   * });
   * ```
   */
  simulate(body: IamSimulateParams, options?: RequestOptions): APIPromise<IamSimulateResponse> {
    return this._client.post('/iam/simulate', { body, ...options });
  }
}

export interface IamDecision {
  /**
   * The action decided.
   */
  action: string;

  /**
   * The roles with an allow statement for the action.
   */
  allowed_role_ids: Array<string>;

  /**
   * `allow` or `deny`, or `not_iam_managed` when IAM does not decide the request:
   * the organization has not enabled IAM, or the principal is the organization
   * owner.
   */
  decision: 'allow' | 'deny' | 'not_iam_managed';

  /**
   * The roles with a deny statement for the action. A deny wins, so both lists are
   * filled when roles conflict.
   */
  denied_role_ids: Array<string>;

  /**
   * The reason, in words.
   */
  detail: string;

  /**
   * Why, as a code. `action_allowed` when the action is allowed, `action_denied`
   * when a role denies it, and `action_not_granted` when no role allows it.
   * `guardrail_denied` when a statement of the organization's guardrail denies it,
   * and `guardrail_not_allowed` when the guardrail has statements and none allows
   * it. The guardrail applies to the organization owner too. `iam_disabled` when the
   * organization has not enabled IAM, and `organization_owner` when the principal is
   * the organization owner, who holds no roles.
   */
  reason: string;

  /**
   * Identifies the type of the resource.
   */
  record_type: 'iam_decision';
}

export interface IamExplainResponse {
  data: IamDecision;
}

export interface IamRetrieveAccessLogsResponse {
  data: Array<IamRetrieveAccessLogsResponse.Data>;

  metadata: IamRetrieveAccessLogsResponse.Metadata;
}

export namespace IamRetrieveAccessLogsResponse {
  export interface Data {
    /**
     * The entry's ID.
     */
    id: string;

    /**
     * The action the request's route declares.
     */
    action: string | null;

    /**
     * The granted roles with an allow statement for the action.
     */
    allowed_role_ids: Array<string>;

    /**
     * The ID of the credential the request used.
     */
    cred_id: string;

    /**
     * The kind of credential the request used: `apikey`, `tmptok` for a Mission
     * Control Portal session, `oauth2`, `sat` for a service account token, or `wit`
     * for the token of a workload a service account trusts.
     */
    cred_type: string;

    /**
     * Whether the request was allowed or refused.
     */
    decision: 'allow' | 'deny';

    /**
     * Why, as a code, such as `action_allowed`, `action_denied`, `action_not_granted`,
     * `credential_scope_required`, `credential_scope_denied`,
     * `credential_scope_not_allowed`, `guardrail_denied`, or `guardrail_not_allowed`.
     */
    decision_reason: string;

    /**
     * The granted roles with a deny statement for the action.
     */
    denied_role_ids: Array<string>;

    /**
     * The client address Telnyx saw.
     */
    ip_ingress: string | null;

    /**
     * The HTTP method of the request.
     */
    method: string;

    /**
     * The path of the request.
     */
    path: string;

    /**
     * Identifies the type of the resource.
     */
    record_type: 'iam_access_log';

    /**
     * The request's `x-request-id`.
     */
    request_id: string | null;

    /**
     * The service account that sent the request, if any.
     */
    service_account_id: string | null;

    /**
     * When the request was decided.
     */
    timestamp: string;

    /**
     * The user who sent the request. For a request with a service account token, or
     * one sent into a managed organization, this is an organization's ID.
     */
    user_id: string;
  }

  export interface Metadata {
    cursors: Metadata.Cursors;
  }

  export namespace Metadata {
    export interface Cursors {
      /**
       * Pass it as `page[after]` to get the next page. `null` when the page holds fewer
       * entries than `page[size]`.
       */
      after: string | null;
    }
  }
}

export interface IamSimulateResponse {
  /**
   * One decision per request, in the order of the requests.
   */
  data: Array<IamDecision>;
}

export interface IamRetrieveAccessLogsParams {
  /**
   * The end of the time range, in ISO 8601. Defaults to now.
   */
  end_time?: string;

  /**
   * Keeps the entries for these actions. One value, or several separated by commas.
   */
  'filter[action]'?: Array<string>;

  /**
   * Keeps the requests made with these credentials, such as an API key ID. One
   * value, or several separated by commas.
   */
  'filter[cred_id]'?: Array<string>;

  /**
   * Keeps the entries with these reasons. One value, or several separated by commas.
   */
  'filter[decision_reason]'?: Array<string>;

  /**
   * Keeps the allowed or the refused requests.
   */
  'filter[decision]'?: 'allow' | 'deny';

  /**
   * Keeps the entries of these requests. One value, or several separated by commas.
   */
  'filter[request_id]'?: Array<string>;

  /**
   * Keeps the entries where these roles allowed or denied the request. One value, or
   * several separated by commas.
   */
  'filter[role_id]'?: Array<string>;

  /**
   * Keeps the requests of these service accounts. One value, or several separated by
   * commas.
   */
  'filter[service_account_id]'?: Array<string>;

  /**
   * Keeps the requests of these users. One value, or several separated by commas.
   */
  'filter[user_id]'?: Array<string>;

  /**
   * The cursor of the next page, from `metadata.cursors.after`.
   */
  'page[after]'?: string;

  /**
   * The number of entries per page.
   */
  'page[size]'?: number;

  /**
   * The start of the time range, in ISO 8601. Defaults to 14 days before `end_time`.
   */
  start_time?: string;
}

export interface IamExplainParams {
  /**
   * An exact action ID from the catalog. A wildcard is refused.
   */
  action: string;

  /**
   * Authentication method of the hypothetical request. Actual API-key scopes are not
   * evaluated.
   */
  auth_method: 'v2_api_key' | 'oauth2' | 'service_account_token' | 'workload_identity_token';

  /**
   * The ID of the user or service account to decide for.
   */
  principal_id: string;

  /**
   * Whether the principal is a user or a service account.
   */
  principal_type: 'user' | 'service_account';

  /**
   * The client IPv4 or IPv6 address to decide for, without a CIDR prefix. Without
   * it, a matching statement with an IP condition counts as a deny.
   */
  ip?: string | null;
}

export interface IamSimulateParams {
  /**
   * The ID of the user or service account to decide for.
   */
  principal_id: string;

  /**
   * Whether the principal is a user or a service account.
   */
  principal_type: 'user' | 'service_account';

  /**
   * The requests to decide.
   */
  requests: Array<IamSimulateParams.Request>;

  /**
   * The roles of the organization to decide with, in place of the principal's
   * grants. Duplicates are removed.
   */
  with_role_ids: Array<string>;
}

export namespace IamSimulateParams {
  export interface Request {
    /**
     * An exact action ID from the catalog. A wildcard is refused.
     */
    action: string;

    /**
     * Authentication method of the hypothetical request. Actual API-key scopes are not
     * evaluated.
     */
    auth_method: 'v2_api_key' | 'oauth2' | 'service_account_token' | 'workload_identity_token';

    /**
     * The client IPv4 or IPv6 address to decide for, without a CIDR prefix. Without
     * it, a matching statement with an IP condition counts as a deny.
     */
    ip?: string | null;
  }
}

Iam.Actions = Actions;
Iam.APIKeys = APIKeys;
Iam.Grants = Grants;
Iam.Roles = Roles;
Iam.ServiceAccounts = ServiceAccounts;
Iam.Settings = Settings;
Iam.Guardrail = Guardrail;

export declare namespace Iam {
  export {
    type IamDecision as IamDecision,
    type IamExplainResponse as IamExplainResponse,
    type IamRetrieveAccessLogsResponse as IamRetrieveAccessLogsResponse,
    type IamSimulateResponse as IamSimulateResponse,
    type IamRetrieveAccessLogsParams as IamRetrieveAccessLogsParams,
    type IamExplainParams as IamExplainParams,
    type IamSimulateParams as IamSimulateParams,
  };

  export {
    Actions as Actions,
    type IamAction as IamAction,
    type IamPaginationMeta as IamPaginationMeta,
    type ActionRetrieveResponse as ActionRetrieveResponse,
    type IamActionsDefaultFlatPagination as IamActionsDefaultFlatPagination,
    type ActionListParams as ActionListParams,
  };

  export {
    APIKeys as APIKeys,
    type IamAPIKey as IamAPIKey,
    type IamAPIKeyResponse as IamAPIKeyResponse,
    type IamAPIKeysDefaultFlatPagination as IamAPIKeysDefaultFlatPagination,
    type APIKeyListParams as APIKeyListParams,
  };

  export {
    Grants as Grants,
    type IamGrant as IamGrant,
    type IamGrantResponse as IamGrantResponse,
    type IamGrantsDefaultFlatPagination as IamGrantsDefaultFlatPagination,
    type GrantListParams as GrantListParams,
    type GrantCreateParams as GrantCreateParams,
  };

  export {
    Roles as Roles,
    type IamRole as IamRole,
    type IamRoleResponse as IamRoleResponse,
    type IamRolesDefaultFlatPagination as IamRolesDefaultFlatPagination,
    type RoleListParams as RoleListParams,
    type RoleCreateParams as RoleCreateParams,
    type RoleUpdateParams as RoleUpdateParams,
  };

  export {
    ServiceAccounts as ServiceAccounts,
    type IamServiceAccount as IamServiceAccount,
    type IamServiceAccountResponse as IamServiceAccountResponse,
    type IamServiceAccountsDefaultFlatPagination as IamServiceAccountsDefaultFlatPagination,
    type ServiceAccountListParams as ServiceAccountListParams,
    type ServiceAccountCreateParams as ServiceAccountCreateParams,
    type ServiceAccountUpdateParams as ServiceAccountUpdateParams,
  };

  export {
    Settings as Settings,
    type IamServiceAccountTokenRules as IamServiceAccountTokenRules,
    type IamSettings as IamSettings,
    type IamSettingsResponse as IamSettingsResponse,
    type IamV2APIKeyRules as IamV2APIKeyRules,
    type SettingPatchAllParams as SettingPatchAllParams,
  };

  export { Guardrail as Guardrail };
}
