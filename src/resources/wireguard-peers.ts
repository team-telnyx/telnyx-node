// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import * as WireguardPeersAPI from './wireguard-peers';
import * as GlobalIPAssignmentsAPI from './global-ip-assignments';
import { APIPromise } from '../core/api-promise';
import { DefaultFlatPagination, type DefaultFlatPaginationParams, PagePromise } from '../core/pagination';
import { buildHeaders } from '../internal/headers';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

/**
 * WireGuard Interface operations
 */
export class WireguardPeers extends APIResource {
  /**
   * Returns a paginated list of your WireGuard peers, with support for filtering.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const netappsWireguardPeer of client.wireguardPeers.list()) {
   *   // ...
   * }
   * ```
   */
  list(
    query: WireguardPeerListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<NetappsWireguardPeersDefaultFlatPagination, NetappsWireguardPeer> {
    return this._client.getAPIList('/wireguard_peers', DefaultFlatPagination<NetappsWireguardPeer>, {
      query,
      ...options,
    });
  }

  /**
   * Create a new WireGuard Peer. Current limitation of 5 peers per interface can be
   * created.
   *
   * @example
   * ```ts
   * const wireguardPeer = await client.wireguardPeers.create({
   *   body: {},
   * });
   * ```
   */
  create(
    params: WireguardPeerCreateParams,
    options?: RequestOptions,
  ): APIPromise<WireguardPeerCreateResponse> {
    const { body } = params;
    return this._client.post('/wireguard_peers', { body: body, ...options });
  }

  /**
   * Deletes the specified WireGuard peer from its interface.
   *
   * @example
   * ```ts
   * const wireguardPeer = await client.wireguardPeers.delete(
   *   '6a09cdc3-8948-47f0-aa62-74ac943d6c58',
   * );
   * ```
   */
  delete(id: string, options?: RequestOptions): APIPromise<WireguardPeerDeleteResponse> {
    return this._client.delete(path`/wireguard_peers/${id}`, options);
  }

  /**
   * Returns the details of a single WireGuard peer by its identifier.
   *
   * @example
   * ```ts
   * const wireguardPeer = await client.wireguardPeers.retrieve(
   *   '6a09cdc3-8948-47f0-aa62-74ac943d6c58',
   * );
   * ```
   */
  retrieve(id: string, options?: RequestOptions): APIPromise<WireguardPeerRetrieveResponse> {
    return this._client.get(path`/wireguard_peers/${id}`, options);
  }

  /**
   * Updates the specified WireGuard peer and returns the updated peer.
   *
   * @example
   * ```ts
   * const wireguardPeer = await client.wireguardPeers.update(
   *   '6a09cdc3-8948-47f0-aa62-74ac943d6c58',
   * );
   * ```
   */
  update(
    id: string,
    body: WireguardPeerUpdateParams,
    options?: RequestOptions,
  ): APIPromise<WireguardPeerUpdateResponse> {
    return this._client.patch(path`/wireguard_peers/${id}`, { body, ...options });
  }

  /**
   * Retrieve Wireguard config template for Peer
   *
   * @example
   * ```ts
   * const response = await client.wireguardPeers.retrieveConfig(
   *   '6a09cdc3-8948-47f0-aa62-74ac943d6c58',
   * );
   * ```
   */
  retrieveConfig(id: string, options?: RequestOptions): APIPromise<string> {
    return this._client.get(path`/wireguard_peers/${id}/config`, {
      ...options,
      headers: buildHeaders([{ Accept: 'text/plain' }, options?.headers]),
    });
  }
}

export type NetappsWireguardPeersDefaultFlatPagination = DefaultFlatPagination<NetappsWireguardPeer>;

export interface NetappsWireguardPeer extends GlobalIPAssignmentsAPI.Record, WireguardPeerPatch {
  /**
   * ISO 8601 formatted date-time indicating when peer sent traffic last time, or
   * null if the peer has not connected yet.
   */
  last_seen?: string | null;

  /**
   * Your WireGuard `Interface.PrivateKey`.<br /><br />This attribute is only ever
   * utlised if, on POST, you do NOT provide your own `public_key`. In which case, a
   * new Public and Private key pair will be generated for you. When your
   * `private_key` is returned, you must save this immediately as we do not save it
   * within Telnyx. If you lose your Private Key, it can not be recovered.
   */
  private_key?: string;

  /**
   * Identifies the type of the resource.
   */
  record_type?: string;

  /**
   * The id of the wireguard interface associated with the peer.
   */
  wireguard_interface_id?: string;
}

export interface WireguardPeer extends GlobalIPAssignmentsAPI.Record {
  /**
   * The id of the wireguard interface associated with the peer.
   */
  wireguard_interface_id?: string;
}

export interface WireguardPeerPatch {
  /**
   * The WireGuard `PublicKey`.<br /><br />If you do not provide a Public Key, a new
   * Public and Private key pair will be generated for you.
   */
  public_key?: string;
}

export interface WireguardPeerCreateResponse {
  data?: NetappsWireguardPeer;
}

export interface WireguardPeerRetrieveResponse {
  data?: NetappsWireguardPeer;
}

export interface WireguardPeerUpdateResponse {
  data?: NetappsWireguardPeer;
}

export interface WireguardPeerDeleteResponse {
  data?: NetappsWireguardPeer;
}

export type WireguardPeerRetrieveConfigResponse = string;

export interface WireguardPeerListParams extends DefaultFlatPaginationParams {
  /**
   * Consolidated filter parameter (deepObject style). Originally:
   * filter[wireguard_interface_id]
   */
  filter?: WireguardPeerListParams.Filter;
}

export namespace WireguardPeerListParams {
  /**
   * Consolidated filter parameter (deepObject style). Originally:
   * filter[wireguard_interface_id]
   */
  export interface Filter {
    /**
     * The id of the associated WireGuard interface to filter on.
     */
    wireguard_interface_id?: string;
  }
}

export interface WireguardPeerCreateParams {
  body: WireguardPeerCreateParams.Body;
}

export namespace WireguardPeerCreateParams {
  export interface Body extends WireguardPeersAPI.WireguardPeer {}
}

export interface WireguardPeerUpdateParams {
  /**
   * The WireGuard `PublicKey`.<br /><br />If you do not provide a Public Key, a new
   * Public and Private key pair will be generated for you.
   */
  public_key?: string;
}

export declare namespace WireguardPeers {
  export {
    type NetappsWireguardPeer as NetappsWireguardPeer,
    type WireguardPeer as WireguardPeer,
    type WireguardPeerPatch as WireguardPeerPatch,
    type WireguardPeerCreateResponse as WireguardPeerCreateResponse,
    type WireguardPeerRetrieveResponse as WireguardPeerRetrieveResponse,
    type WireguardPeerUpdateResponse as WireguardPeerUpdateResponse,
    type WireguardPeerDeleteResponse as WireguardPeerDeleteResponse,
    type WireguardPeerRetrieveConfigResponse as WireguardPeerRetrieveConfigResponse,
    type NetappsWireguardPeersDefaultFlatPagination as NetappsWireguardPeersDefaultFlatPagination,
    type WireguardPeerListParams as WireguardPeerListParams,
    type WireguardPeerCreateParams as WireguardPeerCreateParams,
    type WireguardPeerUpdateParams as WireguardPeerUpdateParams,
  };
}
