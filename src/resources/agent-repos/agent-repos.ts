// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as MaintenanceAPI from './maintenance';
import { Maintenance, MaintenanceSweepResponse } from './maintenance';
import * as StorageAPI from './storage';
import { Storage, StorageCreateParams, StorageCreateResponse, StorageListResponse } from './storage';
import * as UsageAPI from './usage';
import {
  Usage,
  UsageListResponse,
  UsageRetrieveOperationsParams,
  UsageRetrieveOperationsResponse,
} from './usage';
import * as WebhookAPI from './webhook';
import {
  Webhook,
  WebhookCreateParams,
  WebhookCreateResponse,
  WebhookDeliverResponse,
  WebhookListResponse,
} from './webhook';
import * as NamespacesAPI from './namespaces/namespaces';
import {
  NamespaceCreateParams,
  NamespaceCreateResponse,
  NamespaceListParams,
  NamespaceListResponse,
  NamespaceRetrieveResponse,
  Namespaces,
} from './namespaces/namespaces';
import * as RunsAPI from '../ai/assistants/tests/test-suites/runs';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';

/**
 * Push and import events, and their signed webhook delivery.
 */
export class AgentRepos extends APIResource {
  maintenance: MaintenanceAPI.Maintenance = new MaintenanceAPI.Maintenance(this._client);
  namespaces: NamespacesAPI.Namespaces = new NamespacesAPI.Namespaces(this._client);
  storage: StorageAPI.Storage = new StorageAPI.Storage(this._client);
  usage: UsageAPI.Usage = new UsageAPI.Usage(this._client);
  webhook: WebhookAPI.Webhook = new WebhookAPI.Webhook(this._client);

  /**
   * Returns the organization's events oldest first, paged with a cursor. limit is 1
   * to 200 and defaults to 50.
   *
   * @example
   * ```ts
   * const response = await client.agentRepos.retrieveEvents();
   * ```
   */
  retrieveEvents(
    query: AgentRepoRetrieveEventsParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<AgentRepoRetrieveEventsResponse> {
    return this._client.get('/agent_repos/events', { query, ...options });
  }
}

export interface Envelope {
  data: unknown;

  meta?: RunsAPI.Meta;
}

export interface AgentRepoRetrieveEventsResponse extends Omit<Envelope, 'data'> {
  data?: Array<AgentRepoRetrieveEventsResponse.Data>;

  meta?: RunsAPI.Meta;
}

export namespace AgentRepoRetrieveEventsResponse {
  export interface Data {
    /**
     * The event id, for example evt_test0000000000000000000000.
     */
    id?: string;

    /**
     * The namespace the event is about.
     */
    namespace?: string;

    /**
     * When the event happened.
     */
    occurred_at?: string;

    /**
     * Type-specific details of the event.
     */
    payload?: { [key: string]: unknown };

    /**
     * The repository the event is about.
     */
    repo?: string;

    /**
     * What happened, for example repo.pushed.
     */
    type?: string;
  }
}

export interface AgentRepoRetrieveEventsParams {
  /**
   * The next_cursor of the previous answer, to read the next page.
   */
  cursor?: string;

  /**
   * How many events to return, from 1 to 200. Defaults to 50.
   */
  limit?: number;
}

AgentRepos.Maintenance = Maintenance;
AgentRepos.Namespaces = Namespaces;
AgentRepos.Storage = Storage;
AgentRepos.Usage = Usage;
AgentRepos.Webhook = Webhook;

export declare namespace AgentRepos {
  export {
    type Envelope as Envelope,
    type AgentRepoRetrieveEventsResponse as AgentRepoRetrieveEventsResponse,
    type AgentRepoRetrieveEventsParams as AgentRepoRetrieveEventsParams,
  };

  export { Maintenance as Maintenance, type MaintenanceSweepResponse as MaintenanceSweepResponse };

  export {
    Namespaces as Namespaces,
    type NamespaceCreateResponse as NamespaceCreateResponse,
    type NamespaceRetrieveResponse as NamespaceRetrieveResponse,
    type NamespaceListResponse as NamespaceListResponse,
    type NamespaceListParams as NamespaceListParams,
    type NamespaceCreateParams as NamespaceCreateParams,
  };

  export {
    Storage as Storage,
    type StorageCreateResponse as StorageCreateResponse,
    type StorageListResponse as StorageListResponse,
    type StorageCreateParams as StorageCreateParams,
  };

  export {
    Usage as Usage,
    type UsageListResponse as UsageListResponse,
    type UsageRetrieveOperationsResponse as UsageRetrieveOperationsResponse,
    type UsageRetrieveOperationsParams as UsageRetrieveOperationsParams,
  };

  export {
    Webhook as Webhook,
    type WebhookCreateResponse as WebhookCreateResponse,
    type WebhookListResponse as WebhookListResponse,
    type WebhookDeliverResponse as WebhookDeliverResponse,
    type WebhookCreateParams as WebhookCreateParams,
  };
}
