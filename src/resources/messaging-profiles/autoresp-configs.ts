// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as AlphanumericSenderIDsAPI from '../alphanumeric-sender-ids';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

/**
 * Opt-Out Management
 */
export class AutorespConfigs extends APIResource {
  /**
   * Returns the auto-response rules configured for the specified messaging profile.
   *
   * @example
   * ```ts
   * const autorespConfigs =
   *   await client.messagingProfiles.autorespConfigs.list(
   *     '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *   );
   * ```
   */
  list(
    profileID: string,
    query: AutorespConfigListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<AutorespConfigListResponse> {
    return this._client.get(path`/messaging_profiles/${profileID}/autoresp_configs`, { query, ...options });
  }

  /**
   * Creates an auto-response rule on the specified messaging profile. Matching
   * inbound messages trigger the configured response.
   *
   * @example
   * ```ts
   * const autoRespConfigResponse =
   *   await client.messagingProfiles.autorespConfigs.create(
   *     'profile_id',
   *     {
   *       country_code: 'US',
   *       keywords: ['keyword1', 'keyword2'],
   *       op: 'start',
   *     },
   *   );
   * ```
   */
  create(
    profileID: string,
    body: AutorespConfigCreateParams,
    options?: RequestOptions,
  ): APIPromise<AutoRespConfigResponse> {
    return this._client.post(path`/messaging_profiles/${profileID}/autoresp_configs`, { body, ...options });
  }

  /**
   * Deletes the specified auto-response rule from the messaging profile.
   *
   * @example
   * ```ts
   * const autorespConfig =
   *   await client.messagingProfiles.autorespConfigs.delete(
   *     '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *     { profile_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e' },
   *   );
   * ```
   */
  delete(
    autorespCfgID: string,
    params: AutorespConfigDeleteParams,
    options?: RequestOptions,
  ): APIPromise<string> {
    const { profile_id } = params;
    return this._client.delete(
      path`/messaging_profiles/${profile_id}/autoresp_configs/${autorespCfgID}`,
      options,
    );
  }

  /**
   * Returns the matching criteria and response content for the specified
   * auto-response rule.
   *
   * @example
   * ```ts
   * const autoRespConfigResponse =
   *   await client.messagingProfiles.autorespConfigs.retrieve(
   *     '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *     { profile_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e' },
   *   );
   * ```
   */
  retrieve(
    autorespCfgID: string,
    params: AutorespConfigRetrieveParams,
    options?: RequestOptions,
  ): APIPromise<AutoRespConfigResponse> {
    const { profile_id } = params;
    return this._client.get(
      path`/messaging_profiles/${profile_id}/autoresp_configs/${autorespCfgID}`,
      options,
    );
  }

  /**
   * Replaces the configuration of the specified auto-response rule.
   *
   * @example
   * ```ts
   * const autoRespConfigResponse =
   *   await client.messagingProfiles.autorespConfigs.update(
   *     '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *     {
   *       profile_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *       country_code: 'US',
   *       keywords: ['keyword1', 'keyword2'],
   *       op: 'start',
   *     },
   *   );
   * ```
   */
  update(
    autorespCfgID: string,
    params: AutorespConfigUpdateParams,
    options?: RequestOptions,
  ): APIPromise<AutoRespConfigResponse> {
    const { profile_id, ...body } = params;
    return this._client.put(path`/messaging_profiles/${profile_id}/autoresp_configs/${autorespCfgID}`, {
      body,
      ...options,
    });
  }
}

export interface AutoRespConfig {
  id: string;

  country_code: string;

  created_at: string;

  keywords: Array<string>;

  op: 'start' | 'stop' | 'info';

  updated_at: string;

  resp_text?: string;
}

export interface AutoRespConfigCreate {
  country_code: string;

  keywords: Array<string>;

  op: 'start' | 'stop' | 'info';

  resp_text?: string;
}

export interface AutoRespConfigResponse {
  data: AutoRespConfig;
}

export interface MessagingAutoRespConfigCreateSchema {
  /**
   * ISO 3166-1 alpha-2 code of the sender's country the rule applies to, or `*` for
   * every country. A rule for the sender's country takes precedence over a `*` rule,
   * keyword by keyword. A `*` rule must include its `op`'s default keyword, exactly
   * as written: `STOP` for `stop`, `START` for `start`, `HELP` for `info`.
   */
  country_code: string;

  /**
   * Keywords that trigger this rule, 1 to 20 characters each. Matching ignores case
   * and surrounding spaces, and a keyword can appear in only one rule per messaging
   * profile and `country_code`. Reserved keywords can only be used with one `op`:
   * `STOP`, `STOPALL`, `STOP ALL`, `END`, `CANCEL`, `UNSUBSCRIBE`, `QUIT`, `REVOKE`,
   * `OPT OUT`, `OPTOUT` and `OPT-OUT` with `stop`; `START` and `UNSTOP` with
   * `start`; `HELP` with `info`. A rule created before these limits may keep an
   * existing keyword that breaks them when updated with the same `op`.
   */
  keywords: Array<string>;

  /**
   * What a matching inbound message does: `stop` opts the sender out (creates a
   * block rule), `start` opts them back in (removes it), and `info` only sends
   * `resp_text`.
   */
  op: 'start' | 'stop' | 'info';

  /**
   * Reply sent to the sender when the rule matches.
   */
  resp_text?: string;
}

/**
 * List of Auto-Response Settings
 */
export interface AutorespConfigListResponse {
  data: Array<AutoRespConfig>;

  meta: AlphanumericSenderIDsAPI.MessagingPaginationMeta0b38e7044b;
}

export type AutorespConfigDeleteResponse = string;

export interface AutorespConfigListParams {
  /**
   * Filter results by country code.
   */
  country_code?: string;

  /**
   * Consolidated created_at parameter (deepObject style). Originally:
   * created_at[gte], created_at[lte]
   */
  created_at?: AutorespConfigListParams.CreatedAt;

  /**
   * Consolidated updated_at parameter (deepObject style). Originally:
   * updated_at[gte], updated_at[lte]
   */
  updated_at?: AutorespConfigListParams.UpdatedAt;
}

export namespace AutorespConfigListParams {
  /**
   * Consolidated created_at parameter (deepObject style). Originally:
   * created_at[gte], created_at[lte]
   */
  export interface CreatedAt {
    gte?: string;

    lte?: string;
  }

  /**
   * Consolidated updated_at parameter (deepObject style). Originally:
   * updated_at[gte], updated_at[lte]
   */
  export interface UpdatedAt {
    gte?: string;

    lte?: string;
  }
}

export interface AutorespConfigCreateParams {
  /**
   * ISO 3166-1 alpha-2 code of the sender's country the rule applies to, or `*` for
   * every country. A rule for the sender's country takes precedence over a `*` rule,
   * keyword by keyword. A `*` rule must include its `op`'s default keyword, exactly
   * as written: `STOP` for `stop`, `START` for `start`, `HELP` for `info`.
   */
  country_code: string;

  /**
   * Keywords that trigger this rule, 1 to 20 characters each. Matching ignores case
   * and surrounding spaces, and a keyword can appear in only one rule per messaging
   * profile and `country_code`. Reserved keywords can only be used with one `op`:
   * `STOP`, `STOPALL`, `STOP ALL`, `END`, `CANCEL`, `UNSUBSCRIBE`, `QUIT`, `REVOKE`,
   * `OPT OUT`, `OPTOUT` and `OPT-OUT` with `stop`; `START` and `UNSTOP` with
   * `start`; `HELP` with `info`. A rule created before these limits may keep an
   * existing keyword that breaks them when updated with the same `op`.
   */
  keywords: Array<string>;

  /**
   * What a matching inbound message does: `stop` opts the sender out (creates a
   * block rule), `start` opts them back in (removes it), and `info` only sends
   * `resp_text`.
   */
  op: 'start' | 'stop' | 'info';

  /**
   * Reply sent to the sender when the rule matches.
   */
  resp_text?: string;
}

export interface AutorespConfigDeleteParams {
  /**
   * Unique identifier of the profile.
   */
  profile_id: string;
}

export interface AutorespConfigRetrieveParams {
  /**
   * Unique identifier of the profile.
   */
  profile_id: string;
}

export interface AutorespConfigUpdateParams {
  /**
   * Path param: Unique identifier of the profile.
   */
  profile_id: string;

  /**
   * Body param: ISO 3166-1 alpha-2 code of the sender's country the rule applies to,
   * or `*` for every country. A rule for the sender's country takes precedence over
   * a `*` rule, keyword by keyword. A `*` rule must include its `op`'s default
   * keyword, exactly as written: `STOP` for `stop`, `START` for `start`, `HELP` for
   * `info`.
   */
  country_code: string;

  /**
   * Body param: Keywords that trigger this rule, 1 to 20 characters each. Matching
   * ignores case and surrounding spaces, and a keyword can appear in only one rule
   * per messaging profile and `country_code`. Reserved keywords can only be used
   * with one `op`: `STOP`, `STOPALL`, `STOP ALL`, `END`, `CANCEL`, `UNSUBSCRIBE`,
   * `QUIT`, `REVOKE`, `OPT OUT`, `OPTOUT` and `OPT-OUT` with `stop`; `START` and
   * `UNSTOP` with `start`; `HELP` with `info`. A rule created before these limits
   * may keep an existing keyword that breaks them when updated with the same `op`.
   */
  keywords: Array<string>;

  /**
   * Body param: What a matching inbound message does: `stop` opts the sender out
   * (creates a block rule), `start` opts them back in (removes it), and `info` only
   * sends `resp_text`.
   */
  op: 'start' | 'stop' | 'info';

  /**
   * Body param: Reply sent to the sender when the rule matches.
   */
  resp_text?: string;
}

export declare namespace AutorespConfigs {
  export {
    type AutoRespConfig as AutoRespConfig,
    type AutoRespConfigCreate as AutoRespConfigCreate,
    type AutoRespConfigResponse as AutoRespConfigResponse,
    type MessagingAutoRespConfigCreateSchema as MessagingAutoRespConfigCreateSchema,
    type AutorespConfigListResponse as AutorespConfigListResponse,
    type AutorespConfigDeleteResponse as AutorespConfigDeleteResponse,
    type AutorespConfigListParams as AutorespConfigListParams,
    type AutorespConfigCreateParams as AutorespConfigCreateParams,
    type AutorespConfigDeleteParams as AutorespConfigDeleteParams,
    type AutorespConfigRetrieveParams as AutorespConfigRetrieveParams,
    type AutorespConfigUpdateParams as AutorespConfigUpdateParams,
  };
}
