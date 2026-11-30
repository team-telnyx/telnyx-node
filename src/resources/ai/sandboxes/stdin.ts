// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import * as SandboxesAPI from './sandboxes';
import { APIPromise } from '../../../core/api-promise';
import { buildHeaders } from '../../../internal/headers';
import { RequestOptions } from '../../../internal/request-options';
import { path } from '../../../internal/utils/path';

/**
 * Create, find, wait for, tag and terminate sandboxes, and close the main process's stdin.
 */
export class Stdin extends APIResource {
  /**
   * Sends EOF to the stdin of the sandbox's main process, as the attach WebSocket's
   * `stdin_eof` message does: the process sees it once the input already accepted
   * has been written. Disconnecting from the attach WebSocket never sends EOF.
   * Closing it twice changes nothing.
   *
   * @example
   * ```ts
   * const sandboxRespData =
   *   await client.ai.sandboxes.stdin.close(
   *     'sb-0192f1c2-7a4b-7c3e-9d1e-2f3a4b5c6d7e',
   *   );
   * ```
   */
  close(
    sandboxID: string,
    params: StdinCloseParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<SandboxesAPI.SandboxRespData> {
    const { 'Idempotency-Key': idempotencyKey } = params ?? {};
    return this._client.post(path`/ai/sandboxes/${sandboxID}/stdin/close`, {
      ...options,
      headers: buildHeaders([
        { ...(idempotencyKey != null ? { 'Idempotency-Key': idempotencyKey } : undefined) },
        options?.headers,
      ]),
    });
  }
}

export interface StdinCloseParams {
  /**
   * Optional client-chosen key (e.g. a UUID, at most 255 characters) that makes the
   * call safe to retry. Within 24 h, the same key with the same request returns the
   * stored response instead of acting twice; the same key with a different request
   * fails with `idempotency_key_reused`; a request with a key that's still being
   * processed fails with `request_in_progress`.
   */
  'Idempotency-Key'?: string;
}

export declare namespace Stdin {
  export { type StdinCloseParams as StdinCloseParams };
}
