// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import { APIPromise } from '../../../core/api-promise';
import {
  DefaultFlatPagination,
  type DefaultFlatPaginationParams,
  PagePromise,
} from '../../../core/pagination';
import { buildHeaders } from '../../../internal/headers';
import { RequestOptions } from '../../../internal/request-options';
import { path } from '../../../internal/utils/path';

/**
 * Configure AI assistant specifications
 */
export class ScheduledEvents extends APIResource {
  /**
   * Get scheduled events for an assistant with pagination and filtering
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const scheduledEventListResponse of client.ai.assistants.scheduledEvents.list(
   *   'assistant_id',
   * )) {
   *   // ...
   * }
   * ```
   */
  list(
    assistantID: string,
    query: ScheduledEventListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<ScheduledEventListResponsesDefaultFlatPagination, ScheduledEventListResponse> {
    return this._client.getAPIList(
      path`/ai/assistants/${assistantID}/scheduled_events`,
      DefaultFlatPagination<ScheduledEventListResponse>,
      { query, ...options },
    );
  }

  /**
   * Create a scheduled event for an assistant
   *
   * @example
   * ```ts
   * const scheduledEventResponse =
   *   await client.ai.assistants.scheduledEvents.create(
   *     'assistant_id',
   *     {
   *       scheduled_at_fixed_datetime:
   *         '2025-04-15T13:07:28.764Z',
   *       telnyx_agent_target: 'telnyx_agent_target',
   *       telnyx_conversation_channel: 'phone_call',
   *       telnyx_end_user_target: 'telnyx_end_user_target',
   *     },
   *   );
   * ```
   */
  create(
    assistantID: string,
    params: ScheduledEventCreateParams,
    options?: RequestOptions,
  ): APIPromise<ScheduledEventResponse> {
    const { 'Idempotency-Key': idempotencyKey, ...body } = params;
    return this._client.post(path`/ai/assistants/${assistantID}/scheduled_events`, {
      body,
      ...options,
      headers: buildHeaders([
        { ...(idempotencyKey != null ? { 'Idempotency-Key': idempotencyKey } : undefined) },
        options?.headers,
      ]),
    });
  }

  /**
   * If the event is pending, this will cancel the event. Otherwise, this will simply
   * remove the record of the event.
   *
   * @example
   * ```ts
   * await client.ai.assistants.scheduledEvents.delete(
   *   'event_id',
   *   { assistant_id: 'assistant_id' },
   * );
   * ```
   */
  delete(eventID: string, params: ScheduledEventDeleteParams, options?: RequestOptions): APIPromise<void> {
    const { assistant_id } = params;
    return this._client.delete(path`/ai/assistants/${assistant_id}/scheduled_events/${eventID}`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Returns the details of a single scheduled event configured for the specified
   * assistant.
   *
   * @example
   * ```ts
   * const scheduledEventResponse =
   *   await client.ai.assistants.scheduledEvents.retrieve(
   *     'event_id',
   *     { assistant_id: 'assistant_id' },
   *   );
   * ```
   */
  retrieve(
    eventID: string,
    params: ScheduledEventRetrieveParams,
    options?: RequestOptions,
  ): APIPromise<ScheduledEventResponse> {
    const { assistant_id } = params;
    return this._client.get(path`/ai/assistants/${assistant_id}/scheduled_events/${eventID}`, options);
  }
}

export type ScheduledEventListResponsesDefaultFlatPagination =
  DefaultFlatPagination<ScheduledEventListResponse>;

export type ConversationChannelType = 'phone_call' | 'sms_chat';

export type EventStatus = 'pending' | 'in_progress' | 'completed' | 'failed';

/**
 * Per-call telephony overrides applied when a scheduled phone-call event
 * dispatches. Phone-call events only. New per-call dispatch options should be
 * added here rather than as top-level event fields.
 */
export interface ScheduledCallSettings {
  /**
   * SIP region passed to Telnyx when initiating an outbound call. Values match the
   * Telnyx TeXML `SipRegion` parameter exactly. Telnyx defaults to `US` when
   * omitted.
   */
  sip_region?: SipRegion;
}

/**
 * Union type for different scheduled event response types
 */
export type ScheduledEventResponse = ScheduledPhoneCallEventResponse | ScheduledSMSEventResponse;

export interface ScheduledPhoneCallEventResponse {
  assistant_id: string;

  scheduled_at_fixed_datetime: string;

  telnyx_agent_target: string;

  telnyx_conversation_channel: ConversationChannelType;

  telnyx_end_user_target: string;

  call_attempts?: Array<ScheduledPhoneCallEventResponse.CallAttempt>;

  /**
   * Duration of the call in seconds
   */
  call_duration?: number;

  /**
   * Per-call telephony overrides applied when a scheduled phone-call event
   * dispatches. Phone-call events only. New per-call dispatch options should be
   * added here rather than as top-level event fields.
   */
  call_settings?: ScheduledCallSettings;

  /**
   * Values: busy, canceled, no-answer, ringing, completed, failed, in-progress
   */
  call_status?: string;

  conversation_id?: string;

  conversation_metadata?: { [key: string]: string | number | boolean };

  created_at?: string;

  /**
   * Date time at which call was sent
   */
  dispatched_at?: string;

  /**
   * A map of dynamic variable names to values. These variables can be referenced in
   * the assistant's instructions and messages using {{variable_name}} syntax.
   */
  dynamic_variables?: { [key: string]: string };

  errors?: Array<string>;

  /**
   * Configure number of retries on client errors: busy, no-answer, failed, canceled
   * (caller hung up before the callee answered)
   */
  max_retries_client_errors?: number;

  retry_attempts?: number;

  retry_count?: number;

  retry_interval_secs?: number;

  scheduled_event_id?: string;

  status?: EventStatus;
}

export namespace ScheduledPhoneCallEventResponse {
  /**
   * One row in `call_attempts` — captures the terminal outcome of a single dispatch.
   */
  export interface CallAttempt {
    attempt_number: number;

    attempted_at: string;

    /**
     * Values: busy, canceled, no-answer, ringing, completed, failed, in-progress
     */
    call_status: string;

    /**
     * Duration of the call in seconds
     */
    call_duration?: number;

    telnyx_call_control_id?: string;
  }
}

export interface ScheduledSMSEventResponse {
  assistant_id: string;

  scheduled_at_fixed_datetime: string;

  telnyx_agent_target: string;

  telnyx_conversation_channel: ConversationChannelType;

  telnyx_end_user_target: string;

  text: string;

  conversation_id?: string;

  conversation_metadata?: { [key: string]: string | number | boolean };

  created_at?: string;

  /**
   * A map of dynamic variable names to values. These variables can be referenced in
   * the assistant's instructions and messages using {{variable_name}} syntax.
   */
  dynamic_variables?: { [key: string]: string };

  errors?: Array<string>;

  retry_count?: number;

  scheduled_event_id?: string;

  status?: EventStatus;
}

/**
 * SIP region passed to Telnyx when initiating an outbound call. Values match the
 * Telnyx TeXML `SipRegion` parameter exactly. Telnyx defaults to `US` when
 * omitted.
 */
export type SipRegion = 'US' | 'Europe' | 'Canada' | 'Australia' | 'Middle East';

export type ScheduledEventListResponse = ScheduledPhoneCallEventResponse | ScheduledSMSEventResponse;

export interface ScheduledEventListParams extends DefaultFlatPaginationParams {
  /**
   * Filter results by conversation channel.
   */
  conversation_channel?: ConversationChannelType;

  /**
   * Start of the date range filter (inclusive, ISO 8601).
   */
  from_date?: string;

  /**
   * End of the date range filter (inclusive, ISO 8601).
   */
  to_date?: string;
}

export interface ScheduledEventCreateParams {
  /**
   * Body param: The datetime at which the event should be scheduled. Formatted as
   * ISO 8601.
   */
  scheduled_at_fixed_datetime: string;

  /**
   * Body param: The phone number, SIP URI, to schedule the call or text from.
   */
  telnyx_agent_target: string;

  /**
   * Body param
   */
  telnyx_conversation_channel: ConversationChannelType;

  /**
   * Body param: The phone number, SIP URI, to schedule the call or text to.
   */
  telnyx_end_user_target: string;

  /**
   * Body param: Per-call telephony overrides applied when a scheduled phone-call
   * event dispatches. Phone-call events only. New per-call dispatch options should
   * be added here rather than as top-level event fields.
   */
  call_settings?: ScheduledCallSettings;

  /**
   * Body param: Metadata associated with the conversation. Telnyx provides several
   * pieces of metadata, but customers can also add their own.
   */
  conversation_metadata?: { [key: string]: string | number | boolean };

  /**
   * Body param: A map of dynamic variable names to values. These variables can be
   * referenced in the assistant's instructions and messages using {{variable_name}}
   * syntax.
   */
  dynamic_variables?: { [key: string]: string };

  /**
   * Body param: Configure number of retries on client errors: busy, no-answer,
   * failed, canceled (caller hung up before the callee answered)
   */
  max_retries_client_errors?: number;

  /**
   * Body param
   */
  retry_interval_secs?: number;

  /**
   * Body param: Required for sms scheduled events. The text to be sent to the end
   * user.
   */
  text?: string;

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

export interface ScheduledEventDeleteParams {
  /**
   * Unique identifier of the assistant.
   */
  assistant_id: string;
}

export interface ScheduledEventRetrieveParams {
  /**
   * Unique identifier of the assistant.
   */
  assistant_id: string;
}

export declare namespace ScheduledEvents {
  export {
    type ConversationChannelType as ConversationChannelType,
    type EventStatus as EventStatus,
    type ScheduledCallSettings as ScheduledCallSettings,
    type ScheduledEventResponse as ScheduledEventResponse,
    type ScheduledPhoneCallEventResponse as ScheduledPhoneCallEventResponse,
    type ScheduledSMSEventResponse as ScheduledSMSEventResponse,
    type SipRegion as SipRegion,
    type ScheduledEventListResponse as ScheduledEventListResponse,
    type ScheduledEventListResponsesDefaultFlatPagination as ScheduledEventListResponsesDefaultFlatPagination,
    type ScheduledEventListParams as ScheduledEventListParams,
    type ScheduledEventCreateParams as ScheduledEventCreateParams,
    type ScheduledEventDeleteParams as ScheduledEventDeleteParams,
    type ScheduledEventRetrieveParams as ScheduledEventRetrieveParams,
  };
}
