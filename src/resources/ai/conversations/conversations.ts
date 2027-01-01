// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import * as DeletedAPI from '../assistants/deleted';
import * as ConversationInsightsAPI from './conversation-insights';
import {
  ConversationInsightRetrieveAggregatesParams,
  ConversationInsightRetrieveAggregatesResponse,
  ConversationInsights,
} from './conversation-insights';
import * as InsightsAPI from './insights';
import {
  InsightCreateParams,
  InsightListParams,
  InsightTemplate,
  InsightTemplateDetail,
  InsightTemplatesDefaultFlatPagination,
  InsightUpdateParams,
  Insights,
} from './insights';
import * as MessagesAPI from './messages';
import {
  MessageListParams,
  MessageListResponse,
  MessageListResponsesDefaultFlatPagination,
  Messages,
} from './messages';
import * as QualityAPI from './quality';
import {
  ConversationQualitiesDefaultFlatPagination,
  ConversationQuality,
  Quality,
  QualityGetResponse,
  QualityListParams,
} from './quality';
import * as InsightGroupsAPI from './insight-groups/insight-groups';
import {
  InsightGroupInsightGroupsParams,
  InsightGroupRetrieveInsightGroupsParams,
  InsightGroupUpdateParams,
  InsightGroups,
  InsightTemplateGroup,
  InsightTemplateGroupDetail,
  InsightTemplateGroupsDefaultFlatPagination,
} from './insight-groups/insight-groups';
import { APIPromise } from '../../../core/api-promise';
import { buildHeaders } from '../../../internal/headers';
import { RequestOptions } from '../../../internal/request-options';
import { path } from '../../../internal/utils/path';

/**
 * Manage historical AI assistant conversations
 */
export class Conversations extends APIResource {
  insightGroups: InsightGroupsAPI.InsightGroups = new InsightGroupsAPI.InsightGroups(this._client);
  insights: InsightsAPI.Insights = new InsightsAPI.Insights(this._client);
  messages: MessagesAPI.Messages = new MessagesAPI.Messages(this._client);
  conversationInsights: ConversationInsightsAPI.ConversationInsights =
    new ConversationInsightsAPI.ConversationInsights(this._client);
  quality: QualityAPI.Quality = new QualityAPI.Quality(this._client);

  /**
   * Retrieve a list of all AI conversations configured by the user. Supports
   * [PostgREST-style query parameters](https://postgrest.org/en/stable/api.html#horizontal-filtering-rows)
   * for filtering. Examples are included for the standard metadata fields, but you
   * can filter on any field in the metadata JSON object. For example, to filter by a
   * custom field `metadata->custom_field`, use `metadata->custom_field=eq.value`.
   *
   * @example
   * ```ts
   * const conversations = await client.ai.conversations.list();
   * ```
   */
  list(
    query: ConversationListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<ConversationListResponse> {
    return this._client.get('/ai/conversations', { query, ...options });
  }

  /**
   * Creates a new AI conversation, the container for messages exchanged with an
   * assistant, and returns the created conversation.
   *
   * @example
   * ```ts
   * const conversation = await client.ai.conversations.create({
   *   name: 'string',
   * });
   * ```
   */
  create(params: ConversationCreateParams, options?: RequestOptions): APIPromise<Conversation> {
    const { 'Idempotency-Key': idempotencyKey, ...body } = params;
    return this._client.post('/ai/conversations', {
      body,
      ...options,
      headers: buildHeaders([
        { ...(idempotencyKey != null ? { 'Idempotency-Key': idempotencyKey } : undefined) },
        options?.headers,
      ]),
    });
  }

  /**
   * Delete a specific conversation by its ID. Permanently deletes the conversation
   * and its associated data: the conversation's messages, its insight generation
   * results, any conversation memories, and its webhook request logs. Recordings are
   * not deleted — recordings are managed separately through the /v2/recordings
   * endpoints. This action cannot be undone.
   *
   * @example
   * ```ts
   * await client.ai.conversations.delete('conversation_id');
   * ```
   */
  delete(conversationID: string, options?: RequestOptions): APIPromise<void> {
    return this._client.delete(path`/ai/conversations/${conversationID}`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Retrieve a specific AI conversation by its ID.
   *
   * @example
   * ```ts
   * const conversation = await client.ai.conversations.retrieve(
   *   'conversation_id',
   * );
   * ```
   */
  retrieve(conversationID: string, options?: RequestOptions): APIPromise<ConversationRetrieveResponse> {
    return this._client.get(path`/ai/conversations/${conversationID}`, options);
  }

  /**
   * Update metadata for a specific conversation.
   *
   * @example
   * ```ts
   * const conversation = await client.ai.conversations.update(
   *   'conversation_id',
   *   { metadata: { ai_disabled: 'true' } },
   * );
   * ```
   */
  update(
    conversationID: string,
    body: ConversationUpdateParams,
    options?: RequestOptions,
  ): APIPromise<ConversationUpdateResponse> {
    return this._client.put(path`/ai/conversations/${conversationID}`, { body, ...options });
  }

  /**
   * Retrieve insights for a specific conversation
   *
   * @example
   * ```ts
   * const response =
   *   await client.ai.conversations.retrieveConversationsInsights(
   *     'conversation_id',
   *   );
   * ```
   */
  retrieveConversationsInsights(
    conversationID: string,
    options?: RequestOptions,
  ): APIPromise<ConversationRetrieveConversationsInsightsResponse> {
    return this._client.get(path`/ai/conversations/${conversationID}/conversations-insights`, options);
  }

  /**
   * Add a new message to the conversation. Used to insert a new messages to a
   * conversation manually ( without using chat endpoint )
   *
   * @example
   * ```ts
   * await client.ai.conversations.addMessage(
   *   '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *   {
   *     role: 'Role',
   *     name: 'Name',
   *     sent_at: '2024-01-23T18:10:02.574Z',
   *     tool_call_id: 'Tool Call Id',
   *     tool_calls: [],
   *     tool_choice: 'string',
   *   },
   * );
   * ```
   */
  addMessage(
    conversationID: string,
    params: ConversationAddMessageParams,
    options?: RequestOptions,
  ): APIPromise<void> {
    const { 'Idempotency-Key': idempotencyKey, ...body } = params;
    return this._client.post(path`/ai/conversations/${conversationID}/message`, {
      body,
      ...options,
      headers: buildHeaders([
        { Accept: '*/*', ...(idempotencyKey != null ? { 'Idempotency-Key': idempotencyKey } : undefined) },
        options?.headers,
      ]),
    });
  }

  /**
   * Delete one insight generation request for a conversation. Generation results are
   * stored per conversation and per insight template; deleting a request permanently
   * removes the stored result but does not stop insight generation from running
   * again. To remove every insight result for the conversation, delete the
   * conversation itself. A successful delete returns an empty response.
   *
   * @example
   * ```ts
   * await client.ai.conversations.deleteDelete('insight_id', {
   *   conversation_id: 'conversation_id',
   * });
   * ```
   */
  deleteDelete(
    insightID: string,
    params: ConversationDeleteDeleteParams,
    options?: RequestOptions,
  ): APIPromise<void> {
    const { conversation_id } = params;
    return this._client.delete(
      path`/ai/conversations/${conversation_id}/conversations-insights/${insightID}`,
      { ...options, headers: buildHeaders([{ Accept: '*/*' }, options?.headers]) },
    );
  }
}

export interface Conversation {
  id: string;

  /**
   * The datetime the conversation was created.
   */
  created_at: string;

  /**
   * The datetime of the latest message in the conversation.
   */
  last_message_at: string;

  /**
   * Metadata associated with the conversation. Telnyx provides several pieces of
   * metadata, but customers can also add their own. The reserved field `ai_disabled`
   * (boolean) can be set to `true` to prevent AI-generated responses on this
   * conversation. When `ai_disabled` is `true`, calls to the chat endpoint will
   * return a 400 error. Set to `false` or remove the field to re-enable AI
   * responses. This is useful when a human agent needs to take over the conversation
   * mid-stream (e.g., a technician stepping in while AI was messaging a resident).
   */
  metadata: { [key: string]: string };

  name?: string;
}

export interface ConversationRetrieveResponse {
  data?: Conversation;
}

export interface ConversationUpdateResponse {
  data?: Conversation;
}

export interface ConversationListResponse {
  data: Array<Conversation>;
}

export interface ConversationRetrieveConversationsInsightsResponse {
  data: Array<ConversationRetrieveConversationsInsightsResponse.Data>;

  meta: DeletedAPI.InferenceEmbeddingMeta;
}

export namespace ConversationRetrieveConversationsInsightsResponse {
  export interface Data {
    /**
     * Unique identifier for the conversation insight.
     */
    id: string;

    /**
     * List of insights extracted from the conversation.
     */
    conversation_insights: Array<Data.ConversationInsight>;

    /**
     * Timestamp of when the object was created.
     */
    created_at: string;

    /**
     * Current status of the insight generation for the conversation.
     */
    status: 'pending' | 'in_progress' | 'completed' | 'failed';
  }

  export namespace Data {
    export interface ConversationInsight {
      /**
       * Unique identifier for the insight configuration.
       */
      insight_id: string;

      /**
       * Insight result from the conversation. If the insight has a JSON schema, this
       * will be stringified JSON object.
       */
      result: string;
    }
  }
}

export interface ConversationListParams {
  /**
   * Filter by conversation ID (e.g. id=eq.123)
   */
  id?: string;

  /**
   * Filter by creation datetime (e.g., `created_at=gte.2025-01-01`)
   */
  created_at?: string;

  /**
   * Filter by last message datetime (e.g., `last_message_at=lte.2025-06-01`)
   */
  last_message_at?: string;

  /**
   * Limit the number of returned conversations (e.g., `limit=10`)
   */
  limit?: number;

  /**
   * Filter by assistant ID (e.g., `metadata->assistant_id=eq.assistant-123`)
   */
  'metadata->assistant_id'?: string;

  /**
   * Filter by assistant version ID (e.g.,
   * `metadata->assistant_version_id=eq.20250812T114318034399`). The version that
   * handled the conversation is stored in metadata when the conversation starts;
   * conversations created before this field was tracked, or that never resolved a
   * version, have no `assistant_version_id` and do not match this filter.
   */
  'metadata->assistant_version_id'?: string;

  /**
   * Filter by call control ID (e.g., `metadata->call_control_id=eq.v3:123`)
   */
  'metadata->call_control_id'?: string;

  /**
   * Filter by the phone number, SIP URI, or other identifier for the agent (e.g.,
   * `metadata->telnyx_agent_target=eq.+13128675309`)
   */
  'metadata->telnyx_agent_target'?: string;

  /**
   * Filter by conversation channel (e.g.,
   * `metadata->telnyx_conversation_channel=eq.phone_call`)
   */
  'metadata->telnyx_conversation_channel'?: string;

  /**
   * Filter by the phone number, SIP URI, or other identifier for the end user (e.g.,
   * `metadata->telnyx_end_user_target=eq.+13128675309`)
   */
  'metadata->telnyx_end_user_target'?: string;

  /**
   * Filter by conversation Name (e.g. `name=like.Voice%`)
   */
  name?: string;

  /**
   * Apply OR conditions using PostgREST syntax (e.g.,
   * `or=(created_at.gte.2025-04-01,last_message_at.gte.2025-04-01)`)
   */
  or?: string;

  /**
   * Order the results by specific fields (e.g., `order=created_at.desc` or
   * `order=last_message_at.asc`)
   */
  order?: string;
}

export interface ConversationCreateParams {
  /**
   * Body param: Metadata associated with the conversation. Set `ai_disabled` to
   * `true` to create the conversation with AI message responses disabled.
   */
  metadata?: { [key: string]: string };

  /**
   * Body param
   */
  name?: string;

  /**
   * Header param: Optional opaque, unquoted key for safely retrying the same logical
   * request. Keys must contain 1 to 255 letters, numbers, hyphens, or underscores.
   * Generate a unique UUID v4 for each operation and reuse it only when retrying
   * that operation with the same request. Invalid headers—including duplicate,
   * empty, malformed, or overlong values—return 400 with error code 10015. A request
   * already in progress with the same key returns 409; reusing the key with a
   * different request returns 422. Only successful responses are replayed, for up to
   * 24 hours. Do not include sensitive data in the key.
   */
  'Idempotency-Key'?: string;
}

export interface ConversationUpdateParams {
  /**
   * Metadata associated with the conversation. Set `ai_disabled` to `true` to stop
   * AI from responding to messages (e.g., when a human agent takes over). Set to
   * `false` to re-enable AI responses.
   */
  metadata?: { [key: string]: string };
}

export interface ConversationAddMessageParams {
  /**
   * Body param
   */
  role: string;

  /**
   * Body param
   */
  content?: string;

  /**
   * Body param: When the message turn ended. On user messages, the time
   * end-of-speech was detected; on assistant messages, the time the response
   * finished. Optional on message create; null while the message has not ended.
   */
  ended_at?: string | null;

  /**
   * Body param
   */
  metadata?: { [key: string]: string | number | boolean | Array<string | number | boolean> };

  /**
   * Body param
   */
  name?: string;

  /**
   * Body param
   */
  sent_at?: string;

  /**
   * Body param
   */
  tool_call_id?: string;

  /**
   * Body param
   */
  tool_calls?: Array<{ [key: string]: unknown }>;

  /**
   * Body param
   */
  tool_choice?: string | { [key: string]: unknown };

  /**
   * Header param: Optional opaque, unquoted key for safely retrying the same logical
   * request. Keys must contain 1 to 255 letters, numbers, hyphens, or underscores.
   * Generate a unique UUID v4 for each operation and reuse it only when retrying
   * that operation with the same request. Invalid headers—including duplicate,
   * empty, malformed, or overlong values—return 400 with error code 10015. A request
   * already in progress with the same key returns 409; reusing the key with a
   * different request returns 422. Only successful responses are replayed, for up to
   * 24 hours. Do not include sensitive data in the key.
   */
  'Idempotency-Key'?: string;
}

export interface ConversationDeleteDeleteParams {
  /**
   * Unique identifier of the conversation.
   */
  conversation_id: string;
}

Conversations.InsightGroups = InsightGroups;
Conversations.Insights = Insights;
Conversations.Messages = Messages;
Conversations.ConversationInsights = ConversationInsights;
Conversations.Quality = Quality;

export declare namespace Conversations {
  export {
    type Conversation as Conversation,
    type ConversationRetrieveResponse as ConversationRetrieveResponse,
    type ConversationUpdateResponse as ConversationUpdateResponse,
    type ConversationListResponse as ConversationListResponse,
    type ConversationRetrieveConversationsInsightsResponse as ConversationRetrieveConversationsInsightsResponse,
    type ConversationListParams as ConversationListParams,
    type ConversationCreateParams as ConversationCreateParams,
    type ConversationUpdateParams as ConversationUpdateParams,
    type ConversationAddMessageParams as ConversationAddMessageParams,
    type ConversationDeleteDeleteParams as ConversationDeleteDeleteParams,
  };

  export {
    InsightGroups as InsightGroups,
    type InsightTemplateGroup as InsightTemplateGroup,
    type InsightTemplateGroupDetail as InsightTemplateGroupDetail,
    type InsightTemplateGroupsDefaultFlatPagination as InsightTemplateGroupsDefaultFlatPagination,
    type InsightGroupRetrieveInsightGroupsParams as InsightGroupRetrieveInsightGroupsParams,
    type InsightGroupInsightGroupsParams as InsightGroupInsightGroupsParams,
    type InsightGroupUpdateParams as InsightGroupUpdateParams,
  };

  export {
    Insights as Insights,
    type InsightTemplate as InsightTemplate,
    type InsightTemplateDetail as InsightTemplateDetail,
    type InsightTemplatesDefaultFlatPagination as InsightTemplatesDefaultFlatPagination,
    type InsightListParams as InsightListParams,
    type InsightCreateParams as InsightCreateParams,
    type InsightUpdateParams as InsightUpdateParams,
  };

  export {
    Messages as Messages,
    type MessageListResponse as MessageListResponse,
    type MessageListResponsesDefaultFlatPagination as MessageListResponsesDefaultFlatPagination,
    type MessageListParams as MessageListParams,
  };

  export {
    ConversationInsights as ConversationInsights,
    type ConversationInsightRetrieveAggregatesResponse as ConversationInsightRetrieveAggregatesResponse,
    type ConversationInsightRetrieveAggregatesParams as ConversationInsightRetrieveAggregatesParams,
  };

  export {
    Quality as Quality,
    type ConversationQuality as ConversationQuality,
    type QualityGetResponse as QualityGetResponse,
    type ConversationQualitiesDefaultFlatPagination as ConversationQualitiesDefaultFlatPagination,
    type QualityListParams as QualityListParams,
  };
}
