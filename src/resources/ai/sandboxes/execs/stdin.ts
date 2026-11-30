// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../../core/resource';
import * as ExecsAPI from './execs';
import { APIPromise } from '../../../../core/api-promise';
import { buildHeaders } from '../../../../internal/headers';
import { RequestOptions } from '../../../../internal/request-options';
import { path } from '../../../../internal/utils/path';

/**
 * Run commands in a running sandbox.
 */
export class Stdin extends APIResource {
  /**
   * Sends EOF to the exec's stdin, as the exec attach WebSocket's `stdin_eof`
   * message does: the process sees it once the input already accepted has been
   * written. Disconnecting never sends EOF; a process reading stdin keeps waiting
   * until you call this. Closing it twice, or on an exec that ended, changes
   * nothing.
   *
   * An exec still `starting` is started first. While your organization's sandboxes
   * are disabled, that's refused with `sandboxes_disabled`.
   *
   * @example
   * ```ts
   * const execRespData =
   *   await client.ai.sandboxes.execs.stdin.close(
   *     'exec-0192f1c9-3e2a-7b1d-8c4f-5a6b7c8d9e0f',
   *     {
   *       sandbox_id: 'sb-0192f1c2-7a4b-7c3e-9d1e-2f3a4b5c6d7e',
   *     },
   *   );
   * ```
   */
  close(
    execID: string,
    params: StdinCloseParams,
    options?: RequestOptions,
  ): APIPromise<ExecsAPI.ExecRespData> {
    const { sandbox_id, 'Idempotency-Key': idempotencyKey } = params;
    return this._client.post(path`/ai/sandboxes/${sandbox_id}/execs/${execID}/stdin/close`, {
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
   * Path param: Sandbox ID (`sb-…`).
   */
  sandbox_id: string;

  /**
   * Header param: Optional client-chosen key (e.g. a UUID, at most 255 characters)
   * that makes the call safe to retry. Within 24 h, the same key with the same
   * request returns the stored response instead of acting twice; the same key with a
   * different request fails with `idempotency_key_reused`; a request with a key
   * that's still being processed fails with `request_in_progress`.
   */
  'Idempotency-Key'?: string;
}

export declare namespace Stdin {
  export { type StdinCloseParams as StdinCloseParams };
}
