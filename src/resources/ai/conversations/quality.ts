// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import { APIPromise } from '../../../core/api-promise';
import {
  DefaultFlatPagination,
  type DefaultFlatPaginationParams,
  PagePromise,
} from '../../../core/pagination';
import { RequestOptions } from '../../../internal/request-options';
import { path } from '../../../internal/utils/path';

/**
 * Manage historical AI assistant conversations
 */
export class Quality extends APIResource {
  /**
   * List per-call quality records of AI Assistant voice calls, newest call first,
   * filtered by assistant, assistant version and the time the call ended. See
   * [Call quality signals](https://developers.telnyx.com/docs/inference/ai-insights/call-quality)
   * for definitions.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const conversationQuality of client.ai.conversations.quality.list()) {
   *   // ...
   * }
   * ```
   */
  list(
    query: QualityListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<ConversationQualitiesDefaultFlatPagination, ConversationQuality> {
    return this._client.getAPIList('/ai/conversations/quality', DefaultFlatPagination<ConversationQuality>, {
      query,
      ...options,
    });
  }

  /**
   * Retrieve the per-call quality record of an AI Assistant voice call. See
   * [Call quality signals](https://developers.telnyx.com/docs/inference/ai-insights/call-quality)
   * for definitions.
   *
   * @example
   * ```ts
   * const quality = await client.ai.conversations.quality.get(
   *   '1d3c7b9a-5e2f-4a61-8b0d-7c9e2f4a6b13',
   * );
   * ```
   */
  get(conversationID: string, options?: RequestOptions): APIPromise<QualityGetResponse> {
    return this._client.get(path`/ai/conversations/${conversationID}/quality`, options);
  }
}

export type ConversationQualitiesDefaultFlatPagination = DefaultFlatPagination<ConversationQuality>;

/**
 * Per-call quality record of an AI Assistant voice call. See
 * [Call quality signals](https://developers.telnyx.com/docs/inference/ai-insights/call-quality)
 * for definitions.
 */
export interface ConversationQuality {
  /**
   * ID of the assistant that handled the call.
   */
  assistant_id: string;

  /**
   * Spoken assistant replies.
   */
  assistant_turn_count: number;

  /**
   * Assistant version the call ran, when known.
   */
  assistant_version_id: string | null;

  /**
   * ID of the conversation.
   */
  conversation_id: string;

  /**
   * Call duration in milliseconds.
   */
  duration_ms: number;

  /**
   * Why the call ended. `timeout` covers both the user idle timeout and the maximum
   * call duration.
   */
  end_reason: 'user_hangup' | 'assistant_hangup' | 'transfer' | 'error' | 'timeout' | 'other';

  /**
   * When the call ended.
   */
  ended_at: string;

  /**
   * Errors reported during the call, including the one that ended it.
   */
  error_count: number;

  /**
   * The language model failed at least once.
   */
  llm_failure: boolean;

  /**
   * The assistant gave 3 or more near-identical replies in a row.
   */
  loop_detected: boolean;

  /**
   * Longest run of consecutive near-identical assistant replies.
   */
  max_repeated_replies: number;

  /**
   * Median time from the end of the caller's speech to the start of the assistant's
   * reply; null without such a reply.
   */
  response_latency_p50_ms: number | null;

  /**
   * 95th percentile (nearest rank) of the same response latency; null without such a
   * reply.
   */
  response_latency_p95_ms: number | null;

  /**
   * User-silence timeouts hit: idle re-prompts plus the idle hangup.
   */
  silence_timeout_count: number;

  /**
   * When the assistant started.
   */
  started_at: string;

  /**
   * Speech-to-text failed at least once.
   */
  stt_failure: boolean;

  /**
   * From the conversation's latest completed insight whose result has a boolean
   * `task_success` field; null until such an insight exists.
   */
  task_success: boolean | null;

  /**
   * Time from the start request to the first assistant audio sent to the call; null
   * when not measured (the assistant never spoke, or a Realtime WebSocket session).
   */
  time_to_first_speech_ms: number | null;

  /**
   * Text-to-speech failed at least once.
   */
  tts_failure: boolean;

  /**
   * Caller utterances transcribed to non-empty text.
   */
  user_turn_count: number;
}

export interface QualityGetResponse {
  /**
   * Per-call quality record of an AI Assistant voice call. See
   * [Call quality signals](https://developers.telnyx.com/docs/inference/ai-insights/call-quality)
   * for definitions.
   */
  data: ConversationQuality;
}

export interface QualityListParams extends DefaultFlatPaginationParams {
  /**
   * Only calls handled by this assistant.
   */
  assistant_id?: string;

  /**
   * Only calls that ran this assistant version.
   */
  assistant_version_id?: string;

  /**
   * Only calls that ended at or after this time (ISO 8601).
   */
  'ended_at[gte]'?: string;

  /**
   * Only calls that ended at or before this time (ISO 8601).
   */
  'ended_at[lte]'?: string;
}

export declare namespace Quality {
  export {
    type ConversationQuality as ConversationQuality,
    type QualityGetResponse as QualityGetResponse,
    type ConversationQualitiesDefaultFlatPagination as ConversationQualitiesDefaultFlatPagination,
    type QualityListParams as QualityListParams,
  };
}
