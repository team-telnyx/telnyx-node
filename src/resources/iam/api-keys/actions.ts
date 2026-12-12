// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import * as APIKeysAPI from './api-keys';
import { APIPromise } from '../../../core/api-promise';
import { RequestOptions } from '../../../internal/request-options';
import { path } from '../../../internal/utils/path';

/**
 * The API keys of every user of the organization, the owner's included.
 */
export class Actions extends APIResource {
  /**
   * Sets an API key of any user of the organization to `active`, so it authenticates
   * again. An expired key cannot be activated and answers `422`.
   *
   * Its action is `organization_api_keys.activate`. The organization owner can
   * always call this endpoint. Once the organization has enabled IAM, so can a user
   * whose roles allow the action. Service account tokens get `403`.
   *
   * @example
   * ```ts
   * const iamAPIKeyResponse =
   *   await client.iam.apiKeys.actions.activate(
   *     'KEY019A4B1D3C6E8F0A2B4C6D8E0F1A3B5C',
   *   );
   * ```
   */
  activate(id: string, options?: RequestOptions): APIPromise<APIKeysAPI.IamAPIKeyResponse> {
    return this._client.post(path`/iam/api_keys/${id}/actions/activate`, options);
  }

  /**
   * Sets an API key of any user of the organization to `inactive`, so it stops
   * authenticating until it is activated again. An expired key answers `422`.
   *
   * Its action is `organization_api_keys.deactivate`. The organization owner can
   * always call this endpoint. Once the organization has enabled IAM, so can a user
   * whose roles allow the action. Service account tokens get `403`.
   *
   * @example
   * ```ts
   * const iamAPIKeyResponse =
   *   await client.iam.apiKeys.actions.deactivate(
   *     'KEY019A6C2E5B7D4F1A8C3E9B0D2F4A6C8E',
   *   );
   * ```
   */
  deactivate(id: string, options?: RequestOptions): APIPromise<APIKeysAPI.IamAPIKeyResponse> {
    return this._client.post(path`/iam/api_keys/${id}/actions/deactivate`, options);
  }
}
