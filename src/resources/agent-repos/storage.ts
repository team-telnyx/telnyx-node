// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as AgentReposAPI from './agent-repos';
import { APIPromise } from '../../core/api-promise';
import { buildHeaders } from '../../internal/headers';
import { RequestOptions } from '../../internal/request-options';

/**
 * Where the organization's data lives, usage counts and maintenance.
 */
export class Storage extends APIResource {
  /**
   * Removes the named data bucket from the organization's storage record, so
   * repository data is read from and written to the home bucket again. Nothing is
   * moved between buckets. Allowed only while the organization has no namespace.
   * Reads no request body.
   *
   * @example
   * ```ts
   * await client.agentRepos.storage.deleteAll();
   * ```
   */
  deleteAll(options?: RequestOptions): APIPromise<void> {
    return this._client.delete('/agent_repos/storage', {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Returns where the organization's data lives. Every record of the organization
   * (repository manifests and pack files, the catalog of namespaces and
   * repositories, token digests, events and webhook settings) is kept in a bucket in
   * the organization's own Telnyx Cloud Storage account, named `agent-repos-`
   * followed by 20 hex characters and created on first use. When the organization
   * has named a data bucket with `PUT /agent_repos/storage`, the answer names that
   * bucket. An organization with no storage record answers its home bucket, with
   * `created_by` set to `service` and no `created_at` or `verified_at`.
   *
   * @example
   * ```ts
   * const storages = await client.agentRepos.storage.list();
   * ```
   */
  list(options?: RequestOptions): APIPromise<StorageListResponse> {
    return this._client.get('/agent_repos/storage', options);
  }

  /**
   * Names a bucket in the organization's own Telnyx Cloud Storage account to hold
   * repository data (manifests and pack files); the small records stay in the home
   * bucket. The bucket must already exist in the account's bucket list: Agent Repos
   * never creates a named bucket, and proves it again every 10 minutes. No access
   * key is sent or stored; Agent Repos acts with the identity of the request's API
   * key. Before the bucket is accepted it is probed: it must accept a write, a read,
   * a conditional write and a list, and refuse a stale conditional write. Storage
   * may be set only while the organization has no namespace, because data is never
   * moved between buckets. A body with a region and no bucket keeps the home bucket.
   *
   * @example
   * ```ts
   * const storage = await client.agentRepos.storage.create({
   *   region: 'us-east-1',
   *   bucket: 'my-agent-repos',
   * });
   * ```
   */
  create(body: StorageCreateParams, options?: RequestOptions): APIPromise<StorageCreateResponse> {
    return this._client.put('/agent_repos/storage', { body, ...options });
  }
}

export interface StorageCreateResponse extends Omit<AgentReposAPI.Envelope, 'data'> {
  data?: StorageCreateResponse.Data;
}

export namespace StorageCreateResponse {
  export interface Data {
    /**
     * Always `customer`: a bucket in the organization's own Telnyx Cloud Storage
     * account.
     */
    kind: string;

    /**
     * The name of the customer bucket.
     */
    bucket?: string;

    /**
     * When the customer storage was first set; the same as verified_at on the first
     * set.
     */
    created_at?: string;

    /**
     * `service` when Agent Repos created the bucket, or `customer` when the
     * organization named one.
     */
    created_by?: string;

    /**
     * The Telnyx Cloud Storage region of the customer bucket.
     */
    region?: string;

    /**
     * When the bucket passed the probe, as the request was handled.
     */
    verified_at?: string;
  }
}

export interface StorageListResponse extends Omit<AgentReposAPI.Envelope, 'data'> {
  data?: StorageListResponse.Data;
}

export namespace StorageListResponse {
  export interface Data {
    /**
     * Always `customer`: a bucket in the organization's own Telnyx Cloud Storage
     * account.
     */
    kind: string;

    /**
     * The name of the customer bucket; only on the customer form.
     */
    bucket?: string;

    /**
     * When the customer storage was first set; only on the customer form.
     */
    created_at?: string;

    /**
     * `service` when Agent Repos created the bucket, or `customer` when the
     * organization named one.
     */
    created_by?: string;

    /**
     * The Telnyx Cloud Storage region of the customer bucket; only on the customer
     * form.
     */
    region?: string;

    /**
     * When the bucket last passed the probe; only on the customer form.
     */
    verified_at?: string;
  }
}

export interface StorageCreateParams {
  /**
   * The Telnyx Cloud Storage region of the bucket: `us-central-1`, `us-east-1` or
   * `us-west-1`.
   */
  region: string;

  /**
   * The name of an existing bucket in the organization's account: 3 to 63 characters
   * of lowercase letters, digits, dots and dashes, starting and ending with a letter
   * or digit, and not shaped like an IP address. Omit it to keep the home bucket.
   */
  bucket?: string;
}

export declare namespace Storage {
  export {
    type StorageCreateResponse as StorageCreateResponse,
    type StorageListResponse as StorageListResponse,
    type StorageCreateParams as StorageCreateParams,
  };
}
