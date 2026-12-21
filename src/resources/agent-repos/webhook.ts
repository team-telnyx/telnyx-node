// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as AgentReposAPI from './agent-repos';
import { APIPromise } from '../../core/api-promise';
import { buildHeaders } from '../../internal/headers';
import { RequestOptions } from '../../internal/request-options';

/**
 * Push and import events, and their signed webhook delivery.
 */
export class Webhook extends APIResource {
  /**
   * Removes the organization's webhook record. Succeeds also when there is none.
   * Reads no request body.
   *
   * @example
   * ```ts
   * await client.agentRepos.webhook.deleteAll();
   * ```
   */
  deleteAll(options?: RequestOptions): APIPromise<void> {
    return this._client.delete('/agent_repos/webhook', {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Returns where the organization wants its events sent. The signing secret itself
   * is never in an answer; secret_set says that one is stored.
   *
   * @example
   * ```ts
   * const webhooks = await client.agentRepos.webhook.list();
   * ```
   */
  list(options?: RequestOptions): APIPromise<WebhookListResponse> {
    return this._client.get('/agent_repos/webhook', options);
  }

  /**
   * Stores where the organization wants its events sent. The url must be an absolute
   * https URL and the secret 16 to 256 characters. The secret is required on every
   * put.
   *
   * @example
   * ```ts
   * const webhook = await client.agentRepos.webhook.create({
   *   secret: 'a-random-secret-of-16-or-more-chars',
   *   url: 'https://hooks.example.com/agent-repos',
   *   enabled: true,
   * });
   * ```
   */
  create(body: WebhookCreateParams, options?: RequestOptions): APIPromise<WebhookCreateResponse> {
    return this._client.put('/agent_repos/webhook', { body, ...options });
  }

  /**
   * Runs one delivery pass of the organization's recorded events to its webhook, at
   * most 100 events. Reads no request body.
   *
   * @example
   * ```ts
   * const response = await client.agentRepos.webhook.deliver();
   * ```
   */
  deliver(options?: RequestOptions): APIPromise<WebhookDeliverResponse> {
    return this._client.post('/agent_repos/webhook/deliver', options);
  }
}

export interface WebhookCreateResponse extends Omit<AgentReposAPI.Envelope, 'data'> {
  data?: WebhookCreateResponse.Data;
}

export namespace WebhookCreateResponse {
  export interface Data {
    /**
     * Whether delivery is enabled.
     */
    enabled?: boolean;

    /**
     * Whether a signing secret is stored; always true in this answer.
     */
    secret_set?: boolean;

    /**
     * When the record was written, as the request was handled.
     */
    updated_at?: string;

    /**
     * Where events are delivered.
     */
    url?: string;
  }
}

export interface WebhookListResponse extends Omit<AgentReposAPI.Envelope, 'data'> {
  data?: WebhookListResponse.Data;
}

export namespace WebhookListResponse {
  export interface Data {
    /**
     * Whether delivery is enabled.
     */
    enabled?: boolean;

    /**
     * Whether a signing secret is stored; always true in this answer.
     */
    secret_set?: boolean;

    /**
     * When the record was last written.
     */
    updated_at?: string;

    /**
     * Where events are delivered.
     */
    url?: string;
  }
}

export interface WebhookDeliverResponse extends Omit<AgentReposAPI.Envelope, 'data'> {
  data?: WebhookDeliverResponse.Data;
}

export namespace WebhookDeliverResponse {
  export interface Data {
    /**
     * Where the run stopped; empty when there were no events.
     */
    cursor?: string;

    /**
     * How many events were delivered.
     */
    delivered?: number;

    /**
     * How many events failed to be delivered.
     */
    failed?: number;
  }
}

export interface WebhookCreateParams {
  /**
   * The signing secret, 16 to 256 characters.
   */
  secret: string;

  /**
   * Where events are delivered; an absolute https URL.
   */
  url: string;

  /**
   * Whether delivery is enabled. Defaults to false.
   */
  enabled?: boolean;
}

export declare namespace Webhook {
  export {
    type WebhookCreateResponse as WebhookCreateResponse,
    type WebhookListResponse as WebhookListResponse,
    type WebhookDeliverResponse as WebhookDeliverResponse,
    type WebhookCreateParams as WebhookCreateParams,
  };
}
