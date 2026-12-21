// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import * as SandboxesAPI from './sandboxes';
import * as FilesAPI from './files';
import {
  FileCreateParams,
  FileCreateResponse,
  FileDeleteAllParams,
  FileEntriesDefaultFlatPagination,
  FileEntry,
  FileListParams,
  Files,
} from './files';
import * as StdinAPI from './stdin';
import { Stdin, StdinCloseParams } from './stdin';
import * as ExecsAPI from './execs/execs';
import {
  Exec,
  ExecCreateParams,
  ExecKillParams,
  ExecListParams,
  ExecRespData,
  ExecRetrieveParams,
  ExecStatus,
  Execs,
  ExecsDefaultFlatPagination,
} from './execs/execs';
import { APIPromise } from '../../../core/api-promise';
import {
  DefaultFlatPagination,
  type DefaultFlatPaginationParams,
  PagePromise,
} from '../../../core/pagination';
import { buildHeaders } from '../../../internal/headers';
import { RequestOptions } from '../../../internal/request-options';
import { path } from '../../../internal/utils/path';

export class Sandboxes extends APIResource {
  execs: ExecsAPI.Execs = new ExecsAPI.Execs(this._client);
  files: FilesAPI.Files = new FilesAPI.Files(this._client);
  stdin: StdinAPI.Stdin = new StdinAPI.Stdin(this._client);

  /**
   * Lists your organization's sandboxes, newest first. Without `state`, only
   * non-terminated sandboxes are listed; add `state=terminated` for finished ones.
   * Filter by exact `name`, or by tags with `tag[<key>]=<value>`; every given tag
   * must match.
   *
   * Terminated sandboxes stay readable for at least 30 days.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const sandbox of client.ai.sandboxes.list()) {
   *   // ...
   * }
   * ```
   */
  list(
    query: SandboxListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<SandboxesDefaultFlatPagination, Sandbox> {
    return this._client.getAPIList('/ai/sandboxes', DefaultFlatPagination<Sandbox>, { query, ...options });
  }

  /**
   * Creates a sandbox and returns it at once in state `queued`. It then starts in
   * the background (`queued` → `preparing`, when its GPUs need preparing →
   * `scheduled` → `starting` → `running`); follow it with
   * `GET /ai/sandboxes/{sandbox_id}`, or wait for it to end with
   * `GET /ai/sandboxes/{sandbox_id}/wait`.
   *
   * Set `gpu` to a type and a count from its `allowed_counts`, as listed by
   * `GET /ai/sandbox-gpu-types`: from one GPU up to the type's largest count, which
   * is a whole GPU node. The sandbox's CPU, memory and disk are the type's per-GPU
   * sizes × the count.
   *
   * Defaults: `timeout` 300 s (send `null` for no limit), `queue_timeout` 600 s,
   * network mode `public`.
   *
   * When there's no capacity, the sandbox waits in the queue for up to
   * `queue_timeout`; queued and preparing time isn't billed. A create that would
   * take your organization over its GPU limit for the type fails at once with
   * `quota_exceeded`; contact support to raise the limit.
   *
   * Each identifier in `secrets` names one of your organization's integration
   * secrets and becomes an environment variable named by the identifier in upper
   * case (`hf_token` → `HF_TOKEN`), holding the secret's value when the sandbox
   * starts. Only `bearer` secrets whose identifiers are lowercase letters, digits
   * and `_` (not starting with a digit) can be named; anything else fails at once
   * with `invalid_env` or `unknown_secret`. A secret deleted before the sandbox
   * starts ends it with `secret_not_found`.
   *
   * Send an `Idempotency-Key`: if the response is lost, a retry with the same key
   * returns the same sandbox instead of starting (and billing) a second one.
   *
   * @example
   * ```ts
   * const sandboxRespData = await client.ai.sandboxes.create({
   *   gpu: { type: 'B300', count: 8 },
   *   image: { ref: 'ghcr.io/acme/trainer:1.4' },
   *   command: ['python', 'train.py'],
   *   env: { EPOCHS: '3' },
   *   name: 'train-run-42',
   *   queue_timeout: 1800,
   *   tags: { project: 'llm-ft' },
   *   timeout: 36000,
   *   workdir: '/app',
   * });
   * ```
   */
  create(params: SandboxCreateParams, options?: RequestOptions): APIPromise<SandboxRespData> {
    const { 'Idempotency-Key': idempotencyKey, ...body } = params;
    return this._client.post('/ai/sandboxes', {
      body,
      ...options,
      headers: buildHeaders([
        { ...(idempotencyKey != null ? { 'Idempotency-Key': idempotencyKey } : undefined) },
        options?.headers,
      ]),
    });
  }

  /**
   * Returns one sandbox: its `state`, `termination_reason`, `exit_code` and `ready`,
   * what was requested, and what was resolved. Poll it to follow a sandbox starting
   * up (`state: running`, `ready: true`).
   *
   * Terminated sandboxes stay readable for at least 30 days.
   *
   * @example
   * ```ts
   * const sandboxRespData = await client.ai.sandboxes.retrieve(
   *   'sb-0192f1c2-7a4b-7c3e-9d1e-2f3a4b5c6d7e',
   * );
   * ```
   */
  retrieve(sandboxID: string, options?: RequestOptions): APIPromise<SandboxRespData> {
    return this._client.get(path`/ai/sandboxes/${sandboxID}`, options);
  }

  /**
   * Replaces the sandbox's whole tag set; `{}` clears it. Tags are the only thing
   * you can change after create; any other field is rejected. Works on terminated
   * sandboxes too.
   *
   * @example
   * ```ts
   * const sandboxRespData = await client.ai.sandboxes.update(
   *   'sb-0192f1c2-7a4b-7c3e-9d1e-2f3a4b5c6d7e',
   *   { tags: { project: 'llm-ft', stage: 'eval' } },
   * );
   * ```
   */
  update(
    sandboxID: string,
    params: SandboxUpdateParams,
    options?: RequestOptions,
  ): APIPromise<SandboxRespData> {
    const { 'Idempotency-Key': idempotencyKey, ...body } = params;
    return this._client.patch(path`/ai/sandboxes/${sandboxID}`, {
      body,
      ...options,
      headers: buildHeaders([
        { ...(idempotencyKey != null ? { 'Idempotency-Key': idempotencyKey } : undefined) },
        options?.headers,
      ]),
    });
  }

  /**
   * The output (stdout and stderr) of the sandbox's main process. Exec output isn't
   * included; read it through the exec attach WebSocket.
   *
   * - **`follow=false` (default):** one page of stored output as JSON, in order.
   *   Paging uses a cursor, not page numbers, because the log keeps growing: pass
   *   `meta.next_page_after` as `page[after]` for the next page.
   *   `meta.next_page_after` is `null` once you've reached the end of what's stored
   *   so far; keep your last position to poll a running sandbox.
   * - **`follow=true`:** a Server-Sent Events stream (`text/event-stream`): the
   *   output stored so far, then new output a few seconds after the sandbox prints
   *   it. Every `log` and `gap` event's `id` is a position: after a cut connection
   *   (e.g. the edge proxy's ~600 s connection limit), reconnect with
   *   `Last-Event-ID` (or `page[after]`) to continue without gaps or duplicates. A
   *   heartbeat comment arrives every 30 s. Once the sandbox has ended and every
   *   stored line was sent, an `end` event says how its log ended: `complete`,
   *   `incomplete` (with `reason`), or `settling` (a later read may return more);
   *   then the stream closes. A sandbox that hasn't ended, queued ones included,
   *   never gets `end`.
   *
   * Every line names its stream, and `stream=stdout|stderr` keeps only that stream's
   * lines (and the gaps that touch it), with either value of `follow`. Lines are in
   * the order they were stored, which closely follows the order the sandbox printed
   * them (lines a few seconds apart can interleave); each carries the time it was
   * written, to the nanosecond. Lines are cut at 256 KiB, and bytes that weren't
   * valid UTF-8 appear as U+FFFD.
   *
   * Output that isn't available is shown in place as a `gap` entry, never skipped,
   * with its reason: `expired` (past its retention, or removed or changed in your
   * bucket), `log_bucket_unavailable` (your bucket couldn't be written) or
   * `size_cap_reached`. A position that isn't one this API returned is a `422`.
   *
   * The logs are stored in your own Cloud Storage bucket (the sandbox's
   * `log_bucket`), where you can also read them with any S3 tool: under
   * `sandboxes/{sandbox_id}/`, zstd-compressed NDJSON objects, one record per line,
   * `{"ts": …, "stream": "stdout"|"stderr", "line": …}`: chunk objects
   * (`chunks/<sha256>.ndjson.zst`) while the sandbox runs, then the whole log as
   * `logs-<id>-<nnnn>.ndjson.zst`.
   *
   * @example
   * ```ts
   * const response = await client.ai.sandboxes.retrieveLogs(
   *   'sb-0192f1c2-7a4b-7c3e-9d1e-2f3a4b5c6d7e',
   * );
   * ```
   */
  retrieveLogs(
    sandboxID: string,
    params: SandboxRetrieveLogsParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<SandboxRetrieveLogsResponse> {
    const { 'Last-Event-ID': lastEventID, ...query } = params ?? {};
    return this._client.get(path`/ai/sandboxes/${sandboxID}/logs`, {
      query,
      ...options,
      headers: buildHeaders([
        { ...(lastEventID != null ? { 'Last-Event-ID': lastEventID } : undefined) },
        options?.headers,
      ]),
    });
  }

  /**
   * The latest values plus a per-minute series for a time range: CPU, memory, disk,
   * network, and each GPU's utilization and memory. The range defaults to the last
   * 60 minutes of the sandbox's life (up to now, or to its end) and spans at most 24
   * h; the series has one point per 60 s, is empty where nothing is stored, and is
   * kept 30 days.
   *
   * CPU, network and disk are measured on the host, outside the sandbox; disk is the
   * bytes used on `/data`, the sandbox's disk, refreshed every one to two minutes,
   * and doesn't include the root filesystem. Memory and GPU numbers are reported
   * from inside the sandbox. Memory, disk and GPU numbers are for display only. GPU
   * numbers are read inside the sandbox with `nvidia-smi` about every 15 s, so they
   * need an image with glibc. A sandbox's last few seconds, and a sandbox that lives
   * less than about 15 s, may not be measured.
   *
   * @example
   * ```ts
   * const response = await client.ai.sandboxes.retrieveMetrics(
   *   'sb-0192f1c2-7a4b-7c3e-9d1e-2f3a4b5c6d7e',
   * );
   * ```
   */
  retrieveMetrics(
    sandboxID: string,
    query: SandboxRetrieveMetricsParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<SandboxRetrieveMetricsResponse> {
    return this._client.get(path`/ai/sandboxes/${sandboxID}/metrics`, { query, ...options });
  }

  /**
   * Stops the sandbox. A queued or preparing sandbox is cancelled at once. A sandbox
   * that has been placed is stopped asynchronously: its processes get `SIGTERM`,
   * then `SIGKILL` if they're still running after a grace period, and it reaches
   * `terminated` with `termination_reason: terminated_by_user` and the main
   * process's `exit_code` if it ran. The response shows the sandbox as it is now;
   * use `GET /ai/sandboxes/{sandbox_id}/wait` to see it end.
   *
   * If the sandbox already ended on its own, its own reason stays. Terminating a
   * terminated sandbox succeeds and changes nothing.
   *
   * @example
   * ```ts
   * const sandboxRespData = await client.ai.sandboxes.terminate(
   *   'sb-0192f1c2-7a4b-7c3e-9d1e-2f3a4b5c6d7e',
   * );
   * ```
   */
  terminate(
    sandboxID: string,
    params: SandboxTerminateParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<SandboxRespData> {
    const { 'Idempotency-Key': idempotencyKey } = params ?? {};
    return this._client.post(path`/ai/sandboxes/${sandboxID}/terminate`, {
      ...options,
      headers: buildHeaders([
        { ...(idempotencyKey != null ? { 'Idempotency-Key': idempotencyKey } : undefined) },
        options?.headers,
      ]),
    });
  }

  /**
   * Long-poll: returns as soon as the sandbox is `terminated`, or after at most 10
   * s, whichever comes first, always with `200` and the sandbox as it is then. If
   * `state` isn't `terminated` yet, call again. This is how you wait for a
   * long-running sandbox without holding one connection open.
   *
   * @example
   * ```ts
   * const sandboxRespData =
   *   await client.ai.sandboxes.retrieveWait(
   *     'sb-0192f1c2-7a4b-7c3e-9d1e-2f3a4b5c6d7e',
   *   );
   * ```
   */
  retrieveWait(
    sandboxID: string,
    query: SandboxRetrieveWaitParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<SandboxRespData> {
    return this._client.get(path`/ai/sandboxes/${sandboxID}/wait`, { query, ...options });
  }
}

export type SandboxesDefaultFlatPagination = DefaultFlatPagination<Sandbox>;

/**
 * The GPU type and count to rent. Only types listed by `GET /ai/sandbox-gpu-types`
 * are accepted, with a count from their `allowed_counts`; anything else fails with
 * `resources_not_allowed`. The type's largest count is a whole node of that type.
 */
export interface GPUSpec {
  /**
   * A count from the type's `allowed_counts`: from one GPU up to the node's GPU
   * count, which rents the whole node.
   */
  count: number;

  /**
   * GPU type, e.g. `B300`.
   */
  type: string;
}

/**
 * The container image to run. The image must be publicly pullable and have a
 * `linux/amd64` variant.
 */
export interface ImageSpec {
  /**
   * Image reference, e.g. `ghcr.io/acme/trainer:1.4`. The image must be publicly
   * pullable and have a `linux/amd64` variant. The registry must be a public DNS
   * name; IP literals, `localhost`, single-label hosts and internal registries fail
   * with `registry_not_allowed`.
   */
  ref: string;
}

/**
 * Which output stream a line came from.
 */
export type LogStream = 'stdout' | 'stderr';

/**
 * How to tell the sandbox is ready; drives the `ready` field. Set exactly one of
 * `tcp_port` or `exec`; the other may be omitted or `null`.
 */
export type ReadinessProbe = ReadinessProbe.TcpPortProbe | ReadinessProbe.ExecProbe;

export namespace ReadinessProbe {
  export interface TcpPortProbe {
    /**
     * Ready once this port accepts connections inside the sandbox.
     */
    tcp_port: number;

    /**
     * Not set for a TCP port probe.
     */
    exec?: null;
  }

  export interface ExecProbe {
    /**
     * Ready once this command (argv) exits with 0.
     */
    exec: Array<string>;

    /**
     * Not set for an exec probe.
     */
    tcp_port?: null;
  }
}

/**
 * A sandbox: one container image running in its own virtual machine. Terminated
 * sandboxes stay readable for at least 30 days.
 */
export interface Sandbox {
  /**
   * Sandbox ID (`sb-…`).
   */
  id: string;

  /**
   * Allowed CIDRs, if any.
   */
  cidr_allowlist: Array<string> | null;

  /**
   * As requested.
   */
  command: Array<string> | null;

  /**
   * CPU cores: the GPU type's per-GPU default × the GPU count.
   */
  cpu: number;

  /**
   * When it was created.
   */
  created_at: string;

  /**
   * Size in GiB of `/data`, the sandbox's own disk: the GPU type's per-GPU default ×
   * the GPU count. Writing past it fails with "no space left on device", and the
   * sandbox keeps running. Everything written outside `/data` counts against the
   * root filesystem's separate limit (`root_disk_gib` in the GPU types list); going
   * past that ends the sandbox with `disk_limit_exceeded`.
   */
  disk_gib: number;

  /**
   * As requested.
   */
  env: { [key: string]: string };

  /**
   * The main process's exit code; set whenever it ran.
   */
  exit_code: number | null;

  /**
   * The rented GPU type and count.
   */
  gpu: GPUSpec;

  /**
   * Idle timeout in seconds, if set.
   */
  idle_timeout: number | null;

  /**
   * The container image to run. The image must be publicly pullable and have a
   * `linux/amd64` variant.
   */
  image: ImageSpec;

  /**
   * The bucket the sandbox's logs go to, the bucket created for you included; `null`
   * until it's known.
   */
  log_bucket: string | null;

  /**
   * Some output is permanently missing from the archive.
   */
  logs_incomplete: boolean;

  /**
   * Why some of the sandbox's output is permanently missing from the archive:
   * `log_bucket_unavailable` (the log bucket couldn't be written), `node_lost` (the
   * sandbox's node was lost), `logs_missing` (output was lost on its way to the
   * archive), `logs_unverified` (the sandbox's output couldn't be counted, so the
   * archive can't be shown complete), or `size_cap_reached` (the output passed the
   * size cap).
   */
  logs_incomplete_reason:
    | 'log_bucket_unavailable'
    | 'node_lost'
    | 'logs_missing'
    | 'logs_unverified'
    | 'size_cap_reached'
    | null;

  /**
   * Memory in MiB: the GPU type's per-GPU default × the GPU count.
   */
  memory_mib: number;

  /**
   * Name, if one was given.
   */
  name: string | null;

  /**
   * Fixed at create.
   */
  network_mode: 'public' | 'blocked' | 'allowlist';

  /**
   * Queue timeout in seconds.
   */
  queue_timeout: number;

  /**
   * How to tell the sandbox is ready; drives the `ready` field. Set exactly one of
   * `tcp_port` or `exec`; the other may be omitted or `null`.
   */
  readiness_probe: ReadinessProbe | null;

  /**
   * Whether the readiness probe passes. Without a probe, `true` once `running`.
   */
  ready: boolean;

  /**
   * What actually runs, resolved before the sandbox is placed. Set once the image is
   * resolved.
   */
  resolved: Sandbox.Resolved | null;

  /**
   * The identifiers of the integration secrets given to the sandbox as environment
   * variables. Values are never shown.
   */
  secrets: Array<string>;

  /**
   * When it entered `running`.
   */
  started_at: string | null;

  /**
   * Lifecycle state: `queued` → `preparing` (GPU preparation, when needed) →
   * `scheduled` → `starting` (pulling the image) → `running` → `terminated`. Any
   * non-terminal state can go straight to `terminated`, which is final.
   */
  state: SandboxState;

  /**
   * Your tags.
   */
  tags: { [key: string]: string };

  /**
   * When it entered `terminated`.
   */
  terminated_at: string | null;

  /**
   * Why the sandbox ended, when there's more to say than `termination_reason`. Set
   * in three cases only. With `image_pull_failed`, before the sandbox ran: the
   * registry's own message, or what Telnyx's checks of the image found (the
   * reference, the image's platform, ENTRYPOINT/CMD, WorkingDir or User). Text from
   * your registry is shown as received, cleaned of control characters. With
   * `internal_error`: a short reason from Telnyx, such as the sandbox's disk not
   * being ready. With `secret_not_found`: which secret couldn't be read, and why.
   */
  termination_message: string | null;

  /**
   * Why the sandbox ended. Always set once `state` is `terminated`.
   *
   * - Before running: `queue_timeout`, `terminated_by_user` (cancelled while
   *   queued), `image_pull_failed` (the image can't be used; `termination_message`
   *   says why when it's known), `no_command` (the image has no ENTRYPOINT or CMD
   *   and no `command` was given), `secret_not_found` (a secret named in `secrets`
   *   couldn't be read when the sandbox started; `termination_message` says which),
   *   `account_suspended`, `killed_by_operator`, `spend_limit_reached`,
   *   `internal_error`.
   * - From running: `exit` (see `exit_code`), `timeout`, `idle_timeout`,
   *   `terminated_by_user`, `oom_killed`, `disk_limit_exceeded`,
   *   `account_suspended`, `killed_by_operator`, `spend_limit_reached`, `node_lost`,
   *   `internal_error`.
   *
   * `spend_limit_reached`: your account, or the API key that created the sandbox,
   * reached its Sandboxes spend limit. A sandbox ended this way isn't restarted when
   * the limit is raised.
   */
  termination_reason:
    | 'exit'
    | 'timeout'
    | 'idle_timeout'
    | 'queue_timeout'
    | 'terminated_by_user'
    | 'image_pull_failed'
    | 'no_command'
    | 'secret_not_found'
    | 'oom_killed'
    | 'disk_limit_exceeded'
    | 'account_suspended'
    | 'killed_by_operator'
    | 'spend_limit_reached'
    | 'node_lost'
    | 'internal_error'
    | null;

  /**
   * Maximum lifetime in seconds; `null` means no limit.
   */
  timeout: number | null;

  /**
   * As requested.
   */
  workdir: string | null;
}

export namespace Sandbox {
  /**
   * What actually runs, resolved before the sandbox is placed. Set once the image is
   * resolved.
   */
  export interface Resolved {
    /**
     * Final argv.
     */
    command: Array<string>;

    /**
     * Image pinned by digest: `host/repo@sha256:…`.
     */
    image: string;

    /**
     * Final working directory.
     */
    workdir: string;
  }
}

export interface SandboxRespData {
  /**
   * A sandbox: one container image running in its own virtual machine. Terminated
   * sandboxes stay readable for at least 30 days.
   */
  data: Sandbox;
}

/**
 * Lifecycle state: `queued` → `preparing` (GPU preparation, when needed) →
 * `scheduled` → `starting` (pulling the image) → `running` → `terminated`. Any
 * non-terminal state can go straight to `terminated`, which is final.
 */
export type SandboxState = 'queued' | 'preparing' | 'scheduled' | 'starting' | 'running' | 'terminated';

/**
 * A page of stored output, in order. Paged by cursor: pass `meta.next_page_after`
 * as `page[after]` for the next page.
 */
export interface SandboxRetrieveLogsResponse {
  data: Array<SandboxRetrieveLogsResponse.LogLine | SandboxRetrieveLogsResponse.LogGap>;

  /**
   * Pagination metadata for log reads, which page by cursor. A growing log can't be
   * numbered or counted stably, so there's no `page_number`, `total_pages` or
   * `total_results`.
   */
  meta: SandboxRetrieveLogsResponse.Meta;
}

export namespace SandboxRetrieveLogsResponse {
  /**
   * One line of the sandbox's output.
   */
  export interface LogLine {
    /**
     * The text, without its newline. Lines are cut at 256 KiB, and bytes that weren't
     * valid UTF-8 appear as U+FFFD.
     */
    line: string;

    /**
     * Opaque position of this line; pass it as `page[after]` (or `Last-Event-ID`) to
     * continue right after it.
     */
    position: string;

    /**
     * `stdout` or `stderr`.
     */
    stream: SandboxesAPI.LogStream;

    /**
     * When the container runtime wrote the line.
     */
    ts: string;

    type: 'line';
  }

  /**
   * Output that isn't available, reported in place instead of being skipped.
   */
  export interface LogGap {
    /**
     * Start of the missing range; `null` when unknown.
     */
    from_ts: string | null;

    /**
     * Opaque position of the gap; pass it as `page[after]` (or `Last-Event-ID`) to
     * continue right after it.
     */
    position: string;

    /**
     * Why the output isn't there: `expired` (past its retention, removed from your
     * bucket, or changed there), `log_bucket_unavailable` (your log bucket couldn't be
     * written, so the output wasn't stored), or `size_cap_reached` (the sandbox's
     * output passed the size cap).
     */
    reason: 'expired' | 'log_bucket_unavailable' | 'size_cap_reached';

    /**
     * How many lines are missing; `null` when unknown.
     */
    records: number | null;

    /**
     * Which output stream a line came from.
     */
    stream: SandboxesAPI.LogStream | null;

    /**
     * End of the missing range; `null` when unknown.
     */
    to_ts: string | null;

    type: 'gap';
  }

  /**
   * Pagination metadata for log reads, which page by cursor. A growing log can't be
   * numbered or counted stably, so there's no `page_number`, `total_pages` or
   * `total_results`.
   */
  export interface Meta {
    /**
     * Value to pass as `page[after]` to get the next page. `null` means you have
     * reached the end of the output available so far.
     */
    next_page_after: string | null;

    /**
     * Records per page.
     */
    page_size: number;
  }
}

export interface SandboxRetrieveMetricsResponse {
  /**
   * Latest values plus the per-minute series for the requested range.
   */
  data: SandboxRetrieveMetricsResponse.Data;
}

export namespace SandboxRetrieveMetricsResponse {
  /**
   * Latest values plus the per-minute series for the requested range.
   */
  export interface Data {
    /**
     * Start of the range.
     */
    from: string;

    /**
     * The most recent sample (taken every 15 s).
     */
    latest: Data.Latest | null;

    /**
     * The sandbox.
     */
    sandbox_id: string;

    /**
     * Per-minute samples in the range; empty when none are stored.
     */
    series: Array<Data.Series>;

    /**
     * Series resolution in seconds (always 60).
     */
    step_seconds: number;

    /**
     * End of the range.
     */
    to: string;
  }

  export namespace Data {
    /**
     * The most recent sample (taken every 15 s).
     */
    export interface Latest {
      /**
       * Host-measured (trusted). Average since the previous sample (usually about 15 s
       * earlier; for the first, since the sandbox started), in cores: CPU used by the
       * whole sandbox VM, its virtualization overhead included, so a busy sandbox can
       * read above its `cpu`, by up to 1 core. `null` when not reported for this period.
       */
      cpu_cores: number | null;

      /**
       * Bytes used on `/data`, the sandbox's disk, measured outside the sandbox every
       * one to two minutes; for display only. It doesn't include the root filesystem.
       * `null` when not measured.
       */
      disk_bytes: number | null;

      /**
       * One entry per GPU, ordered by `index`; `null` when not reported for this period
       * (for example, sandboxes started before GPU metrics, or images without glibc).
       */
      gpus: Array<Latest.GPU> | null;

      /**
       * Guest-reported, display only. Memory used inside the sandbox: its processes,
       * page cache in active use, and what it keeps in memory, such as files in
       * `/dev/shm` and the kept output of its execs. Not the sandbox VM's total. Bytes,
       * at the latest sample. `null` when not reported for this period.
       */
      mem_bytes: number | null;

      /**
       * Host-measured (trusted). Bytes received by the sandbox since the previous sample
       * (usually about 15 s earlier; for the first, since the sandbox started). `null`
       * when not reported.
       */
      net_rx_bytes: number | null;

      /**
       * Host-measured (trusted). Bytes sent from the sandbox since the previous sample
       * (usually about 15 s earlier; for the first, since the sandbox started). `null`
       * when not reported.
       */
      net_tx_bytes: number | null;

      /**
       * When the latest sample was taken. Each value in `latest` is from within a minute
       * of it, except `disk_bytes`, which is refreshed every one to two minutes and
       * shown for up to four, and `gpus`; both may be newer than `ts`.
       */
      ts: string;
    }

    export namespace Latest {
      /**
       * One GPU in the latest sample.
       */
      export interface GPU {
        /**
         * The GPU's number as `nvidia-smi` shows it inside the sandbox.
         */
        index: number;

        /**
         * Guest-reported, display only. GPU memory in use, as `nvidia-smi` reports it (the
         * driver's own allocations included), bytes, measured in MiB. `null` when not
         * reported.
         */
        mem_bytes: number | null;

        /**
         * Guest-reported, display only. Share of time a kernel was running on the GPU,
         * percent, averaged over the GPU driver's recent samples before the reading; not
         * how many of the GPU's cores were busy. `null` when not reported.
         */
        util: number | null;
      }
    }

    /**
     * One minute of usage.
     */
    export interface Series {
      /**
       * Host-measured (trusted). Average over the minute, in cores: CPU used by the
       * whole sandbox VM, its virtualization overhead included, so a busy sandbox can
       * read above its `cpu`, by up to 1 core. `null` when not reported for this period.
       */
      cpu_cores_avg: number | null;

      /**
       * Host-measured (trusted). Peak in the minute: the busiest interval between two
       * samples (about 15 s), in cores: CPU used by the whole sandbox VM, its
       * virtualization overhead included, so a busy sandbox can read above its `cpu`, by
       * up to 1 core. `null` when not reported for this period.
       */
      cpu_cores_max: number | null;

      /**
       * Bytes used on `/data` at the minute's last measurement. `null` when not measured
       * in that minute.
       */
      disk_bytes: number | null;

      /**
       * One entry per GPU, ordered by `index`; `null` when not reported for this period
       * (for example, sandboxes started before GPU metrics, or images without glibc).
       */
      gpus: Array<Series.GPU> | null;

      /**
       * Guest-reported, display only. Memory used inside the sandbox: its processes,
       * page cache in active use, and what it keeps in memory, such as files in
       * `/dev/shm` and the kept output of its execs. Not the sandbox VM's total. Average
       * of the minute's samples (about every 15 s), bytes. `null` when not reported for
       * this period.
       */
      mem_bytes_avg: number | null;

      /**
       * Guest-reported, display only. Memory used inside the sandbox: its processes,
       * page cache in active use, and what it keeps in memory, such as files in
       * `/dev/shm` and the kept output of its execs. Not the sandbox VM's total. Highest
       * of the minute's samples, bytes. `null` when not reported for this period.
       */
      mem_bytes_max: number | null;

      /**
       * Host-measured (trusted). Bytes received by the sandbox in the minute. After a
       * gap in measurement, the gap's bytes are in the first minute measured after it.
       * `null` when not reported.
       */
      net_rx_bytes: number | null;

      /**
       * Host-measured (trusted). Bytes sent from the sandbox in the minute. After a gap
       * in measurement, the gap's bytes are in the first minute measured after it.
       * `null` when not reported.
       */
      net_tx_bytes: number | null;

      /**
       * Start of the minute.
       */
      ts: string;
    }

    export namespace Series {
      /**
       * One GPU in a per-minute sample.
       */
      export interface GPU {
        /**
         * The GPU's number as `nvidia-smi` shows it inside the sandbox.
         */
        index: number;

        /**
         * Guest-reported, display only. GPU memory in use, as `nvidia-smi` reports it (the
         * driver's own allocations included), measured in MiB. Average of the minute's
         * readings, bytes. `null` when not reported for this period.
         */
        mem_bytes: number | null;

        /**
         * Guest-reported, display only. GPU memory in use, as `nvidia-smi` reports it (the
         * driver's own allocations included), measured in MiB. Highest of the minute's
         * readings, bytes. `null` when not reported for this period.
         */
        mem_bytes_max: number | null;

        /**
         * Guest-reported, display only. Share of time a kernel was running on the GPU,
         * percent, averaged over the GPU driver's recent samples before each reading; not
         * how many of the GPU's cores were busy. Average of the minute's readings (about
         * every 15 s), percent. `null` when not reported for this period.
         */
        util_avg: number | null;

        /**
         * Guest-reported, display only. Share of time a kernel was running on the GPU,
         * percent, averaged over the GPU driver's recent samples before each reading; not
         * how many of the GPU's cores were busy. The minute's busiest reading, percent.
         * `null` when not reported for this period.
         */
        util_max: number | null;
      }
    }
  }
}

export interface SandboxListParams extends DefaultFlatPaginationParams {
  /**
   * Exact sandbox name.
   */
  name?: string;

  /**
   * One or more states (repeat the parameter). Without it, only non-terminated
   * sandboxes are listed.
   */
  state?: Array<SandboxState>;

  /**
   * Filter by tags: `tag[<key>]=<value>`, repeatable; every given tag must match.
   */
  tag?: { [key: string]: string };
}

export interface SandboxCreateParams {
  /**
   * Body param: The GPU type and a count from its `allowed_counts`, as listed by
   * `GET /ai/sandbox-gpu-types`. The sandbox gets that many GPUs of the type, with
   * the type's per-GPU CPU, memory and disk × the count.
   */
  gpu: GPUSpec;

  /**
   * Body param: The container image to run. The image must be publicly pullable and
   * have a `linux/amd64` variant.
   */
  image: ImageSpec;

  /**
   * Body param: No network at all, not even DNS (network mode `blocked`). Can't be
   * combined with `cidr_allowlist`.
   */
  block_network?: boolean;

  /**
   * Body param: Allow outbound traffic only to these CIDRs (network mode
   * `allowlist`). Internal address ranges are always excluded; a CIDR entirely
   * inside them fails with `cidr_not_allowed`. DNS isn't included: allow your
   * resolver's addresses, or connect by IP. Can't be combined with `block_network`.
   */
  cidr_allowlist?: Array<string> | null;

  /**
   * Body param: Full argv to run, replacing the image's ENTRYPOINT and CMD. Omit it
   * to run the image's own ENTRYPOINT + CMD; if the image has neither, the sandbox
   * ends with `termination_reason: no_command`.
   */
  command?: Array<string> | null;

  /**
   * Body param: Environment variables, on top of the image's. Names must be POSIX
   * names and can't start with `TELNYX_SANDBOX_`; at most 256 variables, 32 KiB each
   * and 256 KiB in total (else `invalid_env`). A secret wins over a plain variable
   * of the same name.
   */
  env?: { [key: string]: string };

  /**
   * Body param: End the sandbox (reason `idle_timeout`) after this many seconds of
   * no activity. Activity is an exec running, starting or finishing, and stdin
   * written to an exec or to the main process. Reading output doesn't count, nor do
   * file calls (reading, writing, listing or deleting files), nor does the main
   * process's own work: a sandbox whose main process is a server, with nothing else
   * going on, ends after `idle_timeout`. Must not exceed `timeout` when that is a
   * number. Default: none.
   */
  idle_timeout?: number | null;

  /**
   * Body param: Your own Cloud Storage bucket for this sandbox's logs. It must
   * exist, belong to your organization, be in the Cloud Storage region this service
   * keeps sandbox logs in, and be writable; otherwise the create fails with
   * `log_bucket_not_allowed`. Omit it to use a bucket created for you in your
   * account, with a 30-day lifecycle rule; the sandbox waits for that bucket before
   * it waits for capacity.
   */
  log_bucket?: string | null;

  /**
   * Body param: Optional name, unique among your non-terminated sandboxes (else
   * `name_conflict`); reusable once the sandbox holding it is terminated. Look it up
   * with `GET /ai/sandboxes?name=…`.
   */
  name?: string | null;

  /**
   * Body param: How long to wait before placement, in seconds: resolving the image,
   * waiting for capacity and preparing GPUs all count. Then the sandbox ends with
   * `queue_timeout`, so with `0` it always does. Queued and preparing time isn't
   * billed.
   */
  queue_timeout?: number;

  /**
   * Body param: How to tell the sandbox is ready; drives the `ready` field. Set
   * exactly one of `tcp_port` or `exec`; the other may be omitted or `null`.
   */
  readiness_probe?: ReadinessProbe | null;

  /**
   * Body param: Identifiers of integration secrets, each given to the sandbox as an
   * environment variable named by the identifier in upper case (`hf_token` →
   * `HF_TOKEN`), holding the secret's value when the sandbox starts. Identifiers
   * must be lowercase letters, digits and `_`, not starting with a digit, at most
   * 253 characters; at most 32 secrets, none twice (else `invalid_env`). Only
   * `bearer` secrets of your organization can be named (else `unknown_secret`). A
   * secret wins over an `env` variable of the same name. Values are never stored or
   * returned. If a secret is deleted before the sandbox starts, the sandbox ends
   * with `secret_not_found`.
   */
  secrets?: Array<string>;

  /**
   * Body param: Your own key/value labels, e.g. `{"project": "llm-ft"}`. At most 20
   * tags; keys 1–63 characters, values up to 255. Filter on them with
   * `GET /ai/sandboxes?tag[<key>]=<value>`.
   */
  tags?: { [key: string]: string };

  /**
   * Body param: Maximum lifetime in seconds. Omitted: 300 s. `null`: no limit; the
   * sandbox runs until it's terminated. There's no maximum. Send an explicit `null`
   * for no limit: a client that drops null fields gets the 300 s default.
   */
  timeout?: number | null;

  /**
   * Body param: Absolute working directory (else `invalid_workdir`). Defaults to the
   * image's WorkingDir, then `/`. Execs default to it too.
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

export interface SandboxUpdateParams {
  /**
   * Body param: Replaces the whole tag set; `{}` clears it. Your own key/value
   * labels, e.g. `{"project": "llm-ft"}`. At most 20 tags; keys 1–63 characters,
   * values up to 255. Filter on them with `GET /ai/sandboxes?tag[<key>]=<value>`.
   */
  tags: { [key: string]: string };

  /**
   * Header param: Optional client-chosen key (e.g. a UUID, at most 255 characters)
   * that makes the call safe to retry. Within 24 h, the same key with the same
   * request returns the stored response instead of acting twice; the same key with a
   * different request fails with `idempotency_key_reused`; a request with a key
   * that's still being processed fails with `request_in_progress`.
   */
  'Idempotency-Key'?: string;
}

export interface SandboxRetrieveLogsParams {
  /**
   * Query param: `false`: one page of stored output as JSON. `true`: a Server-Sent
   * Events stream of the stored output, then new output as it's stored, until the
   * sandbox ends.
   */
  follow?: boolean;

  /**
   * Query param: Continue after this position (`meta.next_page_after`, or an event
   * `id`). Omit it to start at the beginning of the retained log.
   */
  'page[after]'?: string;

  /**
   * Query param: Entries per page (max 100); `follow=false` only.
   */
  'page[size]'?: number;

  /**
   * Query param: Only `stdout` or only `stderr` (and the gaps that touch it), with
   * either value of `follow`.
   */
  stream?: LogStream;

  /**
   * Header param: SSE resume: the last event `id` received. Same as `page[after]`,
   * which wins when both are given.
   */
  'Last-Event-ID'?: string;
}

export interface SandboxRetrieveMetricsParams {
  /**
   * Start of the range (RFC 3339, with a UTC offset). Default: 60 minutes before
   * `to`, clipped to the sandbox's lifetime.
   */
  from?: string;

  /**
   * End of the range (RFC 3339, with a UTC offset). Default: now, or the sandbox's
   * end if it has ended.
   */
  to?: string;
}

export interface SandboxTerminateParams {
  /**
   * Optional client-chosen key (e.g. a UUID, at most 255 characters) that makes the
   * call safe to retry. Within 24 h, the same key with the same request returns the
   * stored response instead of acting twice; the same key with a different request
   * fails with `idempotency_key_reused`; a request with a key that's still being
   * processed fails with `request_in_progress`.
   */
  'Idempotency-Key'?: string;
}

export interface SandboxRetrieveWaitParams {
  /**
   * Seconds to wait. The server waits at most 10 s; larger values are clamped. `0`
   * returns at once.
   */
  timeout?: number;
}

Sandboxes.Execs = Execs;
Sandboxes.Files = Files;
Sandboxes.Stdin = Stdin;

export declare namespace Sandboxes {
  export {
    type GPUSpec as GPUSpec,
    type ImageSpec as ImageSpec,
    type LogStream as LogStream,
    type ReadinessProbe as ReadinessProbe,
    type Sandbox as Sandbox,
    type SandboxRespData as SandboxRespData,
    type SandboxState as SandboxState,
    type SandboxRetrieveLogsResponse as SandboxRetrieveLogsResponse,
    type SandboxRetrieveMetricsResponse as SandboxRetrieveMetricsResponse,
    type SandboxesDefaultFlatPagination as SandboxesDefaultFlatPagination,
    type SandboxListParams as SandboxListParams,
    type SandboxCreateParams as SandboxCreateParams,
    type SandboxUpdateParams as SandboxUpdateParams,
    type SandboxRetrieveLogsParams as SandboxRetrieveLogsParams,
    type SandboxRetrieveMetricsParams as SandboxRetrieveMetricsParams,
    type SandboxTerminateParams as SandboxTerminateParams,
    type SandboxRetrieveWaitParams as SandboxRetrieveWaitParams,
  };

  export {
    Execs as Execs,
    type Exec as Exec,
    type ExecRespData as ExecRespData,
    type ExecStatus as ExecStatus,
    type ExecsDefaultFlatPagination as ExecsDefaultFlatPagination,
    type ExecListParams as ExecListParams,
    type ExecCreateParams as ExecCreateParams,
    type ExecRetrieveParams as ExecRetrieveParams,
    type ExecKillParams as ExecKillParams,
  };

  export {
    Files as Files,
    type FileEntry as FileEntry,
    type FileCreateResponse as FileCreateResponse,
    type FileEntriesDefaultFlatPagination as FileEntriesDefaultFlatPagination,
    type FileDeleteAllParams as FileDeleteAllParams,
    type FileListParams as FileListParams,
    type FileCreateParams as FileCreateParams,
  };

  export { Stdin as Stdin, type StdinCloseParams as StdinCloseParams };
}
