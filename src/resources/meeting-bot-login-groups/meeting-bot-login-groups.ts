// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as LoginsAPI from './logins';
import { LoginCreateParams, LoginCreateResponse, LoginDeleteParams, Logins, MeetingBotLogin } from './logins';
import { APIPromise } from '../../core/api-promise';
import { buildHeaders } from '../../internal/headers';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

/**
 * Manage the customer-owned Google Meet and Teams accounts that signed-in bots join as.
 */
export class MeetingBotLoginGroups extends APIResource {
  logins: LoginsAPI.Logins = new LoginsAPI.Logins(this._client);

  /**
   * List the authenticated account's login groups and their logins.
   *
   * @example
   * ```ts
   * const meetingBotLoginGroups =
   *   await client.meetingBotLoginGroups.list();
   * ```
   */
  list(options?: RequestOptions): APIPromise<MeetingBotLoginGroupListResponse> {
    return this._client.get('/meeting_bot_login_groups', options);
  }

  /**
   * Create an empty group of bot accounts for one meeting platform. Add accounts
   * with [Add a login](/api-reference/meeting-bot-login-groups/add-a-login), then
   * reference the group in `sign_in.login_group_id` when creating a meeting session.
   * An account can hold up to 50 login groups.
   *
   * @example
   * ```ts
   * const meetingBotLoginGroupResponse =
   *   await client.meetingBotLoginGroups.create({
   *     name: 'Teams bots',
   *     platform: 'teams',
   *   });
   * ```
   */
  create(
    body: MeetingBotLoginGroupCreateParams,
    options?: RequestOptions,
  ): APIPromise<MeetingBotLoginGroupResponse> {
    return this._client.post('/meeting_bot_login_groups', { body, ...options });
  }

  /**
   * Delete a login group and all of its logins. New sessions can no longer reference
   * the group.
   *
   * @example
   * ```ts
   * await client.meetingBotLoginGroups.delete('id');
   * ```
   */
  delete(id: string, options?: RequestOptions): APIPromise<void> {
    return this._client.delete(path`/meeting_bot_login_groups/${id}`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Retrieve a login group with the sign-in status of each login. A group owned by
   * another account returns `404`.
   *
   * @example
   * ```ts
   * const meetingBotLoginGroupResponse =
   *   await client.meetingBotLoginGroups.retrieve('id');
   * ```
   */
  retrieve(id: string, options?: RequestOptions): APIPromise<MeetingBotLoginGroupResponse> {
    return this._client.get(path`/meeting_bot_login_groups/${id}`, options);
  }
}

export interface MeetingBotLoginGroup {
  /**
   * Login group ID: `blg_` followed by 16 letters or digits.
   */
  id: string;

  created_at: string;

  logins: Array<LoginsAPI.MeetingBotLogin>;

  /**
   * Group name, unique per platform within the account.
   */
  name: string;

  /**
   * The meeting platform the group's accounts sign in to.
   */
  platform: 'google_meet' | 'teams';
}

export interface MeetingBotLoginGroupResponse {
  data: MeetingBotLoginGroup;
}

export interface MeetingBotLoginGroupListResponse {
  data: Array<MeetingBotLoginGroup>;
}

export interface MeetingBotLoginGroupCreateParams {
  /**
   * Letters, digits, spaces, and underscores, with at least one letter or digit.
   * Unique per platform within the account.
   */
  name: string;

  platform: 'google_meet' | 'teams';
}

MeetingBotLoginGroups.Logins = Logins;

export declare namespace MeetingBotLoginGroups {
  export {
    type MeetingBotLoginGroup as MeetingBotLoginGroup,
    type MeetingBotLoginGroupResponse as MeetingBotLoginGroupResponse,
    type MeetingBotLoginGroupListResponse as MeetingBotLoginGroupListResponse,
    type MeetingBotLoginGroupCreateParams as MeetingBotLoginGroupCreateParams,
  };

  export {
    Logins as Logins,
    type MeetingBotLogin as MeetingBotLogin,
    type LoginCreateResponse as LoginCreateResponse,
    type LoginCreateParams as LoginCreateParams,
    type LoginDeleteParams as LoginDeleteParams,
  };
}
