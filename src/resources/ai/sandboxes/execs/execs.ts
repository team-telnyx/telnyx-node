// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../../core/resource';
import * as StdinAPI from './stdin';
import { Stdin, StdinCloseParams } from './stdin';
import { APIPromise } from '../../../../core/api-promise';
import {
  DefaultFlatPagination,
  type DefaultFlatPaginationParams,
  PagePromise,
} from '../../../../core/pagination';
import { buildHeaders } from '../../../../internal/headers';
import { RequestOptions } from '../../../../internal/request-options';
import { path } from '../../../../internal/utils/path';

/**
 * Run commands in a running sandbox.
 */
export class Execs extends APIResource {
  stdin: StdinAPI.Stdin = new StdinAPI.Stdin(this._client);

  /**
   * Lists the sandbox's execs, newest first, optionally filtered by `status`. Works
   * on terminated sandboxes too, while they're readable. A status here may lag the
   * process by up to about 15 s; `GET /ai/sandboxes/{sandbox_id}/execs/{exec_id}`
   * asks the sandbox.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const exec of client.ai.sandboxes.execs.list(
   *   'sb-0192f1c2-7a4b-7c3e-9d1e-2f3a4b5c6d7e',
   * )) {
   *   // ...
   * }
   * ```
   */
  list(
    sandboxID: string,
    query: ExecListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<ExecsDefaultFlatPagination, Exec> {
    return this._client.getAPIList(path`/ai/sandboxes/${sandboxID}/execs`, DefaultFlatPagination<Exec>, {
      query,
      ...options,
    });
  }

  /**
   * Starts a command inside a running sandbox and returns the exec at once:
   * `running`, or `exited` with its `exit_code` if it already finished. It doesn't
   * wait for the command or stream its output: attach to the exec's WebSocket for
   * its output and stdin, or wait for the exit code with
   * `GET /ai/sandboxes/{sandbox_id}/execs/{exec_id}?wait=…`.
   *
   * If the sandbox can't confirm the start within a few seconds (it may still be
   * starting up), the exec comes back `starting`, and the start completes in the
   * background: follow it with `GET /ai/sandboxes/{sandbox_id}/execs/{exec_id}`. A
   * start that can't be confirmed within 5 minutes ends `failed` with reason
   * `agent_unavailable`.
   *
   * The process keeps running when you disconnect. It uses the sandbox's working
   * directory and environment unless you override them.
   *
   * Send an `Idempotency-Key`: a retry with the same key returns the same exec
   * instead of starting the command twice, and completes a start that was still
   * `starting`.
   *
   * @example
   * ```ts
   * const execRespData = await client.ai.sandboxes.execs.create(
   *   'sb-0192f1c2-7a4b-7c3e-9d1e-2f3a4b5c6d7e',
   *   {
   *     command: ['python', 'evaluate.py', '--split', 'test'],
   *     env: { LOG_LEVEL: 'info' },
   *     timeout: 3600,
   *     workdir: '/app',
   *   },
   * );
   * ```
   */
  create(sandboxID: string, params: ExecCreateParams, options?: RequestOptions): APIPromise<ExecRespData> {
    const { 'Idempotency-Key': idempotencyKey, ...body } = params;
    return this._client.post(path`/ai/sandboxes/${sandboxID}/execs`, {
      body,
      ...options,
      headers: buildHeaders([
        { ...(idempotencyKey != null ? { 'Idempotency-Key': idempotencyKey } : undefined) },
        options?.headers,
      ]),
    });
  }

  /**
   * Returns the exec: `status`, `exit_code` and `reason`. With `wait`, it's a
   * long-poll: it returns as soon as the exec has ended, or after at most 10 s,
   * always with `200`; call again until `status` is `exited`, `failed` or
   * `terminated`. If the sandbox can't answer, you get the last known state.
   *
   * @example
   * ```ts
   * const execRespData =
   *   await client.ai.sandboxes.execs.retrieve(
   *     'exec-0192f1c9-3e2a-7b1d-8c4f-5a6b7c8d9e0f',
   *     {
   *       sandbox_id: 'sb-0192f1c2-7a4b-7c3e-9d1e-2f3a4b5c6d7e',
   *     },
   *   );
   * ```
   */
  retrieve(execID: string, params: ExecRetrieveParams, options?: RequestOptions): APIPromise<ExecRespData> {
    const { sandbox_id, ...query } = params;
    return this._client.get(path`/ai/sandboxes/${sandbox_id}/execs/${execID}`, { query, ...options });
  }

  /**
   * Sends a signal to the exec's process group (default `SIGKILL`). It's
   * asynchronous: the response shows the exec as it is right after; with `SIGKILL`
   * it ends shortly after with `status` `exited` and `exit_code` 137 (128 + the
   * signal number). Signalling an exec that already ended changes nothing.
   *
   * An exec still `starting` can only be cancelled: `SIGKILL` makes sure the command
   * never runs (it ends `failed` with reason `cancelled`); another signal gets
   * `exec_not_started`. Retry once it's `running`.
   *
   * With an `Idempotency-Key`, a retry replays the first answer. Two overlapping
   * requests with the same key may both deliver the signal.
   *
   * @example
   * ```ts
   * const execRespData = await client.ai.sandboxes.execs.kill(
   *   'exec-0192f1c9-3e2a-7b1d-8c4f-5a6b7c8d9e0f',
   *   {
   *     sandbox_id: 'sb-0192f1c2-7a4b-7c3e-9d1e-2f3a4b5c6d7e',
   *     signal: 'SIGTERM',
   *   },
   * );
   * ```
   */
  kill(execID: string, params: ExecKillParams, options?: RequestOptions): APIPromise<ExecRespData> {
    const { sandbox_id, 'Idempotency-Key': idempotencyKey, ...body } = params;
    return this._client.post(path`/ai/sandboxes/${sandbox_id}/execs/${execID}/kill`, {
      body,
      ...options,
      headers: buildHeaders([
        { ...(idempotencyKey != null ? { 'Idempotency-Key': idempotencyKey } : undefined) },
        options?.headers,
      ]),
    });
  }
}

export type ExecsDefaultFlatPagination = DefaultFlatPagination<Exec>;

/**
 * A process started in a sandbox. It keeps running when clients disconnect. Execs
 * live as long as their sandbox.
 */
export interface Exec {
  /**
   * Exec ID (`exec-…`).
   */
  id: string;

  /**
   * Argv.
   */
  command: Array<string>;

  /**
   * When it was started.
   */
  created_at: string;

  /**
   * The extra environment variables given.
   */
  env: { [key: string]: string };

  /**
   * Set once `exited`. A process killed by a signal reports 128 + the signal number
   * (e.g. 137 for SIGKILL).
   */
  exit_code: number | null;

  /**
   * When it ended.
   */
  finished_at: string | null;

  /**
   * Why an exec is `failed` or `terminated`:
   *
   * - `sandbox_terminated`: the sandbox ended (or was ending) first;
   * - `timeout`: the exec's `timeout` was reached;
   * - `agent_unavailable`: the sandbox didn't confirm the start in time;
   * - `cancelled`: killed with `SIGKILL` before its start was confirmed. If the
   *   start had in fact reached the sandbox, the exec moves on to what really ran,
   *   then exits from the kill;
   * - `agent_error`: the sandbox returned an inconsistent answer.
   */
  reason: 'sandbox_terminated' | 'timeout' | 'agent_unavailable' | 'cancelled' | 'agent_error' | null;

  /**
   * The sandbox it runs in.
   */
  sandbox_id: string;

  /**
   * `starting` → `running` → `exited`. `failed`: the process was never confirmed
   * started (see `reason`: `sandbox_terminated`, `agent_unavailable`, `cancelled` or
   * `agent_error`). An `agent_unavailable` or `cancelled` exec can still move on to
   * `running`, `exited` or `terminated` if its start did reach the sandbox.
   * `terminated`: the process was stopped because the sandbox ended or the exec's
   * `timeout` was reached.
   */
  status: ExecStatus;

  /**
   * Exec timeout in seconds, if set.
   */
  timeout: number | null;

  /**
   * Working directory: the one given, else the sandbox's. `null` when neither is
   * known: the sandbox was created without `workdir` and its image's wasn't read.
   */
  workdir: string | null;
}

export interface ExecRespData {
  /**
   * A process started in a sandbox. It keeps running when clients disconnect. Execs
   * live as long as their sandbox.
   */
  data: Exec;
}

/**
 * `starting` → `running` → `exited`. `failed`: the process was never confirmed
 * started (see `reason`: `sandbox_terminated`, `agent_unavailable`, `cancelled` or
 * `agent_error`). An `agent_unavailable` or `cancelled` exec can still move on to
 * `running`, `exited` or `terminated` if its start did reach the sandbox.
 * `terminated`: the process was stopped because the sandbox ended or the exec's
 * `timeout` was reached.
 */
export type ExecStatus = 'starting' | 'running' | 'exited' | 'failed' | 'terminated';

export interface ExecListParams extends DefaultFlatPaginationParams {
  /**
   * One or more statuses (repeat the parameter).
   */
  status?: Array<ExecStatus>;
}

export interface ExecCreateParams {
  /**
   * Body param: Argv to run, e.g. `["python", "train.py"]`: at most 4096 arguments,
   * each at most 131071 bytes in UTF-8, at most 1 MiB in total, with no NUL byte
   * (else `invalid_command`).
   */
  command: Array<string>;

  /**
   * Body param: Extra environment variables on top of the sandbox's environment.
   * Same rules as on create: POSIX names, no `TELNYX_SANDBOX_` prefix, size limits
   * (else `invalid_env`).
   */
  env?: { [key: string]: string };

  /**
   * Body param: Stop the process after this many seconds (status `terminated`,
   * reason `timeout`). Default: no limit. At most 2147483647 (about 68 years); it
   * never outlives the sandbox.
   */
  timeout?: number | null;

  /**
   * Body param: Absolute working directory (else `invalid_workdir`). Defaults to the
   * sandbox's working directory.
   */
  workdir?: string | null;

  /**
   * Header param: Optional client-chosen key (e.g. a UUID, at most 255 characters)
   * that makes the call safe to retry. Within 24 h, the same key with the same
   * request returns the stored response instead of acting twice; the same key with a
   * different request fails with `idempotency_key_reused`; a request with a key
   * that's still being processed fails with `request_in_progress`.
   */
  'Idempotency-Key'?: string;
}

export interface ExecRetrieveParams {
  /**
   * Path param: Sandbox ID (`sb-…`).
   */
  sandbox_id: string;

  /**
   * Query param: Seconds to wait for the exec to end. `0` (default) returns at once;
   * the server waits at most 10 s and clamps larger values.
   */
  wait?: number;
}

export interface ExecKillParams {
  /**
   * Path param: Sandbox ID (`sb-…`).
   */
  sandbox_id: string;

  /**
   * Body param: Default `SIGKILL`.
   */
  signal?: 'SIGTERM' | 'SIGKILL' | 'SIGINT' | 'SIGHUP' | 'SIGQUIT' | 'SIGUSR1' | 'SIGUSR2';

  /**
   * Header param: Optional client-chosen key (e.g. a UUID, at most 255 characters)
   * that makes the call safe to retry. Within 24 h, the same key with the same
   * request returns the stored response instead of acting twice; the same key with a
   * different request fails with `idempotency_key_reused`; a request with a key
   * that's still being processed fails with `request_in_progress`.
   */
  'Idempotency-Key'?: string;
}

Execs.Stdin = Stdin;

export declare namespace Execs {
  export {
    type Exec as Exec,
    type ExecRespData as ExecRespData,
    type ExecStatus as ExecStatus,
    type ExecsDefaultFlatPagination as ExecsDefaultFlatPagination,
    type ExecListParams as ExecListParams,
    type ExecCreateParams as ExecCreateParams,
    type ExecRetrieveParams as ExecRetrieveParams,
    type ExecKillParams as ExecKillParams,
  };

  export { Stdin as Stdin, type StdinCloseParams as StdinCloseParams };
}
