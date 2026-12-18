// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import { APIPromise } from '../../core/api-promise';
import { buildHeaders } from '../../internal/headers';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

/**
 * Manage the customer-owned Google Meet and Teams accounts that signed-in bots join as.
 */
export class Logins extends APIResource {
  /**
   * Add a bot account to a login group, or replace the secret of an address already
   * in the group. Teams logins take `email` and `password`; Google Meet logins take
   * `email`, `certificate`, and `private_key`. Secrets are stored encrypted and
   * never returned. A group holds up to 100 logins.
   *
   * @example
   * ```ts
   * const login =
   *   await client.meetingBotLoginGroups.logins.create('id', {
   *     email: 'bot1@bots.example.com',
   *     password: 'example-password',
   *   });
   * ```
   */
  create(id: string, body: LoginCreateParams, options?: RequestOptions): APIPromise<LoginCreateResponse> {
    return this._client.post(path`/meeting_bot_login_groups/${id}/logins`, { body, ...options });
  }

  /**
   * Remove one bot account from a login group.
   *
   * @example
   * ```ts
   * await client.meetingBotLoginGroups.logins.delete(
   *   'login_id',
   *   { id: 'id' },
   * );
   * ```
   */
  delete(loginID: string, params: LoginDeleteParams, options?: RequestOptions): APIPromise<void> {
    const { id } = params;
    return this._client.delete(path`/meeting_bot_login_groups/${id}/logins/${loginID}`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }
}

/**
 * One bot account in a login group. Passwords, certificates, and private keys are
 * never returned.
 */
export interface MeetingBotLogin {
  /**
   * Login ID.
   */
  id: string;

  /**
   * Failed sign-ins since the last success or upload.
   */
  consecutive_sign_in_failures: number;

  created_at: string;

  /**
   * The account's address, lowercased.
   */
  email: string;

  /**
   * Whether sessions can use the login.
   */
  is_active: boolean;

  /**
   * When a sign-in with the login last failed.
   */
  last_sign_in_failed_at: string | null;

  /**
   * When a sign-in with the login last succeeded.
   */
  last_sign_in_succeeded_at: string | null;

  /**
   * When a session last used the login.
   */
  last_used_at: string | null;

  /**
   * `unused`: no sign-in attempted yet. `ready`: the last sign-in succeeded, or only
   * one has failed since. `failing`: two or more sign-ins failed in a row; fix the
   * account and upload the login again to reset it.
   */
  status: 'unused' | 'ready' | 'failing';

  updated_at: string;

  /**
   * Google Meet only: the Workspace domain whose single sign-on profile trusts the
   * uploaded certificate. `null` for Teams.
   */
  workspace_domain: string | null;
}

export interface LoginCreateResponse {
  /**
   * One bot account in a login group. Passwords, certificates, and private keys are
   * never returned.
   */
  data: MeetingBotLogin;
}

export type LoginCreateParams = LoginCreateParams.TeamsLogin | LoginCreateParams.GoogleMeetLogin;

export declare namespace LoginCreateParams {
  export interface TeamsLogin {
    /**
     * Microsoft 365 work account address.
     */
    email: string;

    /**
     * The account's password, on a single line. The account must not require
     * multi-factor authentication.
     */
    password: string;
  }

  export interface GoogleMeetLogin {
    /**
     * PEM X.509 certificate uploaded as the verification certificate of the Workspace
     * single sign-on profile.
     */
    certificate: string;

    /**
     * Google Workspace user address.
     */
    email: string;

    /**
     * PEM RSA private key matching `certificate`, used to sign the SAML response for
     * this user.
     */
    private_key: string;

    /**
     * Workspace domain used as the SAML issuer. Defaults to the domain of `email`.
     */
    workspace_domain?: string;
  }
}

export interface LoginDeleteParams {
  /**
   * Login group ID.
   */
  id: string;
}

export declare namespace Logins {
  export {
    type MeetingBotLogin as MeetingBotLogin,
    type LoginCreateResponse as LoginCreateResponse,
    type LoginCreateParams as LoginCreateParams,
    type LoginDeleteParams as LoginDeleteParams,
  };
}
