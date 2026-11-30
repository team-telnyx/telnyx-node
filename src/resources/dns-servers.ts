// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { DefaultFlatPagination, type DefaultFlatPaginationParams, PagePromise } from '../core/pagination';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

/**
 * DNS servers resolve private names and forward queries through a Network.
 */
export class DNSServers extends APIResource {
  /**
   * Returns a paginated list of DNS servers on the account. Filter by Network to
   * find its resolvers.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const dnsServer of client.dnsServers.list()) {
   *   // ...
   * }
   * ```
   */
  list(
    query: DNSServerListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<DNSServersDefaultFlatPagination, DNSServer> {
    return this._client.getAPIList('/dns_servers', DefaultFlatPagination<DNSServer>, { query, ...options });
  }

  /**
   * Creates a DNS server on a Network and queues deployment. Every server serves
   * `private.telnyxcompute.com` plus its additional zones. Names outside served and
   * forwarded zones go to the configured forwarders, or to public resolvers when
   * forwarders are empty. Poll the server until its status is `provisioned` before
   * use.
   *
   * @example
   * ```ts
   * const dnsServer = await client.dnsServers.create({
   *   name: 'dns-ashburn',
   *   network_id: '0de011ae-ee53-4df4-ba96-754728eb5aad',
   *   region_code: 'ashburn-va',
   *   forward_zones: [
   *     { zone: 'corp.internal', forwarders: ['10.60.0.53'] },
   *   ],
   *   forwarders: [],
   *   zones: ['corp.example'],
   * });
   * ```
   */
  create(body: DNSServerCreateParams, options?: RequestOptions): APIPromise<DNSServerCreateResponse> {
    return this._client.post('/dns_servers', { body, ...options });
  }

  /**
   * Queues removal and returns the server with status `deleting`. The record
   * disappears after removal completes. Deletion returns HTTP 409 if the server
   * address is a Tailscale router's only advertised route. Add another route or
   * delete that router first.
   *
   * @example
   * ```ts
   * const dnsServer = await client.dnsServers.delete(
   *   '6a09cdc3-8948-47f0-aa62-74ac943d6c58',
   * );
   * ```
   */
  delete(id: string, options?: RequestOptions): APIPromise<DNSServerDeleteResponse> {
    return this._client.delete(path`/dns_servers/${id}`, options);
  }

  /**
   * Returns the DNS server configuration, address, and deployment status. A server
   * outside the account returns HTTP 404.
   *
   * @example
   * ```ts
   * const dnsServer = await client.dnsServers.retrieve(
   *   '6a09cdc3-8948-47f0-aa62-74ac943d6c58',
   * );
   * ```
   */
  retrieve(id: string, options?: RequestOptions): APIPromise<DNSServerRetrieveResponse> {
    return this._client.get(path`/dns_servers/${id}`, options);
  }

  /**
   * Updates the name, zones, forwarders, or forward zones and queues deployment.
   * Each supplied list replaces the stored list. Send an empty object `{}` to retry
   * a failed deployment with the stored configuration. Updates require status
   * `provisioned` or `failed`. The Network and region cannot change.
   *
   * @example
   * ```ts
   * const dnsServer = await client.dnsServers.update(
   *   '6a09cdc3-8948-47f0-aa62-74ac943d6c58',
   * );
   * ```
   */
  update(
    id: string,
    body: DNSServerUpdateParams,
    options?: RequestOptions,
  ): APIPromise<DNSServerUpdateResponse> {
    return this._client.patch(path`/dns_servers/${id}`, { body, ...options });
  }
}

export type DNSServersDefaultFlatPagination = DefaultFlatPagination<DNSServer>;

export interface DNSForwardZone {
  /**
   * One to three IPv4 resolvers reachable through the Network. Public addresses are
   * not allowed.
   */
  forwarders: Array<string>;

  /**
   * The domain to forward, normalized to lowercase without a trailing dot.
   */
  zone: string;
}

export interface DNSServer {
  /**
   * The ID of the DNS server.
   */
  id?: string;

  /**
   * The IPv4 address that hosts on the Network query. Assigned at creation and
   * unchanged for the lifetime of the server.
   */
  address?: string;

  /**
   * The ISO 8601 timestamp when the DNS server was created.
   */
  created_at?: string;

  /**
   * Zones whose queries go to resolvers on the Network. These zones cannot overlap
   * each other, served zones, or `private.telnyxcompute.com`. Zones and forward
   * zones together can contain at most 19 names. Forward-zone resolvers must accept
   * DNS over TCP port 53.
   */
  forward_zones?: Array<DNSForwardZone>;

  /**
   * Up to three IPv4 resolvers reachable through the Network for names outside the
   * served and forwarded zones. An omitted or empty list uses public upstream
   * resolvers instead. Loopback, unspecified, multicast, link-local, and DNS server
   * addresses in `172.27.240.0/21` are not allowed.
   */
  forwarders?: Array<string>;

  /**
   * A name for the DNS server. The name cannot contain only whitespace.
   */
  name?: string;

  /**
   * The ID of the Network that owns the DNS server.
   */
  network_id?: string;

  /**
   * The resource type.
   */
  record_type?: 'dns_server';

  /**
   * The region in which to create the DNS server. The region must support DNS
   * servers and be available to the account.
   */
  region_code?: string;

  /**
   * `provisioning`: deployment is queued or running. `provisioned`: the server
   * serves the current configuration. `failed`: deployment failed. `deleting`:
   * removal is queued or running. If deployment fails, send
   * `PATCH /dns_servers/{id}` with `{}` to retry.
   */
  status?: 'provisioning' | 'provisioned' | 'failed' | 'deleting';

  /**
   * The ISO 8601 timestamp when the DNS server was last updated.
   */
  updated_at?: string;

  /**
   * Additional zones besides `private.telnyxcompute.com`, which every server serves.
   * Names are lowercased without a trailing dot. Zones cannot repeat, nest, or
   * overlap the built-in zone or a forward zone. Zones and forward zones together
   * can contain at most 19 names.
   */
  zones?: Array<string>;
}

export interface DNSServerCreateResponse {
  data?: DNSServer;
}

export interface DNSServerRetrieveResponse {
  data?: DNSServer;
}

export interface DNSServerUpdateResponse {
  data?: DNSServer;
}

export interface DNSServerDeleteResponse {
  data?: DNSServer;
}

export interface DNSServerListParams extends DefaultFlatPaginationParams {
  /**
   * Consolidated filter parameter (deepObject style). Originally: filter[network_id]
   */
  filter?: DNSServerListParams.Filter;
}

export namespace DNSServerListParams {
  /**
   * Consolidated filter parameter (deepObject style). Originally: filter[network_id]
   */
  export interface Filter {
    /**
     * The id of the Network to filter on.
     */
    network_id?: string;
  }
}

export interface DNSServerCreateParams {
  /**
   * A name for the DNS server. The name cannot contain only whitespace.
   */
  name: string;

  /**
   * The ID of the Network that owns the DNS server.
   */
  network_id: string;

  /**
   * The region in which to create the DNS server. The region must support DNS
   * servers and be available to the account.
   */
  region_code: string;

  /**
   * Zones whose queries go to resolvers on the Network. These zones cannot overlap
   * each other, served zones, or `private.telnyxcompute.com`. Zones and forward
   * zones together can contain at most 19 names. Forward-zone resolvers must accept
   * DNS over TCP port 53.
   */
  forward_zones?: Array<DNSForwardZone>;

  /**
   * Up to three IPv4 resolvers reachable through the Network for names outside the
   * served and forwarded zones. An omitted or empty list uses public upstream
   * resolvers instead. Loopback, unspecified, multicast, link-local, and DNS server
   * addresses in `172.27.240.0/21` are not allowed.
   */
  forwarders?: Array<string>;

  /**
   * Additional zones besides `private.telnyxcompute.com`, which every server serves.
   * Names are lowercased without a trailing dot. Zones cannot repeat, nest, or
   * overlap the built-in zone or a forward zone. Zones and forward zones together
   * can contain at most 19 names.
   */
  zones?: Array<string>;
}

export interface DNSServerUpdateParams {
  /**
   * Zones whose queries go to resolvers on the Network. These zones cannot overlap
   * each other, served zones, or `private.telnyxcompute.com`. Zones and forward
   * zones together can contain at most 19 names. Forward-zone resolvers must accept
   * DNS over TCP port 53.
   */
  forward_zones?: Array<DNSForwardZone>;

  /**
   * Up to three IPv4 resolvers reachable through the Network for names outside the
   * served and forwarded zones. An omitted or empty list uses public upstream
   * resolvers instead. Loopback, unspecified, multicast, link-local, and DNS server
   * addresses in `172.27.240.0/21` are not allowed.
   */
  forwarders?: Array<string>;

  /**
   * A name for the DNS server. The name cannot contain only whitespace.
   */
  name?: string;

  /**
   * Additional zones besides `private.telnyxcompute.com`, which every server serves.
   * Names are lowercased without a trailing dot. Zones cannot repeat, nest, or
   * overlap the built-in zone or a forward zone. Zones and forward zones together
   * can contain at most 19 names.
   */
  zones?: Array<string>;
}

export declare namespace DNSServers {
  export {
    type DNSForwardZone as DNSForwardZone,
    type DNSServer as DNSServer,
    type DNSServerCreateResponse as DNSServerCreateResponse,
    type DNSServerRetrieveResponse as DNSServerRetrieveResponse,
    type DNSServerUpdateResponse as DNSServerUpdateResponse,
    type DNSServerDeleteResponse as DNSServerDeleteResponse,
    type DNSServersDefaultFlatPagination as DNSServersDefaultFlatPagination,
    type DNSServerListParams as DNSServerListParams,
    type DNSServerCreateParams as DNSServerCreateParams,
    type DNSServerUpdateParams as DNSServerUpdateParams,
  };
}
