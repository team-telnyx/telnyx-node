// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import * as WebhooksAPI from './webhooks';
import * as CallsAPI from './calls/calls';
import * as MessagesAPI from './messages/messages';
import * as ThreadsAPI from './email-inboxes/threads/threads';
import * as NumbersAPI from './enterprises/reputation/numbers';
import { EmailBracketCursorPagination } from '../core/pagination';
import { unsafeUnwrapWebhook, unwrapWebhook } from '../lib/webhooks';

export class Webhooks extends APIResource {
  async unwrap(
    body: string,
    { headers, key }: { headers: Record<string, string>; key?: string },
  ): Promise<UnwrapWebhookEvent> {
    return unwrapWebhook<UnwrapWebhookEvent>(body, { headers, key }, this._client.publicKey);
  }

  unsafeUnwrap(body: string): UnsafeUnwrapWebhookEvent {
    return unsafeUnwrapWebhook<UnsafeUnwrapWebhookEvent>(body);
  }
}

export type InboundMessagesEmailBracketCursorPagination = EmailBracketCursorPagination<InboundMessage>;

export interface CallAIGatherEnded {
  /**
   * Identifies the type of resource.
   */
  id?: string;

  /**
   * The type of event being delivered.
   */
  event_type?: 'call.ai_gather.ended';

  /**
   * ISO 8601 datetime of when the event occurred.
   */
  occurred_at?: string;

  payload?: CallAIGatherEnded.Payload;

  /**
   * Identifies the type of the resource.
   */
  record_type?: 'event';
}

export namespace CallAIGatherEnded {
  export interface Payload {
    /**
     * Call ID used to issue commands via Call Control API.
     */
    call_control_id?: string;

    /**
     * ID that is unique to the call and can be used to correlate webhook events.
     */
    call_leg_id?: string;

    /**
     * ID that is unique to the call session and can be used to correlate webhook
     * events. Call session is a group of related call legs that logically belong to
     * the same phone call, e.g. an inbound and outbound leg of a transferred call.
     */
    call_session_id?: string;

    /**
     * State received from a command.
     */
    client_state?: string;

    /**
     * Telnyx connection ID used in the call.
     */
    connection_id?: string;

    /**
     * Number or SIP URI placing the call.
     */
    from?: string;

    /**
     * The history of the messages exchanged during the AI gather
     */
    message_history?: Array<Payload.MessageHistory>;

    /**
     * The result of the AI gather, its type depends of the `parameters` provided in
     * the command
     */
    result?: { [key: string]: unknown };

    /**
     * Reflects how command ended.
     */
    status?: 'valid' | 'invalid';

    /**
     * Destination number or SIP URI of the call.
     */
    to?: string;
  }

  export namespace Payload {
    export interface MessageHistory {
      /**
       * The content of the message
       */
      content?: string;

      /**
       * The role of the message sender
       */
      role?: 'assistant' | 'user';
    }
  }
}

export interface CallAIGatherMessageHistoryUpdated {
  /**
   * Identifies the type of resource.
   */
  id?: string;

  /**
   * The type of event being delivered.
   */
  event_type?: 'call.ai_gather.message_history_updated';

  /**
   * ISO 8601 datetime of when the event occurred.
   */
  occurred_at?: string;

  payload?: CallAIGatherMessageHistoryUpdated.Payload;

  /**
   * Identifies the type of the resource.
   */
  record_type?: 'event';
}

export namespace CallAIGatherMessageHistoryUpdated {
  export interface Payload {
    /**
     * Call ID used to issue commands via Call Control API.
     */
    call_control_id?: string;

    /**
     * ID that is unique to the call and can be used to correlate webhook events.
     */
    call_leg_id?: string;

    /**
     * ID that is unique to the call session and can be used to correlate webhook
     * events. Call session is a group of related call legs that logically belong to
     * the same phone call, e.g. an inbound and outbound leg of a transferred call.
     */
    call_session_id?: string;

    /**
     * State received from a command.
     */
    client_state?: string;

    /**
     * Telnyx connection ID used in the call.
     */
    connection_id?: string;

    /**
     * Number or SIP URI placing the call.
     */
    from?: string;

    /**
     * The history of the messages exchanged during the conversation so far.
     */
    message_history?: Array<Payload.MessageHistory>;

    /**
     * Destination number or SIP URI of the call.
     */
    to?: string;
  }

  export namespace Payload {
    export interface MessageHistory {
      /**
       * The content of the message. Absent on an assistant message that only calls
       * tools.
       */
      content?: string;

      /**
       * Per-message details such as the speech-to-text model or latency measurements.
       * Informational: its keys are not a stable contract.
       */
      metadata?: { [key: string]: unknown };

      /**
       * The role of the message sender. `tool` entries are the results of tools the
       * assistant called.
       */
      role?: 'assistant' | 'user' | 'tool';

      /**
       * The `id` of the tool call this message answers. Only present on `tool` messages.
       */
      tool_call_id?: string;

      /**
       * Tools the assistant called. Only present on `assistant` messages that call
       * tools.
       */
      tool_calls?: Array<MessageHistory.ToolCall>;
    }

    export namespace MessageHistory {
      export interface ToolCall {
        /**
         * Identifier of the tool call, referenced by the matching tool result's
         * `tool_call_id`.
         */
        id?: string;

        function?: ToolCall.Function;

        /**
         * The type of tool call.
         */
        type?: 'function';
      }

      export namespace ToolCall {
        export interface Function {
          /**
           * The arguments passed to the tool, as a JSON-encoded string.
           */
          arguments?: string;

          /**
           * The name of the tool that was called.
           */
          name?: string;
        }
      }
    }
  }
}

export interface CallAIGatherPartialResults {
  /**
   * Identifies the type of resource.
   */
  id?: string;

  /**
   * The type of event being delivered.
   */
  event_type?: 'call.ai_gather.partial_results';

  /**
   * ISO 8601 datetime of when the event occurred.
   */
  occurred_at?: string;

  payload?: CallAIGatherPartialResults.Payload;

  /**
   * Identifies the type of the resource.
   */
  record_type?: 'event';
}

export namespace CallAIGatherPartialResults {
  export interface Payload {
    /**
     * Call ID used to issue commands via Call Control API.
     */
    call_control_id?: string;

    /**
     * ID that is unique to the call and can be used to correlate webhook events.
     */
    call_leg_id?: string;

    /**
     * ID that is unique to the call session and can be used to correlate webhook
     * events. Call session is a group of related call legs that logically belong to
     * the same phone call, e.g. an inbound and outbound leg of a transferred call.
     */
    call_session_id?: string;

    /**
     * State received from a command.
     */
    client_state?: string;

    /**
     * Telnyx connection ID used in the call.
     */
    connection_id?: string;

    /**
     * Number or SIP URI placing the call.
     */
    from?: string;

    /**
     * The history of the messages exchanged during the AI gather
     */
    message_history?: Array<Payload.MessageHistory>;

    /**
     * The partial result of the AI gather, its type depends of the `parameters`
     * provided in the command
     */
    partial_results?: { [key: string]: unknown };

    /**
     * Destination number or SIP URI of the call.
     */
    to?: string;
  }

  export namespace Payload {
    export interface MessageHistory {
      /**
       * The content of the message
       */
      content?: string;

      /**
       * The role of the message sender
       */
      role?: 'assistant' | 'user';
    }
  }
}

export interface CallAnswered {
  /**
   * Identifies the type of resource.
   */
  id?: string;

  /**
   * The type of event being delivered.
   */
  event_type?: 'call.answered';

  /**
   * ISO 8601 datetime of when the event occurred.
   */
  occurred_at?: string;

  payload?: CallAnswered.Payload;

  /**
   * Identifies the type of the resource.
   */
  record_type?: 'event';
}

export namespace CallAnswered {
  export interface Payload {
    /**
     * Call ID used to issue commands via Call Control API.
     */
    call_control_id?: string;

    /**
     * ID that is unique to the call and can be used to correlate webhook events.
     */
    call_leg_id?: string;

    /**
     * ID that is unique to the call session and can be used to correlate webhook
     * events. Call session is a group of related call legs that logically belong to
     * the same phone call, e.g. an inbound and outbound leg of a transferred call.
     */
    call_session_id?: string;

    /**
     * State received from a command.
     */
    client_state?: string;

    /**
     * Call Control App ID (formerly Telnyx connection ID) used in the call.
     */
    connection_id?: string;

    /**
     * Custom headers set on answer command
     */
    custom_headers?: Array<CallsAPI.CustomSipHeader>;

    /**
     * Number or SIP URI placing the call.
     */
    from?: string;

    /**
     * User-to-User and Diversion headers from sip invite.
     */
    sip_headers?: Array<WebhooksAPI.InboundSipHeader>;

    /**
     * ISO 8601 datetime of when the call started.
     */
    start_time?: string;

    /**
     * State received from a command.
     */
    state?: 'answered';

    /**
     * Array of tags associated to number.
     */
    tags?: Array<string>;

    /**
     * Destination number or SIP URI of the call.
     */
    to?: string;
  }
}

export interface CallBridged {
  /**
   * Identifies the type of resource.
   */
  id?: string;

  /**
   * The type of event being delivered.
   */
  event_type?: 'call.bridged';

  /**
   * ISO 8601 datetime of when the event occurred.
   */
  occurred_at?: string;

  payload?: CallBridged.Payload;

  /**
   * Identifies the type of the resource.
   */
  record_type?: 'event';
}

export namespace CallBridged {
  export interface Payload {
    /**
     * Call ID used to issue commands via Call Control API.
     */
    call_control_id?: string;

    /**
     * ID that is unique to the call and can be used to correlate webhook events.
     */
    call_leg_id?: string;

    /**
     * ID that is unique to the call session and can be used to correlate webhook
     * events. Call session is a group of related call legs that logically belong to
     * the same phone call, e.g. an inbound and outbound leg of a transferred call.
     */
    call_session_id?: string;

    /**
     * State received from a command.
     */
    client_state?: string;

    /**
     * Call Control App ID (formerly Telnyx connection ID) used in the call.
     */
    connection_id?: string;

    /**
     * Number or SIP URI placing the call.
     */
    from?: string;

    /**
     * Destination number or SIP URI of the call.
     */
    to?: string;
  }
}

export interface CallConversationEnded {
  /**
   * Unique identifier for the event.
   */
  id?: string;

  /**
   * Timestamp when the event was created in the system.
   */
  created_at?: string;

  /**
   * The type of event being delivered.
   */
  event_type?: 'call.conversation.ended';

  /**
   * ISO 8601 datetime of when the event occurred.
   */
  occurred_at?: string;

  payload?: CallConversationEnded.Payload;

  /**
   * Identifies the type of the resource.
   */
  record_type?: 'event';
}

export namespace CallConversationEnded {
  export interface Payload {
    /**
     * Unique identifier of the assistant involved in the call.
     */
    assistant_id?: string;

    /**
     * Call ID used to issue commands via Call Control API.
     */
    call_control_id?: string;

    /**
     * ID that is unique to the call leg.
     */
    call_leg_id?: string;

    /**
     * ID that is unique to the call session (group of related call legs).
     */
    call_session_id?: string;

    /**
     * The type of calling party connection.
     */
    calling_party_type?: 'pstn' | 'sip';

    /**
     * Base64-encoded state received from a command.
     */
    client_state?: string;

    /**
     * Call Control App ID (formerly Telnyx connection ID) used in the call.
     */
    connection_id?: string;

    /**
     * ID unique to the conversation or insight group generated for the call.
     */
    conversation_id?: string;

    /**
     * Duration of the conversation in seconds.
     */
    duration_sec?: number;

    /**
     * The caller's number or identifier.
     */
    from?: string;

    /**
     * The large language model used during the conversation.
     */
    llm_model?: string;

    /**
     * The conversation transcript, in order. By default it contains only `user` and
     * `assistant` text turns. When the assistant's
     * `telephony_settings.conversation_ended_full_history` is `true`, it contains the
     * full conversation history, including assistant tool calls, tool results, and
     * `system` and `developer` entries. Redacted when data retention is disabled for
     * the account.
     */
    messages?: Array<Payload.Message>;

    /**
     * Reason the conversation ended. For Conversation Relay, `customer_disconnect`
     * indicates that the customer WebSocket disconnected.
     */
    reason?: string | null;

    /**
     * The speech-to-text model used in the conversation.
     */
    stt_model?: string;

    /**
     * The callee's number or SIP address.
     */
    to?: string;

    /**
     * The model ID used for text-to-speech synthesis.
     */
    tts_model_id?: string;

    /**
     * The text-to-speech provider used in the call.
     */
    tts_provider?: string;

    /**
     * Voice ID used for TTS.
     */
    tts_voice_id?: string;
  }

  export namespace Payload {
    export interface Message {
      /**
       * The text of the message. For a tool result, the tool output. May be absent on an
       * assistant message that only contains `tool_calls`.
       */
      content?: string;

      /**
       * The author of the message. `tool`, `system`, and `developer` only appear when
       * `conversation_ended_full_history` is enabled. `system` and `developer` entries
       * are informational (for example idle check-ins, voicemail prompts,
       * participant-left notices, or messages added through the API); their wording is
       * not a stable contract.
       */
      role?: 'user' | 'assistant' | 'tool' | 'system' | 'developer';

      /**
       * ISO 8601 datetime of when the message was added to the conversation.
       */
      timestamp?: string;

      /**
       * The `id` of the tool call this message answers. Only present on `tool` messages
       * when `conversation_ended_full_history` is enabled.
       */
      tool_call_id?: string;

      /**
       * Tools the assistant called in this turn. Only present on `assistant` messages
       * when `conversation_ended_full_history` is enabled.
       */
      tool_calls?: Array<Message.ToolCall>;
    }

    export namespace Message {
      export interface ToolCall {
        /**
         * Identifier of the tool call, referenced by the matching tool result's
         * `tool_call_id`.
         */
        id?: string;

        function?: ToolCall.Function;

        /**
         * The type of tool call.
         */
        type?: 'function';
      }

      export namespace ToolCall {
        export interface Function {
          /**
           * The arguments passed to the tool, as a JSON-encoded string.
           */
          arguments?: string;

          /**
           * The name of the tool that was called.
           */
          name?: string;
        }
      }
    }
  }
}

export interface CallConversationInsightsGenerated {
  /**
   * Identifies the type of resource.
   */
  id?: string;

  /**
   * The type of event being delivered.
   */
  event_type?: 'call.conversation_insights.generated';

  /**
   * ISO 8601 datetime of when the event occurred.
   */
  occurred_at?: string;

  payload?: CallConversationInsightsGenerated.Payload;

  /**
   * Identifies the type of the resource.
   */
  record_type?: 'event';
}

export namespace CallConversationInsightsGenerated {
  export interface Payload {
    /**
     * Call ID used to issue commands via Call Control API.
     */
    call_control_id?: string;

    /**
     * ID that is unique to the call and can be used to correlate webhook events.
     */
    call_leg_id?: string;

    /**
     * ID that is unique to the call session and can be used to correlate webhook
     * events. Call session is a group of related call legs that logically belong to
     * the same phone call, e.g. an inbound and outbound leg of a transferred call.
     */
    call_session_id?: string;

    /**
     * The type of calling party connection.
     */
    calling_party_type?: 'pstn' | 'sip';

    /**
     * State received from a command.
     */
    client_state?: string;

    /**
     * Call Control App ID (formerly Telnyx connection ID) used in the call.
     */
    connection_id?: string;

    /**
     * ID that is unique to the insight group being generated for the call.
     */
    insight_group_id?: string;

    /**
     * Array of insight results being generated for the call.
     */
    results?: Array<Payload.Result>;
  }

  export namespace Payload {
    export interface Result {
      /**
       * ID that is unique to the insight result being generated for the call.
       */
      insight_id?: string;

      /**
       * The result of the insight.
       */
      result?: { [key: string]: unknown } | string;
    }
  }
}

export interface CallDtmfReceived {
  /**
   * Identifies the type of resource.
   */
  id?: string;

  /**
   * The type of event being delivered.
   */
  event_type?: 'call.dtmf.received';

  /**
   * ISO 8601 datetime of when the event occurred.
   */
  occurred_at?: string;

  payload?: CallDtmfReceived.Payload;

  /**
   * Identifies the type of the resource.
   */
  record_type?: 'event';
}

export namespace CallDtmfReceived {
  export interface Payload {
    /**
     * Call ID used to issue commands via Call Control API.
     */
    call_control_id?: string;

    /**
     * ID that is unique to the call and can be used to correlate webhook events.
     */
    call_leg_id?: string;

    /**
     * ID that is unique to the call session and can be used to correlate webhook
     * events. Call session is a group of related call legs that logically belong to
     * the same phone call, e.g. an inbound and outbound leg of a transferred call.
     */
    call_session_id?: string;

    /**
     * State received from a command.
     */
    client_state?: string;

    /**
     * Identifies the type of resource.
     */
    connection_id?: string;

    /**
     * The received DTMF digit or symbol.
     */
    digit?: string;

    /**
     * Number or SIP URI placing the call.
     */
    from?: string;

    /**
     * Destination number or SIP URI of the call.
     */
    to?: string;
  }
}

export interface CallEnqueued {
  /**
   * Identifies the type of resource.
   */
  id?: string;

  /**
   * The type of event being delivered.
   */
  event_type?: 'call.enqueued';

  /**
   * ISO 8601 datetime of when the event occurred.
   */
  occurred_at?: string;

  payload?: CallEnqueued.Payload;

  /**
   * Identifies the type of the resource.
   */
  record_type?: 'event';
}

export namespace CallEnqueued {
  export interface Payload {
    /**
     * Call ID used to issue commands via Call Control API.
     */
    call_control_id?: string;

    /**
     * ID that is unique to the call and can be used to correlate webhook events.
     */
    call_leg_id?: string;

    /**
     * ID that is unique to the call session and can be used to correlate webhook
     * events. Call session is a group of related call legs that logically belong to
     * the same phone call, e.g. an inbound and outbound leg of a transferred call.
     */
    call_session_id?: string;

    /**
     * State received from a command.
     */
    client_state?: string;

    /**
     * Call Control App ID (formerly Telnyx connection ID) used in the call.
     */
    connection_id?: string;

    /**
     * Current position of the call in the queue.
     */
    current_position?: number;

    /**
     * The name of the queue
     */
    queue?: string;

    /**
     * Average time call spends in the queue in seconds.
     */
    queue_avg_wait_time_secs?: number;
  }
}

export interface CallForkStarted {
  /**
   * Identifies the type of resource.
   */
  id?: string;

  /**
   * The type of event being delivered.
   */
  event_type?: 'call.fork.started';

  /**
   * ISO 8601 datetime of when the event occurred.
   */
  occurred_at?: string;

  payload?: CallForkStarted.Payload;

  /**
   * Identifies the type of the resource.
   */
  record_type?: 'event';
}

export namespace CallForkStarted {
  export interface Payload {
    /**
     * Unique ID for controlling the call.
     */
    call_control_id?: string;

    /**
     * ID that is unique to the call and can be used to correlate webhook events.
     */
    call_leg_id?: string;

    /**
     * ID that is unique to the call session and can be used to correlate webhook
     * events. Call session is a group of related call legs that logically belong to
     * the same phone call, e.g. an inbound and outbound leg of a transferred call.
     */
    call_session_id?: string;

    /**
     * State received from a command.
     */
    client_state?: string;

    /**
     * Call Control App ID (formerly Telnyx connection ID) used in the call.
     */
    connection_id?: string;

    /**
     * Type of media streamed. It can be either 'raw' or 'decrypted'.
     */
    stream_type?: 'decrypted';
  }
}

export interface CallForkStopped {
  /**
   * Identifies the type of resource.
   */
  id?: string;

  /**
   * The type of event being delivered.
   */
  event_type?: 'call.fork.stopped';

  /**
   * ISO 8601 datetime of when the event occurred.
   */
  occurred_at?: string;

  payload?: CallForkStopped.Payload;

  /**
   * Identifies the type of the resource.
   */
  record_type?: 'event';
}

export namespace CallForkStopped {
  export interface Payload {
    /**
     * Unique ID for controlling the call.
     */
    call_control_id?: string;

    /**
     * ID that is unique to the call and can be used to correlate webhook events.
     */
    call_leg_id?: string;

    /**
     * ID that is unique to the call session and can be used to correlate webhook
     * events. Call session is a group of related call legs that logically belong to
     * the same phone call, e.g. an inbound and outbound leg of a transferred call.
     */
    call_session_id?: string;

    /**
     * State received from a command.
     */
    client_state?: string;

    /**
     * Call Control App ID (formerly Telnyx connection ID) used in the call.
     */
    connection_id?: string;

    /**
     * Type of media streamed. It can be either 'raw' or 'decrypted'.
     */
    stream_type?: 'decrypted';
  }
}

export interface CallGatherEnded {
  /**
   * Identifies the type of resource.
   */
  id?: string;

  /**
   * The type of event being delivered.
   */
  event_type?: 'call.gather.ended';

  /**
   * ISO 8601 datetime of when the event occurred.
   */
  occurred_at?: string;

  payload?: CallGatherEnded.Payload;

  /**
   * Identifies the type of the resource.
   */
  record_type?: 'event';
}

export namespace CallGatherEnded {
  export interface Payload {
    /**
     * Call ID used to issue commands via Call Control API.
     */
    call_control_id?: string;

    /**
     * ID that is unique to the call and can be used to correlate webhook events.
     */
    call_leg_id?: string;

    /**
     * ID that is unique to the call session and can be used to correlate webhook
     * events. Call session is a group of related call legs that logically belong to
     * the same phone call, e.g. an inbound and outbound leg of a transferred call.
     */
    call_session_id?: string;

    /**
     * State received from a command.
     */
    client_state?: string;

    /**
     * Call Control App ID (formerly Telnyx connection ID) used in the call.
     */
    connection_id?: string;

    /**
     * The received DTMF digit or symbol.
     */
    digits?: string;

    /**
     * Number or SIP URI placing the call.
     */
    from?: string;

    /**
     * Reflects how command ended.
     */
    status?: 'valid' | 'invalid' | 'call_hangup' | 'cancelled' | 'cancelled_amd' | 'timeout';

    /**
     * Destination number or SIP URI of the call.
     */
    to?: string;
  }
}

export interface CallHangup {
  /**
   * Identifies the type of resource.
   */
  id?: string;

  /**
   * The type of event being delivered.
   */
  event_type?: 'call.hangup';

  /**
   * ISO 8601 datetime of when the event occurred.
   */
  occurred_at?: string;

  payload?: CallHangup.Payload;

  /**
   * Identifies the type of the resource.
   */
  record_type?: 'event';
}

export namespace CallHangup {
  export interface Payload {
    /**
     * Call ID used to issue commands via Call Control API.
     */
    call_control_id?: string;

    /**
     * ID that is unique to the call and can be used to correlate webhook events.
     */
    call_leg_id?: string;

    /**
     * Call quality statistics aggregated from the CHANNEL_HANGUP_COMPLETE event. Only
     * includes metrics that are available (filters out nil values). Returns nil if no
     * metrics are available.
     */
    call_quality_stats?: Payload.CallQualityStats | null;

    /**
     * ID that is unique to the call session and can be used to correlate webhook
     * events. Call session is a group of related call legs that logically belong to
     * the same phone call, e.g. an inbound and outbound leg of a transferred call.
     */
    call_session_id?: string;

    /**
     * State received from a command.
     */
    client_state?: string;

    /**
     * Call Control App ID (formerly Telnyx connection ID) used in the call.
     */
    connection_id?: string;

    /**
     * Custom headers set on answer command
     */
    custom_headers?: Array<CallsAPI.CustomSipHeader>;

    /**
     * Number or SIP URI placing the call.
     */
    from?: string;

    /**
     * The reason the call was ended (`call_rejected`, `normal_clearing`,
     * `originator_cancel`, `timeout`, `time_limit`, `user_busy`, `not_found`,
     * `no_answer` or `unspecified`).
     */
    hangup_cause?:
      | 'call_rejected'
      | 'normal_clearing'
      | 'originator_cancel'
      | 'timeout'
      | 'time_limit'
      | 'user_busy'
      | 'not_found'
      | 'no_answer'
      | 'unspecified';

    /**
     * The party who ended the call (`callee`, `caller`, `unknown`).
     */
    hangup_source?: 'caller' | 'callee' | 'unknown';

    /**
     * The reason the call was ended (SIP response code). If the SIP response is
     * unavailable (in inbound calls for example) this is set to `unspecified`.
     */
    sip_hangup_cause?: string;

    /**
     * User-to-User and Diversion headers from sip invite.
     */
    sip_headers?: Array<WebhooksAPI.InboundSipHeader>;

    /**
     * ISO 8601 datetime of when the call started.
     */
    start_time?: string;

    /**
     * State received from a command.
     */
    state?: 'hangup';

    /**
     * Array of tags associated to number.
     */
    tags?: Array<string>;

    /**
     * Destination number or SIP URI of the call.
     */
    to?: string;
  }

  export namespace Payload {
    /**
     * Call quality statistics aggregated from the CHANNEL_HANGUP_COMPLETE event. Only
     * includes metrics that are available (filters out nil values). Returns nil if no
     * metrics are available.
     */
    export interface CallQualityStats {
      /**
       * Inbound call quality statistics.
       */
      inbound?: CallQualityStats.Inbound;

      /**
       * Outbound call quality statistics.
       */
      outbound?: CallQualityStats.Outbound;
    }

    export namespace CallQualityStats {
      /**
       * Inbound call quality statistics.
       */
      export interface Inbound {
        /**
         * Maximum jitter variance for inbound audio.
         */
        jitter_max_variance?: string;

        /**
         * Number of packets used for jitter calculation on inbound audio.
         */
        jitter_packet_count?: string;

        /**
         * Mean Opinion Score (MOS) for inbound audio quality.
         */
        mos?: string;

        /**
         * Total number of inbound audio packets.
         */
        packet_count?: string;

        /**
         * Number of skipped inbound packets (packet loss).
         */
        skip_packet_count?: string;
      }

      /**
       * Outbound call quality statistics.
       */
      export interface Outbound {
        /**
         * Total number of outbound audio packets.
         */
        packet_count?: string;

        /**
         * Number of skipped outbound packets (packet loss).
         */
        skip_packet_count?: string;
      }
    }
  }
}

export interface CallInitiated {
  /**
   * Identifies the type of resource.
   */
  id?: string;

  /**
   * The type of event being delivered.
   */
  event_type?: 'call.initiated';

  /**
   * ISO 8601 datetime of when the event occurred.
   */
  occurred_at?: string;

  payload?: CallInitiated.Payload;

  /**
   * Identifies the type of the resource.
   */
  record_type?: 'event';
}

export namespace CallInitiated {
  export interface Payload {
    /**
     * Call ID used to issue commands via Call Control API.
     */
    call_control_id?: string;

    /**
     * ID that is unique to the call and can be used to correlate webhook events.
     */
    call_leg_id?: string;

    /**
     * Call screening result.
     */
    call_screening_result?: string;

    /**
     * ID that is unique to the call session and can be used to correlate webhook
     * events. Call session is a group of related call legs that logically belong to
     * the same phone call, e.g. an inbound and outbound leg of a transferred call.
     */
    call_session_id?: string;

    /**
     * Caller id.
     */
    caller_id_name?: string;

    /**
     * State received from a command.
     */
    client_state?: string;

    /**
     * The list of comma-separated codecs enabled for the connection.
     */
    connection_codecs?: string;

    /**
     * Call Control App ID (formerly Telnyx connection ID) used in the call.
     */
    connection_id?: string;

    /**
     * Custom headers from sip invite
     */
    custom_headers?: Array<CallsAPI.CustomSipHeader>;

    /**
     * Whether the call is `incoming` or `outgoing`.
     */
    direction?: 'incoming' | 'outgoing';

    /**
     * Number or SIP URI placing the call.
     */
    from?: string;

    /**
     * The list of comma-separated codecs offered by caller.
     */
    offered_codecs?: string;

    /**
     * SHAKEN/STIR attestation level.
     */
    shaken_stir_attestation?: string;

    /**
     * Whether attestation was successfully validated or not.
     */
    shaken_stir_validated?: boolean;

    /**
     * User-to-User and Diversion headers from sip invite.
     */
    sip_headers?: Array<WebhooksAPI.InboundSipHeader>;

    /**
     * ISO 8601 datetime of when the call started.
     */
    start_time?: string;

    /**
     * State received from a command.
     */
    state?: 'parked' | 'bridging';

    /**
     * Array of tags associated to number.
     */
    tags?: Array<string>;

    /**
     * Destination number or SIP URI of the call.
     */
    to?: string;
  }
}

export interface CallLeftQueue {
  /**
   * Identifies the type of resource.
   */
  id?: string;

  /**
   * The type of event being delivered.
   */
  event_type?: 'call.dequeued';

  /**
   * ISO 8601 datetime of when the event occurred.
   */
  occurred_at?: string;

  payload?: CallLeftQueue.Payload;

  /**
   * Identifies the type of the resource.
   */
  record_type?: 'event';
}

export namespace CallLeftQueue {
  export interface Payload {
    /**
     * Call ID used to issue commands via Call Control API.
     */
    call_control_id?: string;

    /**
     * ID that is unique to the call and can be used to correlate webhook events.
     */
    call_leg_id?: string;

    /**
     * ID that is unique to the call session and can be used to correlate webhook
     * events. Call session is a group of related call legs that logically belong to
     * the same phone call, e.g. an inbound and outbound leg of a transferred call.
     */
    call_session_id?: string;

    /**
     * State received from a command.
     */
    client_state?: string;

    /**
     * Call Control App ID (formerly Telnyx connection ID) used in the call.
     */
    connection_id?: string;

    /**
     * The name of the queue
     */
    queue?: string;

    /**
     * Last position of the call in the queue.
     */
    queue_position?: number;

    /**
     * The reason for leaving the queue
     */
    reason?: 'bridged' | 'bridging-in-process' | 'hangup' | 'leave' | 'timeout';

    /**
     * Time call spent in the queue in seconds.
     */
    wait_time_secs?: number;
  }
}

export interface CallMachineDetectionEnded {
  /**
   * Identifies the type of resource.
   */
  id?: string;

  /**
   * The type of event being delivered.
   */
  event_type?: 'call.machine.detection.ended';

  /**
   * ISO 8601 datetime of when the event occurred.
   */
  occurred_at?: string;

  payload?: CallMachineDetectionEnded.Payload;

  /**
   * Identifies the type of the resource.
   */
  record_type?: 'event';
}

export namespace CallMachineDetectionEnded {
  export interface Payload {
    /**
     * Call ID used to issue commands via Call Control API.
     */
    call_control_id?: string;

    /**
     * ID that is unique to the call and can be used to correlate webhook events.
     */
    call_leg_id?: string;

    /**
     * ID that is unique to the call session and can be used to correlate webhook
     * events. Call session is a group of related call legs that logically belong to
     * the same phone call, e.g. an inbound and outbound leg of a transferred call.
     */
    call_session_id?: string;

    /**
     * State received from a command.
     */
    client_state?: string;

    /**
     * Call Control App ID (formerly Telnyx connection ID) used in the call.
     */
    connection_id?: string;

    /**
     * Number or SIP URI placing the call.
     */
    from?: string;

    /**
     * Answering machine detection result.
     */
    result?: 'human' | 'machine' | 'not_sure';

    /**
     * Destination number or SIP URI of the call.
     */
    to?: string;
  }
}

export interface CallMachineGreetingEnded {
  /**
   * Identifies the type of resource.
   */
  id?: string;

  /**
   * The type of event being delivered.
   */
  event_type?: 'call.machine.greeting.ended';

  /**
   * ISO 8601 datetime of when the event occurred.
   */
  occurred_at?: string;

  payload?: CallMachineGreetingEnded.Payload;

  /**
   * Identifies the type of the resource.
   */
  record_type?: 'event';
}

export namespace CallMachineGreetingEnded {
  export interface Payload {
    /**
     * Call ID used to issue commands via Call Control API.
     */
    call_control_id?: string;

    /**
     * ID that is unique to the call and can be used to correlate webhook events.
     */
    call_leg_id?: string;

    /**
     * ID that is unique to the call session and can be used to correlate webhook
     * events. Call session is a group of related call legs that logically belong to
     * the same phone call, e.g. an inbound and outbound leg of a transferred call.
     */
    call_session_id?: string;

    /**
     * State received from a command.
     */
    client_state?: string;

    /**
     * Call Control App ID (formerly Telnyx connection ID) used in the call.
     */
    connection_id?: string;

    /**
     * Number or SIP URI placing the call.
     */
    from?: string;

    /**
     * Answering machine greeting ended result.
     */
    result?: 'beep_detected' | 'ended' | 'not_sure';

    /**
     * Destination number or SIP URI of the call.
     */
    to?: string;
  }
}

export interface CallMachinePremiumDetectionEnded {
  /**
   * Identifies the type of resource.
   */
  id?: string;

  /**
   * The type of event being delivered.
   */
  event_type?: 'call.machine.premium.detection.ended';

  /**
   * ISO 8601 datetime of when the event occurred.
   */
  occurred_at?: string;

  payload?: CallMachinePremiumDetectionEnded.Payload;

  /**
   * Identifies the type of the resource.
   */
  record_type?: 'event';
}

export namespace CallMachinePremiumDetectionEnded {
  export interface Payload {
    /**
     * Call ID used to issue commands via Call Control API.
     */
    call_control_id?: string;

    /**
     * ID that is unique to the call and can be used to correlate webhook events.
     */
    call_leg_id?: string;

    /**
     * ID that is unique to the call session and can be used to correlate webhook
     * events. Call session is a group of related call legs that logically belong to
     * the same phone call, e.g. an inbound and outbound leg of a transferred call.
     */
    call_session_id?: string;

    /**
     * State received from a command.
     */
    client_state?: string;

    /**
     * Call Control App ID (formerly Telnyx connection ID) used in the call.
     */
    connection_id?: string;

    /**
     * Number or SIP URI placing the call.
     */
    from?: string;

    /**
     * Premium Answering Machine Detection result.
     */
    result?: 'human_residence' | 'human_business' | 'machine' | 'silence' | 'fax_detected' | 'not_sure';

    /**
     * Destination number or SIP URI of the call.
     */
    to?: string;
  }
}

export interface CallMachinePremiumGreetingEnded {
  /**
   * Identifies the type of resource.
   */
  id?: string;

  /**
   * The type of event being delivered.
   */
  event_type?: 'call.machine.premium.greeting.ended';

  /**
   * ISO 8601 datetime of when the event occurred.
   */
  occurred_at?: string;

  payload?: CallMachinePremiumGreetingEnded.Payload;

  /**
   * Identifies the type of the resource.
   */
  record_type?: 'event';
}

export namespace CallMachinePremiumGreetingEnded {
  export interface Payload {
    /**
     * Call ID used to issue commands via Call Control API.
     */
    call_control_id?: string;

    /**
     * ID that is unique to the call and can be used to correlate webhook events.
     */
    call_leg_id?: string;

    /**
     * ID that is unique to the call session and can be used to correlate webhook
     * events. Call session is a group of related call legs that logically belong to
     * the same phone call, e.g. an inbound and outbound leg of a transferred call.
     */
    call_session_id?: string;

    /**
     * State received from a command.
     */
    client_state?: string;

    /**
     * Call Control App ID (formerly Telnyx connection ID) used in the call.
     */
    connection_id?: string;

    /**
     * Number or SIP URI placing the call.
     */
    from?: string;

    /**
     * Premium Answering Machine Greeting Ended result. `prompt_ended` is only sent
     * when `answering_machine_detection` is `premium_ios_call_screening_detection` and
     * the iOS call-screening prompt ends without a beep.
     */
    result?: 'beep_detected' | 'no_beep_detected' | 'prompt_ended';

    /**
     * Destination number or SIP URI of the call.
     */
    to?: string;
  }
}

export interface CallPlaybackEnded {
  /**
   * Identifies the type of resource.
   */
  id?: string;

  /**
   * The type of event being delivered.
   */
  event_type?: 'call.playback.ended';

  /**
   * ISO 8601 datetime of when the event occurred.
   */
  occurred_at?: string;

  payload?: CallPlaybackEnded.Payload;

  /**
   * Identifies the type of the resource.
   */
  record_type?: 'event';
}

export namespace CallPlaybackEnded {
  export interface Payload {
    /**
     * Call ID used to issue commands via Call Control API.
     */
    call_control_id?: string;

    /**
     * ID that is unique to the call and can be used to correlate webhook events.
     */
    call_leg_id?: string;

    /**
     * ID that is unique to the call session and can be used to correlate webhook
     * events. Call session is a group of related call legs that logically belong to
     * the same phone call, e.g. an inbound and outbound leg of a transferred call.
     */
    call_session_id?: string;

    /**
     * State received from a command.
     */
    client_state?: string;

    /**
     * Call Control App ID (formerly Telnyx connection ID) used in the call.
     */
    connection_id?: string;

    /**
     * The name of the audio media file being played back, if media_name has been used
     * to start.
     */
    media_name?: string;

    /**
     * The audio URL being played back, if audio_url has been used to start.
     */
    media_url?: string;

    /**
     * Whether the stopped audio was in overlay mode or not.
     */
    overlay?: boolean;

    /**
     * Reflects how command ended.
     */
    status?:
      | 'file_not_found'
      | 'call_hangup'
      | 'unknown'
      | 'cancelled'
      | 'cancelled_amd'
      | 'completed'
      | 'failed';

    /**
     * Provides details in case of failure.
     */
    status_detail?: string;
  }
}

export interface CallPlaybackStarted {
  /**
   * Identifies the type of resource.
   */
  id?: string;

  /**
   * The type of event being delivered.
   */
  event_type?: 'call.playback.started';

  /**
   * ISO 8601 datetime of when the event occurred.
   */
  occurred_at?: string;

  payload?: CallPlaybackStarted.Payload;

  /**
   * Identifies the type of the resource.
   */
  record_type?: 'event';
}

export namespace CallPlaybackStarted {
  export interface Payload {
    /**
     * Call ID used to issue commands via Call Control API.
     */
    call_control_id?: string;

    /**
     * ID that is unique to the call and can be used to correlate webhook events.
     */
    call_leg_id?: string;

    /**
     * ID that is unique to the call session and can be used to correlate webhook
     * events. Call session is a group of related call legs that logically belong to
     * the same phone call, e.g. an inbound and outbound leg of a transferred call.
     */
    call_session_id?: string;

    /**
     * State received from a command.
     */
    client_state?: string;

    /**
     * Call Control App ID (formerly Telnyx connection ID) used in the call.
     */
    connection_id?: string;

    /**
     * The name of the audio media file being played back, if media_name has been used
     * to start.
     */
    media_name?: string;

    /**
     * The audio URL being played back, if audio_url has been used to start.
     */
    media_url?: string;

    /**
     * Whether the audio is going to be played in overlay mode or not.
     */
    overlay?: boolean;
  }
}

export interface CallRecordingError {
  /**
   * Identifies the type of resource.
   */
  id?: string;

  /**
   * The type of event being delivered.
   */
  event_type?: 'call.recording.error';

  /**
   * ISO 8601 datetime of when the event occurred.
   */
  occurred_at?: string;

  payload?: CallRecordingError.Payload;

  /**
   * Identifies the type of the resource.
   */
  record_type?: 'event';
}

export namespace CallRecordingError {
  export interface Payload {
    /**
     * Call ID used to issue commands via Call Control API.
     */
    call_control_id?: string;

    /**
     * ID that is unique to the call and can be used to correlate webhook events.
     */
    call_leg_id?: string;

    /**
     * ID that is unique to the call session and can be used to correlate webhook
     * events. Call session is a group of related call legs that logically belong to
     * the same phone call, e.g. an inbound and outbound leg of a transferred call.
     */
    call_session_id?: string;

    /**
     * State received from a command.
     */
    client_state?: string;

    /**
     * Call Control App ID (formerly Telnyx connection ID) used in the call.
     */
    connection_id?: string;

    /**
     * Indication that there was a problem recording the call.
     */
    reason?:
      | 'Failed to authorize with storage using custom credentials'
      | 'Invalid credentials json'
      | 'Unsupported backend'
      | 'Internal server error'
      | 'Recording redaction failed, so the recording was not saved.';
  }
}

export interface CallRecordingSaved {
  /**
   * Identifies the type of resource.
   */
  id?: string;

  /**
   * The type of event being delivered.
   */
  event_type?: 'call.recording.saved';

  /**
   * ISO 8601 datetime of when the event occurred.
   */
  occurred_at?: string;

  payload?: CallRecordingSaved.Payload;

  /**
   * Identifies the type of the resource.
   */
  record_type?: 'event';
}

export namespace CallRecordingSaved {
  export interface Payload {
    /**
     * ID that is unique to the call and can be used to correlate webhook events.
     */
    call_leg_id?: string;

    /**
     * ID that is unique to the call session and can be used to correlate webhook
     * events. Call session is a group of related call legs that logically belong to
     * the same phone call, e.g. an inbound and outbound leg of a transferred call.
     */
    call_session_id?: string;

    /**
     * Whether recording was recorded in `single` or `dual` channel.
     */
    channels?: 'single' | 'dual';

    /**
     * State received from a command.
     */
    client_state?: string;

    /**
     * Call Control App ID (formerly Telnyx connection ID) used in the call.
     */
    connection_id?: string;

    /**
     * Recording URLs in requested format. The URL is valid for as long as the file
     * exists. For security purposes, this feature is activated on a per request basis.
     * Please contact customer support with your Account ID to request activation.
     */
    public_recording_urls?: Payload.PublicRecordingURLs;

    /**
     * ISO 8601 datetime of when recording ended.
     */
    recording_ended_at?: string;

    /**
     * ISO 8601 datetime of when recording started.
     */
    recording_started_at?: string;

    /**
     * Recording URLs in requested format. These URLs are valid for 10 minutes. After
     * 10 minutes, you may retrieve recordings via API using Reports -> Call Recordings
     * documentation, or via Mission Control under Reporting -> Recordings.
     */
    recording_urls?: Payload.RecordingURLs;
  }

  export namespace Payload {
    /**
     * Recording URLs in requested format. The URL is valid for as long as the file
     * exists. For security purposes, this feature is activated on a per request basis.
     * Please contact customer support with your Account ID to request activation.
     */
    export interface PublicRecordingURLs {
      /**
       * Recording URL in requested `mp3` format.
       */
      mp3?: string | null;

      /**
       * Recording URL in requested `wav` format.
       */
      wav?: string | null;
    }

    /**
     * Recording URLs in requested format. These URLs are valid for 10 minutes. After
     * 10 minutes, you may retrieve recordings via API using Reports -> Call Recordings
     * documentation, or via Mission Control under Reporting -> Recordings.
     */
    export interface RecordingURLs {
      /**
       * Recording URL in requested `mp3` format.
       */
      mp3?: string | null;

      /**
       * Recording URL in requested `wav` format.
       */
      wav?: string | null;
    }
  }
}

export interface CallRecordingTranscriptionSaved {
  /**
   * Identifies the type of resource.
   */
  id?: string;

  /**
   * The type of event being delivered.
   */
  event_type?: 'call.recording.transcription.saved';

  /**
   * ISO 8601 datetime of when the event occurred.
   */
  occurred_at?: string;

  payload?: CallRecordingTranscriptionSaved.Payload;

  /**
   * Identifies the type of the resource.
   */
  record_type?: 'event';
}

export namespace CallRecordingTranscriptionSaved {
  export interface Payload {
    /**
     * Call ID used to issue commands via Call Control API.
     */
    call_control_id?: string;

    /**
     * ID that is unique to the call and can be used to correlate webhook events.
     */
    call_leg_id?: string;

    /**
     * ID that is unique to the call session and can be used to correlate webhook
     * events. Call session is a group of related call legs that logically belong to
     * the same phone call, e.g. an inbound and outbound leg of a transferred call.
     */
    call_session_id?: string;

    /**
     * The type of calling party connection.
     */
    calling_party_type?: 'pstn' | 'sip';

    /**
     * State received from a command.
     */
    client_state?: string;

    /**
     * Call Control App ID (formerly Telnyx connection ID) used in the call.
     */
    connection_id?: string;

    /**
     * ID that is unique to the recording session and can be used to correlate webhook
     * events.
     */
    recording_id?: string;

    /**
     * ID that is unique to the transcription process and can be used to correlate
     * webhook events.
     */
    recording_transcription_id?: string;

    /**
     * The transcription status.
     */
    status?: 'completed';

    /**
     * The transcribed text
     */
    transcription_text?: string;
  }
}

export interface CallReferCompleted {
  /**
   * Identifies the type of resource.
   */
  id?: string;

  /**
   * The type of event being delivered.
   */
  event_type?: 'call.refer.completed';

  /**
   * ISO 8601 datetime of when the event occurred.
   */
  occurred_at?: string;

  payload?: CallReferCompleted.Payload;

  /**
   * Identifies the type of the resource.
   */
  record_type?: 'event';
}

export namespace CallReferCompleted {
  export interface Payload {
    /**
     * Unique ID for controlling the call.
     */
    call_control_id?: string;

    /**
     * ID that is unique to the call and can be used to correlate webhook events.
     */
    call_leg_id?: string;

    /**
     * ID that is unique to the call session and can be used to correlate webhook
     * events. Call session is a group of related call legs that logically belong to
     * the same phone call, e.g. an inbound and outbound leg of a transferred call.
     */
    call_session_id?: string;

    /**
     * State received from a command.
     */
    client_state?: string;

    /**
     * Call Control App ID (formerly Telnyx connection ID) used in the call.
     */
    connection_id?: string;

    /**
     * Number or SIP URI placing the call.
     */
    from?: string;

    /**
     * SIP NOTIFY event status for tracking the REFER attempt.
     */
    sip_notify_response?: number;

    /**
     * Destination number or SIP URI of the call.
     */
    to?: string;
  }
}

export interface CallReferFailed {
  /**
   * Identifies the type of resource.
   */
  id?: string;

  /**
   * The type of event being delivered.
   */
  event_type?: 'call.refer.failed';

  /**
   * ISO 8601 datetime of when the event occurred.
   */
  occurred_at?: string;

  payload?: CallReferFailed.Payload;

  /**
   * Identifies the type of the resource.
   */
  record_type?: 'event';
}

export namespace CallReferFailed {
  export interface Payload {
    /**
     * Unique ID for controlling the call.
     */
    call_control_id?: string;

    /**
     * ID that is unique to the call and can be used to correlate webhook events.
     */
    call_leg_id?: string;

    /**
     * ID that is unique to the call session and can be used to correlate webhook
     * events. Call session is a group of related call legs that logically belong to
     * the same phone call, e.g. an inbound and outbound leg of a transferred call.
     */
    call_session_id?: string;

    /**
     * State received from a command.
     */
    client_state?: string;

    /**
     * Call Control App ID (formerly Telnyx connection ID) used in the call.
     */
    connection_id?: string;

    /**
     * Number or SIP URI placing the call.
     */
    from?: string;

    /**
     * SIP NOTIFY event status for tracking the REFER attempt.
     */
    sip_notify_response?: number;

    /**
     * Destination number or SIP URI of the call.
     */
    to?: string;
  }
}

export interface CallReferStarted {
  /**
   * Identifies the type of resource.
   */
  id?: string;

  /**
   * The type of event being delivered.
   */
  event_type?: 'call.refer.started';

  /**
   * ISO 8601 datetime of when the event occurred.
   */
  occurred_at?: string;

  payload?: CallReferStarted.Payload;

  /**
   * Identifies the type of the resource.
   */
  record_type?: 'event';
}

export namespace CallReferStarted {
  export interface Payload {
    /**
     * Unique ID for controlling the call.
     */
    call_control_id?: string;

    /**
     * ID that is unique to the call and can be used to correlate webhook events.
     */
    call_leg_id?: string;

    /**
     * ID that is unique to the call session and can be used to correlate webhook
     * events. Call session is a group of related call legs that logically belong to
     * the same phone call, e.g. an inbound and outbound leg of a transferred call.
     */
    call_session_id?: string;

    /**
     * State received from a command.
     */
    client_state?: string;

    /**
     * Call Control App ID (formerly Telnyx connection ID) used in the call.
     */
    connection_id?: string;

    /**
     * Number or SIP URI placing the call.
     */
    from?: string;

    /**
     * SIP NOTIFY event status for tracking the REFER attempt.
     */
    sip_notify_response?: number;

    /**
     * Destination number or SIP URI of the call.
     */
    to?: string;
  }
}

export interface CallSiprecFailed {
  /**
   * Identifies the type of resource.
   */
  id?: string;

  /**
   * The type of event being delivered.
   */
  event_type?: 'siprec.failed';

  /**
   * ISO 8601 datetime of when the event occurred.
   */
  occurred_at?: string;

  payload?: CallSiprecFailed.Payload;

  /**
   * Identifies the resource.
   */
  record_type?: 'event';
}

export namespace CallSiprecFailed {
  export interface Payload {
    /**
     * Call ID used to issue commands via Call Control API.
     */
    call_control_id?: string;

    /**
     * ID that is unique to the call and can be used to correlate webhook events.
     */
    call_leg_id?: string;

    /**
     * ID that is unique to the call session and can be used to correlate webhook
     * events. Call session is a group of related call legs that logically belong to
     * the same phone call, e.g. an inbound and outbound leg of a transferred call.
     */
    call_session_id?: string;

    /**
     * State received from a command.
     */
    client_state?: string;

    /**
     * Call Control App ID (formerly Telnyx connection ID) used in the call.
     */
    connection_id?: string;

    /**
     * Q850 reason why siprec session failed.
     */
    failure_cause?: string;
  }
}

export interface CallSiprecStarted {
  /**
   * Identifies the type of resource.
   */
  id?: string;

  /**
   * The type of event being delivered.
   */
  event_type?: 'siprec.started';

  /**
   * ISO 8601 datetime of when the event occurred.
   */
  occurred_at?: string;

  payload?: CallSiprecStarted.Payload;

  /**
   * Identifies the type of the resource.
   */
  record_type?: 'event';
}

export namespace CallSiprecStarted {
  export interface Payload {
    /**
     * Call ID used to issue commands via Call Control API.
     */
    call_control_id?: string;

    /**
     * ID that is unique to the call and can be used to correlate webhook events.
     */
    call_leg_id?: string;

    /**
     * ID that is unique to the call session and can be used to correlate webhook
     * events. Call session is a group of related call legs that logically belong to
     * the same phone call, e.g. an inbound and outbound leg of a transferred call.
     */
    call_session_id?: string;

    /**
     * State received from a command.
     */
    client_state?: string;

    /**
     * Call Control App ID (formerly Telnyx connection ID) used in the call.
     */
    connection_id?: string;
  }
}

export interface CallSiprecStopped {
  /**
   * Identifies the type of resource.
   */
  id?: string;

  /**
   * The type of event being delivered.
   */
  event_type?: 'siprec.stopped';

  /**
   * ISO 8601 datetime of when the event occurred.
   */
  occurred_at?: string;

  payload?: CallSiprecStopped.Payload;

  /**
   * Identifies the type of the resource.
   */
  record_type?: 'event';
}

export namespace CallSiprecStopped {
  export interface Payload {
    /**
     * Call ID used to issue commands via Call Control API.
     */
    call_control_id?: string;

    /**
     * ID that is unique to the call and can be used to correlate webhook events.
     */
    call_leg_id?: string;

    /**
     * ID that is unique to the call session and can be used to correlate webhook
     * events. Call session is a group of related call legs that logically belong to
     * the same phone call, e.g. an inbound and outbound leg of a transferred call.
     */
    call_session_id?: string;

    /**
     * State received from a command.
     */
    client_state?: string;

    /**
     * Call Control App ID (formerly Telnyx connection ID) used in the call.
     */
    connection_id?: string;

    /**
     * Q850 reason why the SIPREC session was stopped.
     */
    hangup_cause?: string;
  }
}

export interface CallSpeakEnded {
  /**
   * Identifies the type of resource.
   */
  id?: string;

  /**
   * The type of event being delivered.
   */
  event_type?: 'call.speak.ended';

  /**
   * ISO 8601 datetime of when the event occurred.
   */
  occurred_at?: string;

  payload?: CallSpeakEnded.Payload;

  /**
   * Identifies the type of the resource.
   */
  record_type?: 'event';
}

export namespace CallSpeakEnded {
  export interface Payload {
    /**
     * Call ID used to issue commands via Call Control API.
     */
    call_control_id?: string;

    /**
     * ID that is unique to the call and can be used to correlate webhook events.
     */
    call_leg_id?: string;

    /**
     * ID that is unique to the call session and can be used to correlate webhook
     * events. Call session is a group of related call legs that logically belong to
     * the same phone call, e.g. an inbound and outbound leg of a transferred call.
     */
    call_session_id?: string;

    /**
     * State received from a command.
     */
    client_state?: string;

    /**
     * Call Control App ID (formerly Telnyx connection ID) used in the call.
     */
    connection_id?: string;

    /**
     * Reflects how the command ended.
     */
    status?: 'completed' | 'call_hangup' | 'cancelled_amd';
  }
}

export interface CallSpeakStarted {
  /**
   * Identifies the type of resource.
   */
  id?: string;

  /**
   * The type of event being delivered.
   */
  event_type?: 'call.speak.started';

  /**
   * ISO 8601 datetime of when the event occurred.
   */
  occurred_at?: string;

  payload?: CallSpeakStarted.Payload;

  /**
   * Identifies the type of the resource.
   */
  record_type?: 'event';
}

export namespace CallSpeakStarted {
  export interface Payload {
    /**
     * Call ID used to issue commands via Call Control API.
     */
    call_control_id?: string;

    /**
     * ID that is unique to the call and can be used to correlate webhook events.
     */
    call_leg_id?: string;

    /**
     * ID that is unique to the call session and can be used to correlate webhook
     * events. Call session is a group of related call legs that logically belong to
     * the same phone call, e.g. an inbound and outbound leg of a transferred call.
     */
    call_session_id?: string;

    /**
     * State received from a command.
     */
    client_state?: string;

    /**
     * Call Control App ID (formerly Telnyx connection ID) used in the call.
     */
    connection_id?: string;
  }
}

export interface CallStreamingFailed {
  /**
   * Identifies the type of resource.
   */
  id?: string;

  /**
   * The type of event being delivered.
   */
  event_type?: 'streaming.failed';

  /**
   * ISO 8601 datetime of when the event occurred.
   */
  occurred_at?: string;

  payload?: CallStreamingFailed.Payload;

  /**
   * Identifies the resource.
   */
  record_type?: 'event';
}

export namespace CallStreamingFailed {
  export interface Payload {
    /**
     * Call ID used to issue commands via Call Control API.
     */
    call_control_id?: string;

    /**
     * ID that is unique to the call and can be used to correlate webhook events.
     */
    call_leg_id?: string;

    /**
     * ID that is unique to the call session and can be used to correlate webhook
     * events. Call session is a group of related call legs that logically belong to
     * the same phone call, e.g. an inbound and outbound leg of a transferred call.
     */
    call_session_id?: string;

    /**
     * State received from a command.
     */
    client_state?: string;

    /**
     * Call Control App ID (formerly Telnyx connection ID) used in the call.
     */
    connection_id?: string;

    /**
     * Why the stream failed. Known values: `connection_failed` (Telnyx couldn't open
     * the first connection to `stream_url`), `disconnected` (the connection dropped
     * and couldn't be restored), `disconnected_no_reconnect` (the connection closed
     * before streaming started and wasn't reconnected), and
     * `rtp_streaming_create_failed:` followed by details (bidirectional RTP streaming
     * couldn't be set up). Streams that process the call audio, such as Dialogflow or
     * translation streams, can also report `unsupported_codec`,
     * `unsupported_sampling`, `stt_error`, `tts_error`, and
     * `max_translation_failures`. New values may be added. See
     * [Stream failures](https://developers.telnyx.com/docs/voice/programmable-voice/media-streaming#stream-failures).
     */
    failure_reason?: string;

    /**
     * Identifies the streaming.
     */
    stream_id?: string;

    /**
     * Streaming parameters as they were originally given to the Call Control API.
     */
    stream_params?: Payload.StreamParams;

    /**
     * The type of stream connection the stream is performing.
     */
    stream_type?: 'websocket' | 'dialogflow';
  }

  export namespace Payload {
    /**
     * Streaming parameters as they were originally given to the Call Control API.
     */
    export interface StreamParams {
      /**
       * The destination WebSocket address where the stream is going to be delivered.
       */
      stream_url?: string;

      /**
       * Specifies which track should be streamed.
       */
      track?: 'inbound_track' | 'outbound_track' | 'both_tracks';
    }
  }
}

export interface CallStreamingStarted {
  /**
   * Identifies the type of resource.
   */
  id?: string;

  /**
   * The type of event being delivered.
   */
  event_type?: 'streaming.started';

  /**
   * ISO 8601 datetime of when the event occurred.
   */
  occurred_at?: string;

  payload?: CallStreamingStarted.Payload;

  /**
   * Identifies the type of the resource.
   */
  record_type?: 'event';
}

export namespace CallStreamingStarted {
  export interface Payload {
    /**
     * Call ID used to issue commands via Call Control API.
     */
    call_control_id?: string;

    /**
     * ID that is unique to the call and can be used to correlate webhook events.
     */
    call_leg_id?: string;

    /**
     * ID that is unique to the call session and can be used to correlate webhook
     * events. Call session is a group of related call legs that logically belong to
     * the same phone call, e.g. an inbound and outbound leg of a transferred call.
     */
    call_session_id?: string;

    /**
     * State received from a command.
     */
    client_state?: string;

    /**
     * Call Control App ID (formerly Telnyx connection ID) used in the call.
     */
    connection_id?: string;

    /**
     * Destination WebSocket address where the stream is going to be delivered.
     */
    stream_url?: string;
  }
}

export interface CallStreamingStopped {
  /**
   * Identifies the type of resource.
   */
  id?: string;

  /**
   * The type of event being delivered.
   */
  event_type?: 'streaming.stopped';

  /**
   * ISO 8601 datetime of when the event occurred.
   */
  occurred_at?: string;

  payload?: CallStreamingStopped.Payload;

  /**
   * Identifies the type of the resource.
   */
  record_type?: 'event';
}

export namespace CallStreamingStopped {
  export interface Payload {
    /**
     * Call ID used to issue commands via Call Control API.
     */
    call_control_id?: string;

    /**
     * ID that is unique to the call and can be used to correlate webhook events.
     */
    call_leg_id?: string;

    /**
     * ID that is unique to the call session and can be used to correlate webhook
     * events. Call session is a group of related call legs that logically belong to
     * the same phone call, e.g. an inbound and outbound leg of a transferred call.
     */
    call_session_id?: string;

    /**
     * State received from a command.
     */
    client_state?: string;

    /**
     * Call Control App ID (formerly Telnyx connection ID) used in the call.
     */
    connection_id?: string;

    /**
     * Destination WebSocket address where the stream is going to be delivered.
     */
    stream_url?: string;
  }
}

export interface CampaignStatusUpdate {
  /**
   * Brand ID associated with the campaign.
   */
  brandId?: string;

  /**
   * The ID of the campaign.
   */
  campaignId?: string;

  /**
   * Unix timestamp when campaign was created.
   */
  createDate?: string;

  /**
   * Alphanumeric identifier of the CSP associated with this campaign.
   */
  cspId?: string;

  /**
   * Description of the event.
   */
  description?: string;

  /**
   * Indicates whether the campaign is registered with T-Mobile.
   */
  isTMobileRegistered?: boolean;

  /**
   * The status of the campaign.
   */
  status?: 'ACCEPTED' | 'REJECTED' | 'DORMANT' | 'success' | 'failed';

  type?:
    | 'TELNYX_EVENT'
    | 'REGISTRATION'
    | 'MNO_REVIEW'
    | 'TELNYX_REVIEW'
    | 'NUMBER_POOL_PROVISIONED'
    | 'NUMBER_POOL_DEPROVISIONED'
    | 'TCR_EVENT'
    | 'VERIFIED';
}

export interface ConferenceCreated {
  /**
   * Identifies the type of resource.
   */
  id?: string;

  /**
   * The type of event being delivered.
   */
  event_type?: 'conference.created';

  payload?: ConferenceCreated.Payload;

  /**
   * Identifies the type of the resource.
   */
  record_type?: 'event';
}

export namespace ConferenceCreated {
  export interface Payload {
    /**
     * Call ID used to issue commands via Call Control API.
     */
    call_control_id?: string;

    /**
     * ID that is unique to the call and can be used to correlate webhook events.
     */
    call_leg_id?: string;

    /**
     * ID that is unique to the call session and can be used to correlate webhook
     * events. Call session is a group of related call legs that logically belong to
     * the same phone call, e.g. an inbound and outbound leg of a transferred call.
     */
    call_session_id?: string;

    /**
     * State received from a command.
     */
    client_state?: string;

    /**
     * Conference ID that the participant joined.
     */
    conference_id?: string;

    /**
     * Call Control App ID (formerly Telnyx connection ID) used in the call.
     */
    connection_id?: string;

    /**
     * ISO 8601 datetime of when the event occurred.
     */
    occurred_at?: string;
  }
}

export interface ConferenceEnded {
  /**
   * Identifies the type of resource.
   */
  id?: string;

  /**
   * The type of event being delivered.
   */
  event_type?: 'conference.ended';

  payload?: ConferenceEnded.Payload;

  /**
   * Identifies the type of the resource.
   */
  record_type?: 'event';
}

export namespace ConferenceEnded {
  export interface Payload {
    /**
     * Call ID used to issue commands via Call Control API.
     */
    call_control_id?: string;

    /**
     * ID that is unique to the call and can be used to correlate webhook events.
     */
    call_leg_id?: string;

    /**
     * ID that is unique to the call session and can be used to correlate webhook
     * events. Call session is a group of related call legs that logically belong to
     * the same phone call, e.g. an inbound and outbound leg of a transferred call.
     */
    call_session_id?: string;

    /**
     * State received from a command.
     */
    client_state?: string;

    /**
     * Conference ID that the participant joined.
     */
    conference_id?: string;

    /**
     * Call Control App ID (formerly Telnyx connection ID) used in the call.
     */
    connection_id?: string;

    /**
     * ISO 8601 datetime of when the event occurred.
     */
    occurred_at?: string;

    /**
     * Reason the conference ended.
     */
    reason?: 'all_left' | 'host_left' | 'time_exceeded';
  }
}

export interface ConferenceFloorChanged {
  /**
   * Identifies the type of resource.
   */
  id?: string;

  /**
   * The type of event being delivered.
   */
  event_type?: 'conference.floor.changed';

  payload?: ConferenceFloorChanged.Payload;

  /**
   * Identifies the type of the resource.
   */
  record_type?: 'event';
}

export namespace ConferenceFloorChanged {
  export interface Payload {
    /**
     * Call Control ID of the new speaker.
     */
    call_control_id?: string;

    /**
     * Call Leg ID of the new speaker.
     */
    call_leg_id?: string;

    /**
     * Call Session ID of the new speaker.
     */
    call_session_id?: string;

    /**
     * State received from a command.
     */
    client_state?: string;

    /**
     * Conference ID that had a speaker change event.
     */
    conference_id?: string;

    /**
     * Call Control App ID (formerly Telnyx connection ID) used in the call.
     */
    connection_id?: string;

    /**
     * ISO 8601 datetime of when the event occurred.
     */
    occurred_at?: string;
  }
}

export interface ConferenceParticipantJoined {
  /**
   * Identifies the type of resource.
   */
  id?: string;

  /**
   * The type of event being delivered.
   */
  event_type?: 'conference.participant.joined';

  /**
   * ISO 8601 datetime of when the event occurred.
   */
  occurred_at?: string;

  payload?: ConferenceParticipantJoined.Payload;

  /**
   * Identifies the type of the resource.
   */
  record_type?: 'event';
}

export namespace ConferenceParticipantJoined {
  export interface Payload {
    /**
     * Call ID used to issue commands via Call Control API.
     */
    call_control_id?: string;

    /**
     * ID that is unique to the call and can be used to correlate webhook events.
     */
    call_leg_id?: string;

    /**
     * ID that is unique to the call session and can be used to correlate webhook
     * events. Call session is a group of related call legs that logically belong to
     * the same phone call, e.g. an inbound and outbound leg of a transferred call.
     */
    call_session_id?: string;

    /**
     * State received from a command.
     */
    client_state?: string;

    /**
     * Conference ID that the participant joined.
     */
    conference_id?: string;

    /**
     * Call Control App ID (formerly Telnyx connection ID) used in the call.
     */
    connection_id?: string;
  }
}

export interface ConferenceParticipantLeft {
  /**
   * Identifies the type of resource.
   */
  id?: string;

  /**
   * The type of event being delivered.
   */
  event_type?: 'conference.participant.left';

  /**
   * ISO 8601 datetime of when the event occurred.
   */
  occurred_at?: string;

  payload?: ConferenceParticipantLeft.Payload;

  /**
   * Identifies the type of the resource.
   */
  record_type?: 'event';
}

export namespace ConferenceParticipantLeft {
  export interface Payload {
    /**
     * Call ID used to issue commands via Call Control API.
     */
    call_control_id?: string;

    /**
     * ID that is unique to the call and can be used to correlate webhook events.
     */
    call_leg_id?: string;

    /**
     * ID that is unique to the call session and can be used to correlate webhook
     * events. Call session is a group of related call legs that logically belong to
     * the same phone call, e.g. an inbound and outbound leg of a transferred call.
     */
    call_session_id?: string;

    /**
     * State received from a command.
     */
    client_state?: string;

    /**
     * Conference ID that the participant joined.
     */
    conference_id?: string;

    /**
     * Call Control App ID (formerly Telnyx connection ID) used in the call.
     */
    connection_id?: string;
  }
}

export interface ConferenceParticipantPlaybackEnded {
  /**
   * Identifies the type of resource.
   */
  id?: string;

  /**
   * The type of event being delivered.
   */
  event_type?: 'conference.participant.playback.ended';

  payload?: ConferenceParticipantPlaybackEnded.Payload;

  /**
   * Identifies the type of the resource.
   */
  record_type?: 'event';
}

export namespace ConferenceParticipantPlaybackEnded {
  export interface Payload {
    /**
     * Participant's call ID used to issue commands via Call Control API.
     */
    call_control_id?: string;

    /**
     * ID that is unique to the call and can be used to correlate webhook events.
     */
    call_leg_id?: string;

    /**
     * ID that is unique to the call session and can be used to correlate webhook
     * events. Call session is a group of related call legs that logically belong to
     * the same phone call, e.g. an inbound and outbound leg of a transferred call.
     */
    call_session_id?: string;

    /**
     * State received from a command.
     */
    client_state?: string;

    /**
     * ID of the conference the text was spoken in.
     */
    conference_id?: string;

    /**
     * Call Control App ID (formerly Telnyx connection ID) used in the call.
     */
    connection_id?: string;

    /**
     * ID that is unique to the call session that started the conference.
     */
    creator_call_session_id?: string;

    /**
     * The name of the audio media file being played back, if media_name has been used
     * to start.
     */
    media_name?: string;

    /**
     * The audio URL being played back, if audio_url has been used to start.
     */
    media_url?: string;

    /**
     * ISO 8601 datetime of when the event occurred.
     */
    occurred_at?: string;
  }
}

export interface ConferenceParticipantPlaybackStarted {
  /**
   * Identifies the type of resource.
   */
  id?: string;

  /**
   * The type of event being delivered.
   */
  event_type?: 'conference.participant.playback.started';

  payload?: ConferenceParticipantPlaybackStarted.Payload;

  /**
   * Identifies the type of the resource.
   */
  record_type?: 'event';
}

export namespace ConferenceParticipantPlaybackStarted {
  export interface Payload {
    /**
     * Participant's call ID used to issue commands via Call Control API.
     */
    call_control_id?: string;

    /**
     * ID that is unique to the call and can be used to correlate webhook events.
     */
    call_leg_id?: string;

    /**
     * ID that is unique to the call session and can be used to correlate webhook
     * events. Call session is a group of related call legs that logically belong to
     * the same phone call, e.g. an inbound and outbound leg of a transferred call.
     */
    call_session_id?: string;

    /**
     * State received from a command.
     */
    client_state?: string;

    /**
     * ID of the conference the text was spoken in.
     */
    conference_id?: string;

    /**
     * Call Control App ID (formerly Telnyx connection ID) used in the call.
     */
    connection_id?: string;

    /**
     * ID that is unique to the call session that started the conference.
     */
    creator_call_session_id?: string;

    /**
     * The name of the audio media file being played back, if media_name has been used
     * to start.
     */
    media_name?: string;

    /**
     * The audio URL being played back, if audio_url has been used to start.
     */
    media_url?: string;

    /**
     * ISO 8601 datetime of when the event occurred.
     */
    occurred_at?: string;
  }
}

export interface ConferenceParticipantSpeakEnded {
  /**
   * Identifies the type of resource.
   */
  id?: string;

  /**
   * The type of event being delivered.
   */
  event_type?: 'conference.participant.speak.ended';

  payload?: ConferenceParticipantSpeakEnded.Payload;

  /**
   * Identifies the type of the resource.
   */
  record_type?: 'event';
}

export namespace ConferenceParticipantSpeakEnded {
  export interface Payload {
    /**
     * Participant's call ID used to issue commands via Call Control API.
     */
    call_control_id?: string;

    /**
     * ID that is unique to the call and can be used to correlate webhook events.
     */
    call_leg_id?: string;

    /**
     * ID that is unique to the call session and can be used to correlate webhook
     * events. Call session is a group of related call legs that logically belong to
     * the same phone call, e.g. an inbound and outbound leg of a transferred call.
     */
    call_session_id?: string;

    /**
     * State received from a command.
     */
    client_state?: string;

    /**
     * ID of the conference the text was spoken in.
     */
    conference_id?: string;

    /**
     * Call Control App ID (formerly Telnyx connection ID) used in the call.
     */
    connection_id?: string;

    /**
     * ID that is unique to the call session that started the conference.
     */
    creator_call_session_id?: string;

    /**
     * ISO 8601 datetime of when the event occurred.
     */
    occurred_at?: string;
  }
}

export interface ConferenceParticipantSpeakStarted {
  /**
   * Identifies the type of resource.
   */
  id?: string;

  /**
   * The type of event being delivered.
   */
  event_type?: 'conference.participant.speak.started';

  payload?: ConferenceParticipantSpeakStarted.Payload;

  /**
   * Identifies the type of the resource.
   */
  record_type?: 'event';
}

export namespace ConferenceParticipantSpeakStarted {
  export interface Payload {
    /**
     * Participant's call ID used to issue commands via Call Control API.
     */
    call_control_id?: string;

    /**
     * ID that is unique to the call and can be used to correlate webhook events.
     */
    call_leg_id?: string;

    /**
     * ID that is unique to the call session and can be used to correlate webhook
     * events. Call session is a group of related call legs that logically belong to
     * the same phone call, e.g. an inbound and outbound leg of a transferred call.
     */
    call_session_id?: string;

    /**
     * State received from a command.
     */
    client_state?: string;

    /**
     * ID of the conference the text was spoken in.
     */
    conference_id?: string;

    /**
     * Call Control App ID (formerly Telnyx connection ID) used in the call.
     */
    connection_id?: string;

    /**
     * ID that is unique to the call session that started the conference.
     */
    creator_call_session_id?: string;

    /**
     * ISO 8601 datetime of when the event occurred.
     */
    occurred_at?: string;
  }
}

export interface ConferencePlaybackEnded {
  /**
   * Identifies the type of resource.
   */
  id?: string;

  /**
   * The type of event being delivered.
   */
  event_type?: 'conference.playback.ended';

  payload?: ConferencePlaybackEnded.Payload;

  /**
   * Identifies the type of the resource.
   */
  record_type?: 'event';
}

export namespace ConferencePlaybackEnded {
  export interface Payload {
    /**
     * ID of the conference the text was spoken in.
     */
    conference_id?: string;

    /**
     * Call Control App ID (formerly Telnyx connection ID) used in the call.
     */
    connection_id?: string;

    /**
     * ID that is unique to the call session that started the conference.
     */
    creator_call_session_id?: string;

    /**
     * The name of the audio media file being played back, if media_name has been used
     * to start.
     */
    media_name?: string;

    /**
     * The audio URL being played back, if audio_url has been used to start.
     */
    media_url?: string;

    /**
     * ISO 8601 datetime of when the event occurred.
     */
    occurred_at?: string;
  }
}

export interface ConferencePlaybackStarted {
  /**
   * Identifies the type of resource.
   */
  id?: string;

  /**
   * The type of event being delivered.
   */
  event_type?: 'conference.playback.started';

  payload?: ConferencePlaybackStarted.Payload;

  /**
   * Identifies the type of the resource.
   */
  record_type?: 'event';
}

export namespace ConferencePlaybackStarted {
  export interface Payload {
    /**
     * ID of the conference the text was spoken in.
     */
    conference_id?: string;

    /**
     * Call Control App ID (formerly Telnyx connection ID) used in the call.
     */
    connection_id?: string;

    /**
     * ID that is unique to the call session that started the conference.
     */
    creator_call_session_id?: string;

    /**
     * The name of the audio media file being played back, if media_name has been used
     * to start.
     */
    media_name?: string;

    /**
     * The audio URL being played back, if audio_url has been used to start.
     */
    media_url?: string;

    /**
     * ISO 8601 datetime of when the event occurred.
     */
    occurred_at?: string;
  }
}

export interface ConferenceRecordingSaved {
  /**
   * Identifies the type of resource.
   */
  id?: string;

  /**
   * The type of event being delivered.
   */
  event_type?: 'conference.recording.saved';

  payload?: ConferenceRecordingSaved.Payload;

  /**
   * Identifies the type of the resource.
   */
  record_type?: 'event';
}

export namespace ConferenceRecordingSaved {
  export interface Payload {
    /**
     * Participant's call ID used to issue commands via Call Control API.
     */
    call_control_id?: string;

    /**
     * ID that is unique to the call session and can be used to correlate webhook
     * events. Call session is a group of related call legs that logically belong to
     * the same phone call, e.g. an inbound and outbound leg of a transferred call.
     */
    call_session_id?: string;

    /**
     * Whether recording was recorded in `single` or `dual` channel.
     */
    channels?: 'single' | 'dual';

    /**
     * State received from a command.
     */
    client_state?: string;

    /**
     * ID of the conference that is being recorded.
     */
    conference_id?: string;

    /**
     * Call Control App ID (formerly Telnyx connection ID) used in the call.
     */
    connection_id?: string;

    /**
     * The audio file format used when storing the call recording. Can be either `mp3`
     * or `wav`.
     */
    format?: 'wav' | 'mp3';

    /**
     * Recording URLs in requested format. The URL is valid for as long as the file
     * exists. For security purposes, this feature is activated on a per request basis.
     * Please contact customer support with your Account ID to request activation.
     */
    public_recording_urls?: Payload.PublicRecordingURLs;

    /**
     * ISO 8601 datetime of when recording ended.
     */
    recording_ended_at?: string;

    /**
     * ID of the conference recording.
     */
    recording_id?: string;

    /**
     * ISO 8601 datetime of when recording started.
     */
    recording_started_at?: string;

    /**
     * Recording URLs in requested format. These URLs are valid for 10 minutes. After
     * 10 minutes, you may retrieve recordings via API using Reports -> Call Recordings
     * documentation, or via Mission Control under Reporting -> Recordings.
     */
    recording_urls?: Payload.RecordingURLs;
  }

  export namespace Payload {
    /**
     * Recording URLs in requested format. The URL is valid for as long as the file
     * exists. For security purposes, this feature is activated on a per request basis.
     * Please contact customer support with your Account ID to request activation.
     */
    export interface PublicRecordingURLs {
      /**
       * Recording URL in requested `mp3` format.
       */
      mp3?: string | null;

      /**
       * Recording URL in requested `wav` format.
       */
      wav?: string | null;
    }

    /**
     * Recording URLs in requested format. These URLs are valid for 10 minutes. After
     * 10 minutes, you may retrieve recordings via API using Reports -> Call Recordings
     * documentation, or via Mission Control under Reporting -> Recordings.
     */
    export interface RecordingURLs {
      /**
       * Recording URL in requested `mp3` format.
       */
      mp3?: string | null;

      /**
       * Recording URL in requested `wav` format.
       */
      wav?: string | null;
    }
  }
}

export interface ConferenceSpeakEnded {
  /**
   * Identifies the type of resource.
   */
  id?: string;

  /**
   * The type of event being delivered.
   */
  event_type?: 'conference.speak.ended';

  payload?: ConferenceSpeakEnded.Payload;

  /**
   * Identifies the type of the resource.
   */
  record_type?: 'event';
}

export namespace ConferenceSpeakEnded {
  export interface Payload {
    /**
     * ID of the conference the text was spoken in.
     */
    conference_id?: string;

    /**
     * Call Control App ID (formerly Telnyx connection ID) used in the call.
     */
    connection_id?: string;

    /**
     * ID that is unique to the call session that started the conference.
     */
    creator_call_session_id?: string;

    /**
     * ISO 8601 datetime of when the event occurred.
     */
    occurred_at?: string;
  }
}

export interface ConferenceSpeakStarted {
  /**
   * Identifies the type of resource.
   */
  id?: string;

  /**
   * The type of event being delivered.
   */
  event_type?: 'conference.speak.started';

  payload?: ConferenceSpeakStarted.Payload;

  /**
   * Identifies the type of the resource.
   */
  record_type?: 'event';
}

export namespace ConferenceSpeakStarted {
  export interface Payload {
    /**
     * ID of the conference the text was spoken in.
     */
    conference_id?: string;

    /**
     * Call Control App ID (formerly Telnyx connection ID) used in the call.
     */
    connection_id?: string;

    /**
     * ID that is unique to the call session that started the conference.
     */
    creator_call_session_id?: string;

    /**
     * ISO 8601 datetime of when the event occurred.
     */
    occurred_at?: string;
  }
}

export interface FaxDelivered {
  data?: FaxDelivered.Data;

  /**
   * Metadata about the webhook delivery.
   */
  meta?: FaxDelivered.Meta;
}

export namespace FaxDelivered {
  export interface Data {
    /**
     * Identifies the type of resource.
     */
    id?: string;

    /**
     * The type of event being delivered.
     */
    event_type?: 'fax.delivered';

    /**
     * ISO 8601 datetime of when the event occurred.
     */
    occurred_at?: string;

    payload?: Data.Payload;

    /**
     * Identifies the type of the resource.
     */
    record_type?: 'event';
  }

  export namespace Data {
    export interface Payload {
      /**
       * The duration of the call in seconds.
       */
      call_duration_secs?: number;

      /**
       * State received from a command.
       */
      client_state?: string;

      /**
       * The ID of the connection used to send the fax.
       */
      connection_id?: string;

      /**
       * The direction of the fax.
       */
      direction?: 'inbound' | 'outbound';

      /**
       * Identifies the fax.
       */
      fax_id?: string;

      /**
       * The phone number, in E.164 format, the fax will be sent from.
       */
      from?: string;

      /**
       * The media_name used for the fax's media. Must point to a file previously
       * uploaded to api.telnyx.com/v2/media by the same user/organization. Supported
       * formats: PDF, TIFF, JPEG, PNG, DOC, DOCX, RTF, and TXT. media_name and
       * media_url/contents can't be submitted together.
       */
      media_name?: string;

      /**
       * The original URL to the PDF used for the fax's media. If media_name was
       * supplied, this is omitted
       */
      original_media_url?: string;

      /**
       * Number of transferred pages
       */
      page_count?: number;

      /**
       * The status of the fax.
       */
      status?: 'delivered';

      /**
       * The phone number, in E.164 format, the fax will be sent to or SIP URI
       */
      to?: string;

      /**
       * Identifier of the user to whom the fax belongs
       */
      user_id?: string;
    }
  }

  /**
   * Metadata about the webhook delivery.
   */
  export interface Meta {
    /**
     * The delivery attempt number.
     */
    attempt?: number;

    /**
     * The URL the webhook was delivered to.
     */
    delivered_to?: string;
  }
}

export interface FaxFailed {
  data?: FaxFailed.Data;

  /**
   * Metadata about the webhook delivery.
   */
  meta?: FaxFailed.Meta;
}

export namespace FaxFailed {
  export interface Data {
    /**
     * Identifies the type of resource.
     */
    id?: string;

    /**
     * The type of event being delivered.
     */
    event_type?: 'fax.failed';

    /**
     * ISO 8601 datetime of when the event occurred.
     */
    occurred_at?: string;

    payload?: Data.Payload;

    /**
     * Identifies the type of the resource.
     */
    record_type?: 'event';
  }

  export namespace Data {
    export interface Payload {
      /**
       * State received from a command.
       */
      client_state?: string;

      /**
       * The ID of the connection used to send the fax.
       */
      connection_id?: string;

      /**
       * The direction of the fax.
       */
      direction?: 'inbound' | 'outbound';

      /**
       * Customer-facing cause of the fax failure. Mapped from the more granular
       * `internal_failure_reason`. For the possible values, see
       * [Possible failure reasons](https://developers.telnyx.com/docs/programmable-fax/send-a-fax-api#possible-failure-reasons).
       */
      failure_reason?: string;

      /**
       * Identifies the fax.
       */
      fax_id?: string;

      /**
       * The phone number, in E.164 format, the fax will be sent from.
       */
      from?: string;

      /**
       * Internal, more granular cause of the fax failure. Useful for deeper debugging
       * beyond the customer-facing `failure_reason`.
       */
      internal_failure_reason?: string;

      /**
       * The media_name used for the fax's media. Must point to a file previously
       * uploaded to api.telnyx.com/v2/media by the same user/organization. Supported
       * formats: PDF, TIFF, JPEG, PNG, DOC, DOCX, RTF, and TXT. media_name and
       * media_url/contents can't be submitted together.
       */
      media_name?: string;

      /**
       * The original URL to the PDF used for the fax's media. If media_name was
       * supplied, this is omitted
       */
      original_media_url?: string;

      /**
       * The status of the fax.
       */
      status?: 'failed';

      /**
       * The phone number, in E.164 format, the fax will be sent to or SIP URI
       */
      to?: string;

      /**
       * Identifier of the user to whom the fax belongs
       */
      user_id?: string;
    }
  }

  /**
   * Metadata about the webhook delivery.
   */
  export interface Meta {
    /**
     * The delivery attempt number.
     */
    attempt?: number;

    /**
     * The URL the webhook was delivered to.
     */
    delivered_to?: string;
  }
}

export interface FaxMediaProcessed {
  data?: FaxMediaProcessed.Data;

  /**
   * Metadata about the webhook delivery.
   */
  meta?: FaxMediaProcessed.Meta;
}

export namespace FaxMediaProcessed {
  export interface Data {
    /**
     * Identifies the type of resource.
     */
    id?: string;

    /**
     * The type of event being delivered.
     */
    event_type?: 'fax.media.processed';

    /**
     * ISO 8601 datetime of when the event occurred.
     */
    occurred_at?: string;

    payload?: Data.Payload;

    /**
     * Identifies the type of the resource.
     */
    record_type?: 'event';
  }

  export namespace Data {
    export interface Payload {
      /**
       * State received from a command.
       */
      client_state?: string;

      /**
       * The ID of the connection used to send the fax.
       */
      connection_id?: string;

      /**
       * The direction of the fax.
       */
      direction?: 'inbound' | 'outbound';

      /**
       * Identifies the fax.
       */
      fax_id?: string;

      /**
       * The phone number, in E.164 format, the fax will be sent from.
       */
      from?: string;

      /**
       * The media_name used for the fax's media. Must point to a file previously
       * uploaded to api.telnyx.com/v2/media by the same user/organization. Supported
       * formats: PDF, TIFF, JPEG, PNG, DOC, DOCX, RTF, and TXT. media_name and
       * media_url/contents can't be submitted together.
       */
      media_name?: string;

      /**
       * The original URL to the PDF used for the fax's media. If media_name was
       * supplied, this is omitted
       */
      original_media_url?: string;

      /**
       * The status of the fax.
       */
      status?: 'media.processed';

      /**
       * The phone number, in E.164 format, the fax will be sent to or SIP URI
       */
      to?: string;

      /**
       * Identifier of the user to whom the fax belongs
       */
      user_id?: string;
    }
  }

  /**
   * Metadata about the webhook delivery.
   */
  export interface Meta {
    /**
     * The delivery attempt number.
     */
    attempt?: number;

    /**
     * The URL the webhook was delivered to.
     */
    delivered_to?: string;
  }
}

export interface FaxQueued {
  data?: FaxQueued.Data;

  /**
   * Metadata about the webhook delivery.
   */
  meta?: FaxQueued.Meta;
}

export namespace FaxQueued {
  export interface Data {
    /**
     * Identifies the type of resource.
     */
    id?: string;

    /**
     * The type of event being delivered.
     */
    event_type?: 'fax.queued';

    /**
     * ISO 8601 datetime of when the event occurred.
     */
    occurred_at?: string;

    payload?: Data.Payload;

    /**
     * Identifies the type of the resource.
     */
    record_type?: 'event';
  }

  export namespace Data {
    export interface Payload {
      /**
       * State received from a command.
       */
      client_state?: string;

      /**
       * The ID of the connection used to send the fax.
       */
      connection_id?: string;

      /**
       * The direction of the fax.
       */
      direction?: 'inbound' | 'outbound';

      /**
       * Identifies the fax.
       */
      fax_id?: string;

      /**
       * The phone number, in E.164 format, the fax will be sent from.
       */
      from?: string;

      /**
       * The media_name used for the fax's media. Must point to a file previously
       * uploaded to api.telnyx.com/v2/media by the same user/organization. Supported
       * formats: PDF, TIFF, JPEG, PNG, DOC, DOCX, RTF, and TXT. media_name and
       * media_url/contents can't be submitted together.
       */
      media_name?: string;

      /**
       * The original URL to the PDF used for the fax's media. If media_name was
       * supplied, this is omitted
       */
      original_media_url?: string;

      /**
       * The status of the fax.
       */
      status?: 'queued';

      /**
       * The phone number, in E.164 format, the fax will be sent to or SIP URI
       */
      to?: string;

      /**
       * Identifier of the user to whom the fax belongs
       */
      user_id?: string;
    }
  }

  /**
   * Metadata about the webhook delivery.
   */
  export interface Meta {
    /**
     * The delivery attempt number.
     */
    attempt?: number;

    /**
     * The URL the webhook was delivered to.
     */
    delivered_to?: string;
  }
}

export interface FaxSendingStarted {
  data?: FaxSendingStarted.Data;

  /**
   * Metadata about the webhook delivery.
   */
  meta?: FaxSendingStarted.Meta;
}

export namespace FaxSendingStarted {
  export interface Data {
    /**
     * Identifies the type of resource.
     */
    id?: string;

    /**
     * The type of event being delivered.
     */
    event_type?: 'fax.sending.started';

    /**
     * ISO 8601 datetime of when the event occurred.
     */
    occurred_at?: string;

    payload?: Data.Payload;

    /**
     * Identifies the type of the resource.
     */
    record_type?: 'event';
  }

  export namespace Data {
    export interface Payload {
      /**
       * State received from a command.
       */
      client_state?: string;

      /**
       * The ID of the connection used to send the fax.
       */
      connection_id?: string;

      /**
       * The direction of the fax.
       */
      direction?: 'inbound' | 'outbound';

      /**
       * Identifies the fax.
       */
      fax_id?: string;

      /**
       * The phone number, in E.164 format, the fax will be sent from.
       */
      from?: string;

      /**
       * The media_name used for the fax's media. Must point to a file previously
       * uploaded to api.telnyx.com/v2/media by the same user/organization. Supported
       * formats: PDF, TIFF, JPEG, PNG, DOC, DOCX, RTF, and TXT. media_name and
       * media_url/contents can't be submitted together.
       */
      media_name?: string;

      /**
       * The original URL to the PDF used for the fax's media. If media_name was
       * supplied, this is omitted
       */
      original_media_url?: string;

      /**
       * The status of the fax.
       */
      status?: 'sending';

      /**
       * The phone number, in E.164 format, the fax will be sent to or SIP URI
       */
      to?: string;

      /**
       * Identifier of the user to whom the fax belongs
       */
      user_id?: string;
    }
  }

  /**
   * Metadata about the webhook delivery.
   */
  export interface Meta {
    /**
     * The delivery attempt number.
     */
    attempt?: number;

    /**
     * The URL the webhook was delivered to.
     */
    delivered_to?: string;
  }
}

export interface InboundMessage extends Omit<ThreadsAPI.ThreadMessage, 'direction' | 'status'> {
  direction?: 'inbound';

  status?: 'received';
}

export interface InboundSipHeader {
  /**
   * The name of the header received from the SIP INVITE.
   */
  name: 'User-to-User' | 'Diversion';

  /**
   * The value of the header.
   */
  value: string;
}

export interface MessagingInboundMessage {
  /**
   * Identifies the type of resource.
   */
  id?: string;

  /**
   * The type of event being delivered.
   */
  event_type?: 'message.received';

  /**
   * ISO 8601 formatted date indicating when the resource was created.
   */
  occurred_at?: string;

  payload?: MessagesAPI.MessagingInboundMessagePayload;

  /**
   * Identifies the type of the resource.
   */
  record_type?: 'event';
}

export interface NumberOrderStatusUpdate {
  data: NumberOrderStatusUpdate.Data;

  meta: NumberOrderStatusUpdate.Meta;
}

export namespace NumberOrderStatusUpdate {
  export interface Data {
    /**
     * Unique identifier for the event
     */
    id: string;

    /**
     * The type of event being sent
     */
    event_type: 'number_order.complete';

    /**
     * ISO 8601 timestamp of when the event occurred
     */
    occurred_at: string;

    /**
     * Number order data delivered in a webhook. Server-generated fields are valid in
     * this outbound webhook request.
     */
    payload: Data.Payload;

    /**
     * Type of record
     */
    record_type: string;
  }

  export namespace Data {
    /**
     * Number order data delivered in a webhook. Server-generated fields are valid in
     * this outbound webhook request.
     */
    export interface Payload {
      id?: string;

      /**
       * Identifies the messaging profile associated with the phone number.
       */
      billing_group_id?: string;

      /**
       * Identifies the connection associated with this phone number.
       */
      connection_id?: string;

      /**
       * An ISO 8901 datetime string denoting when the number order was created.
       */
      created_at?: string;

      /**
       * A customer reference string for customer look ups.
       */
      customer_reference?: string;

      /**
       * Identifies the messaging profile associated with the phone number.
       */
      messaging_profile_id?: string;

      phone_numbers?: Array<Payload.PhoneNumber>;

      /**
       * The count of phone numbers in the number order.
       */
      phone_numbers_count?: number;

      record_type?: string;

      /**
       * True if all requirements are met for every phone number, false otherwise.
       */
      requirements_met?: boolean;

      /**
       * The status of the order.
       */
      status?: 'pending' | 'success' | 'failure';

      sub_number_orders_ids?: Array<string>;

      /**
       * An ISO 8901 datetime string for when the number order was updated.
       */
      updated_at?: string;
    }

    export namespace Payload {
      /**
       * The unique phone numbers given as arguments in the job creation.
       */
      export interface PhoneNumber {
        id?: string;

        bundle_id?: string;

        /**
         * Country code of the phone number
         */
        country_code?: string;

        /**
         * The ISO 3166-1 alpha-2 country code of the phone number.
         */
        country_iso_alpha2?: string;

        phone_number?: string;

        /**
         * Phone number type
         */
        phone_number_type?: 'local' | 'mobile' | 'national' | 'shared_cost' | 'toll_free';

        record_type?: string;

        regulatory_requirements?: Array<PhoneNumber.RegulatoryRequirement>;

        /**
         * True if all requirements are met for a phone number, false otherwise.
         */
        requirements_met?: boolean;

        /**
         * Status of document requirements (if applicable)
         */
        requirements_status?:
          | 'pending'
          | 'approved'
          | 'cancelled'
          | 'deleted'
          | 'requirement-info-exception'
          | 'requirement-info-pending'
          | 'requirement-info-under-review';

        /**
         * The status of the phone number in the order.
         */
        status?: 'pending' | 'success' | 'failure';
      }

      export namespace PhoneNumber {
        /**
         * Regulatory requirement data delivered in a number order webhook.
         */
        export interface RegulatoryRequirement {
          field_type?: 'textual' | 'datetime' | 'address' | 'document';

          /**
           * The value of the requirement, this could be an id to a resource or a string
           * value.
           */
          field_value?: string;

          record_type?: string;

          /**
           * Unique id for a requirement.
           */
          requirement_id?: string;
        }
      }
    }
  }

  export interface Meta {
    /**
     * Webhook delivery attempt number
     */
    attempt: number;

    /**
     * URL where the webhook was delivered
     */
    delivered_to: string;
  }
}

export interface OutboundMessage {
  /**
   * Identifies the type of resource.
   */
  id?: string;

  /**
   * The type of event being delivered.
   */
  event_type?: 'message.sent' | 'message.finalized' | 'message.read';

  /**
   * ISO 8601 formatted date indicating when the resource was created.
   */
  occurred_at?: string;

  payload?: MessagesAPI.OutboundMessagePayload;

  /**
   * Identifies the type of the resource.
   */
  record_type?: 'event';
}

export interface ReplacedLinkClick {
  /**
   * The message ID associated with the clicked link.
   */
  message_id?: string;

  /**
   * Identifies the type of the resource.
   */
  record_type?: string;

  /**
   * ISO 8601 formatted date indicating when the message request was received.
   */
  time_clicked?: string;

  /**
   * Sending address (+E.164 formatted phone number, alphanumeric sender ID, or short
   * code).
   */
  to?: string;

  /**
   * The original link that was sent in the message.
   */
  url?: string;
}

export interface Transcription {
  /**
   * Identifies the type of resource.
   */
  id?: string;

  /**
   * The type of event being delivered.
   */
  event_type?: 'call.transcription';

  /**
   * ISO 8601 datetime of when the event occurred.
   */
  occurred_at?: string;

  payload?: Transcription.Payload;

  /**
   * Identifies the type of the resource.
   */
  record_type?: 'event';
}

export namespace Transcription {
  export interface Payload {
    /**
     * Unique identifier and token for controlling the call.
     */
    call_control_id?: string;

    /**
     * ID that is unique to the call and can be used to correlate webhook events.
     */
    call_leg_id?: string;

    /**
     * ID that is unique to the call session and can be used to correlate webhook
     * events. Call session is a group of related call legs that logically belong to
     * the same phone call, e.g. an inbound and outbound leg of a transferred call.
     */
    call_session_id?: string;

    /**
     * Use this field to add state to every subsequent webhook. It must be a valid
     * Base-64 encoded string.
     */
    client_state?: string;

    /**
     * Call Control App ID (formerly Telnyx connection ID) used in the call.
     */
    connection_id?: string;

    transcription_data?: Payload.TranscriptionData;
  }

  export namespace Payload {
    export interface TranscriptionData {
      /**
       * Speech recognition confidence level. `cohere/ar-stt` returns `null` here rather
       * than omitting the field.
       */
      confidence?: number | null;

      /**
       * When false, it means that this is an interim result.
       */
      is_final?: boolean;

      /**
       * Recognized text.
       */
      transcript?: string;

      /**
       * Indicates which leg of the call has been transcribed. This is only available
       * when `transcription_engine` is set to `B`.
       */
      transcription_track?: 'inbound' | 'outbound';
    }
  }
}

export interface WhatsappAccountUpdate {
  data: WhatsappAccountUpdate.Data;
}

export namespace WhatsappAccountUpdate {
  export interface Data {
    id: string;

    event_type: 'whatsapp.account.update';

    occurred_at: string;

    payload: Data.Payload;

    record_type: 'event';
  }

  export namespace Data {
    export interface Payload {
      /**
       * Account event reported by Meta. Coexistence lifecycle values include
       * `ACCOUNT_OFFBOARDED`, `ACCOUNT_RECONNECTED`, and `PARTNER_REMOVED`. Preserve
       * unknown values for forward compatibility.
       */
      event: string;

      record_type: 'whatsapp_account';

      /**
       * Meta WhatsApp Business Account identifier.
       */
      waba_id: string;
    }
  }
}

export interface WhatsappMessageEcho {
  data: WhatsappMessageEcho.Data;
}

export namespace WhatsappMessageEcho {
  export interface Data {
    id: string;

    event_type: 'message.echo';

    occurred_at: string;

    payload: Data.Payload;

    record_type: 'event';
  }

  export namespace Data {
    export interface Payload {
      /**
       * Telnyx identifier for the mirrored message.
       */
      id: string;

      /**
       * Mirrored WhatsApp message content. The content property matches the value of
       * `type`.
       */
      body: Payload.Body;

      /**
       * No charge is created for a Business app message echo.
       */
      cost: Payload.Cost;

      /**
       * Indicates that the business sent the message to the WhatsApp user.
       */
      direction: 'outbound';

      errors: Array<MessagesAPI.MessagingError0b38e7044b>;

      from: Payload.From;

      messaging_profile_id: string;

      organization_id: string;

      /**
       * Identifies the WhatsApp Business app as the source of the message.
       */
      origin: 'whatsapp_business_app';

      record_type: 'message';

      /**
       * WhatsApp user who received the Business app message.
       */
      to: string;

      type: 'WHATSAPP';

      received_at?: string;

      tags?: Array<string>;

      webhook_failover_url?: string | null;

      webhook_url?: string | null;
    }

    export namespace Payload {
      /**
       * Mirrored WhatsApp message content. The content property matches the value of
       * `type`.
       */
      export interface Body {
        /**
         * Telnyx identifier for the mirrored message.
         */
        id: string;

        /**
         * Meta WhatsApp message identifier, also known as a wamid.
         */
        foreign_id: string;

        /**
         * Unix timestamp supplied by Meta.
         */
        timestamp: string;

        /**
         * WhatsApp message content type.
         */
        type: string;

        /**
         * WhatsApp user who received the message.
         */
        from?: string;

        /**
         * Opaque recipient identifier when Meta does not supply a phone number.
         */
        from_user_id?: string;

        [k: string]: unknown;
      }

      /**
       * No charge is created for a Business app message echo.
       */
      export interface Cost {
        amount?: string | null;

        currency?: string | null;
      }

      export interface From {
        /**
         * Coexistence-enabled business phone number in E.164 format.
         */
        phone_number: string;

        carrier?: string;

        line_type?: string;
      }
    }
  }
}

export interface CallAIGatherEndedWebhookEvent {
  data?: CallAIGatherEnded;
}

export interface CallAIGatherMessageHistoryUpdatedWebhookEvent {
  data?: CallAIGatherMessageHistoryUpdated;
}

export interface CallAIGatherPartialResultsWebhookEvent {
  data?: CallAIGatherPartialResults;
}

export interface ArtifactCompletedWebhookEvent {
  /**
   * Unique event id; deduplicate deliveries on it.
   */
  id: string;

  /**
   * Completed artifact, including its generated content.
   */
  data: ArtifactCompletedWebhookEvent.Data;

  /**
   * Event type.
   */
  event: 'artifact.completed';

  /**
   * When the event occurred.
   */
  occurred_at: string;

  /**
   * Envelope version.
   */
  version: string;
}

export namespace ArtifactCompletedWebhookEvent {
  /**
   * Completed artifact, including its generated content.
   */
  export interface Data {
    /**
     * Id of the completed artifact.
     */
    artifact_id: string;

    /**
     * Generated artifact content.
     */
    content: Data.Content;

    /**
     * Model that generated the artifact.
     */
    model_provenance: Data.ModelProvenance;

    /**
     * The prompt that produced this artifact, or null for a named type. Non-null only
     * when `type` is `custom`; the five named types always return `null`.
     */
    prompt: string | null;

    /**
     * The meeting session this event belongs to.
     */
    session_id: string;

    /**
     * Type of the completed artifact.
     */
    type: 'summary' | 'action_items' | 'decisions' | 'topics' | 'open_questions' | 'custom';
  }

  export namespace Data {
    /**
     * Generated artifact content.
     */
    export interface Content {
      /**
       * Generated artifact text.
       */
      text: string;
    }

    /**
     * Model that generated the artifact.
     */
    export interface ModelProvenance {
      model: string;

      provider: string;
    }
  }
}

export interface ArtifactFailedWebhookEvent {
  /**
   * Unique event id; deduplicate deliveries on it.
   */
  id: string;

  /**
   * Failed artifact reference and reason.
   */
  data: ArtifactFailedWebhookEvent.Data;

  /**
   * Event type.
   */
  event: 'artifact.failed';

  /**
   * When the event occurred.
   */
  occurred_at: string;

  /**
   * Envelope version.
   */
  version: string;
}

export namespace ArtifactFailedWebhookEvent {
  /**
   * Failed artifact reference and reason.
   */
  export interface Data {
    /**
     * Id of the failed artifact.
     */
    artifact_id: string;

    /**
     * The meeting session this event belongs to.
     */
    session_id: string;

    /**
     * Type of the failed artifact.
     */
    type: 'summary' | 'action_items' | 'decisions' | 'topics' | 'open_questions' | 'custom';
  }
}

export interface CallAnalyzedWebhookEvent {
  data?: CallAnalyzedWebhookEvent.Data;
}

export namespace CallAnalyzedWebhookEvent {
  export interface Data {
    /**
     * Unique identifier for the event.
     */
    id?: string;

    /**
     * The type of event being delivered.
     */
    event_type?: 'call.analyzed';

    /**
     * ISO 8601 datetime of when the event occurred.
     */
    occurred_at?: string;

    payload?: Data.Payload;

    /**
     * Identifies the type of the resource.
     */
    record_type?: 'event';
  }

  export namespace Data {
    export interface Payload {
      /**
       * Unique identifier of the assistant involved in the call.
       */
      assistant_id?: string;

      /**
       * Call ID used to issue commands via Call Control API.
       */
      call_control_id?: string;

      /**
       * ID that is unique to the call leg.
       */
      call_leg_id?: string;

      /**
       * ID that is unique to the call session (group of related call legs).
       */
      call_session_id?: string;

      /**
       * Base64-encoded state received from a command.
       */
      client_state?: string;

      /**
       * Call Control App ID (formerly Telnyx connection ID) used in the call.
       */
      connection_id?: string;

      /**
       * ID unique to the conversation generated for the call.
       */
      conversation_id?: string;

      /**
       * The conversation's generated insights, when insight generation was enabled for
       * the assistant and has completed. Each entry carries a `status` and the generated
       * `conversation_insights` results. An empty array when the conversation has no
       * generated insights; null when insight data could not be retrieved.
       */
      conversation_insights?: Array<Payload.ConversationInsight> | null;

      /**
       * The session's cost breakdown from Session Analysis, covering every product
       * billed on the call: the AI Voice Assistant engine minutes
       * (`ai-voice-assistant`), LLM inference tokens (`inference`), and call-control,
       * SIP trunking, and recording lines. If cost data could not be retrieved after
       * retries, this field carries the placeholder string `No cost data available.`
       * instead of an object.
       */
      cost?: Payload.CallCostBreakdown | string;

      /**
       * Duration of the conversation in seconds.
       */
      duration_sec?: number;

      /**
       * The caller's number or identifier.
       */
      from?: string;

      /**
       * The large language model used during the conversation.
       */
      llm_model?: string;

      /**
       * Reason the conversation ended.
       */
      reason?: string | null;

      /**
       * Recordings created for the call. An empty array when the call had no recordings;
       * null when recording data could not be retrieved.
       */
      recordings?: Array<Payload.Recording> | null;

      /**
       * The speech-to-text model used in the conversation.
       */
      stt_model?: string;

      /**
       * The callee's number or SIP address.
       */
      to?: string;

      /**
       * The model ID used for text-to-speech synthesis.
       */
      tts_model_id?: string;

      /**
       * The text-to-speech provider used in the call.
       */
      tts_provider?: string;

      /**
       * Voice ID used for TTS.
       */
      tts_voice_id?: string;
    }

    export namespace Payload {
      export interface ConversationInsight {
        /**
         * Generated insight results.
         */
        conversation_insights?: Array<ConversationInsight.ConversationInsight> | null;

        /**
         * Status of insight generation for this entry.
         */
        status?: string;
      }

      export namespace ConversationInsight {
        export interface ConversationInsight {
          /**
           * Identifier of the insight template the result was generated from.
           */
          insight_id?: string;

          /**
           * The generated insight result.
           */
          result?: string;
        }
      }

      /**
       * The itemized cost of the call.
       */
      export interface CallCostBreakdown {
        /**
         * Cost lines grouped by product.
         */
        breakdown?: Array<CallCostBreakdown.Breakdown>;

        /**
         * The currency of the cost amounts.
         */
        currency?: string;

        /**
         * The total cost of the call, summed across every product in the breakdown.
         */
        total?: string;
      }

      export namespace CallCostBreakdown {
        export interface Breakdown {
          /**
           * Total cost for this product across the call, in the currency given by
           * `cost.currency`.
           */
          cost?: string;

          /**
           * The Telnyx product the cost line belongs to (for example `ai-voice-assistant`,
           * `inference`, `callcontrol-cdrs`, `siptrunking-cdrs`, `recording-cdrs`).
           */
          product?: string;
        }
      }

      export interface Recording {
        /**
         * Unique identifier of the recording.
         */
        id?: string;

        /**
         * The recording channel configuration.
         */
        channels?: string;

        /**
         * Download URL per format. URLs are pre-signed and expire.
         */
        download_urls?: Recording.DownloadURLs;

        /**
         * ISO 8601 datetime of when the recording ended.
         */
        end_time?: string;

        /**
         * The recording file format.
         */
        format?: string;

        /**
         * ISO 8601 datetime of when the recording started.
         */
        start_time?: string;
      }

      export namespace Recording {
        /**
         * Download URL per format. URLs are pre-signed and expire.
         */
        export interface DownloadURLs {
          /**
           * Pre-signed URL for the mp3 recording file.
           */
          mp3?: string;

          /**
           * Pre-signed URL for the wav recording file.
           */
          wav?: string;
        }
      }
    }
  }
}

export interface CallAnsweredWebhookEvent {
  data?: CallAnswered;
}

export interface CallBridgedWebhookEvent {
  data?: CallBridged;
}

export interface CallConversationCreatedWebhookEvent {
  /**
   * A conversation has been created for the call. Use the conversation ID to
   * correlate subsequent conversation events.
   */
  data?: CallConversationCreatedWebhookEvent.Data;
}

export namespace CallConversationCreatedWebhookEvent {
  /**
   * A conversation has been created for the call. Use the conversation ID to
   * correlate subsequent conversation events.
   */
  export interface Data {
    /**
     * Unique identifier for the event.
     */
    id?: string;

    /**
     * Timestamp when the event was created in the system.
     */
    created_at?: string;

    /**
     * The type of event being delivered.
     */
    event_type?: 'call.conversation.created';

    /**
     * ISO 8601 datetime of when the event occurred.
     */
    occurred_at?: string;

    payload?: Data.Payload;

    /**
     * Identifies the type of the resource.
     */
    record_type?: 'event';
  }

  export namespace Data {
    export interface Payload {
      /**
       * Call ID used to issue commands via Call Control API.
       */
      call_control_id?: string;

      /**
       * ID that is unique to the call leg.
       */
      call_leg_id?: string;

      /**
       * ID that is unique to the call session (group of related call legs).
       */
      call_session_id?: string;

      /**
       * The type of calling party connection.
       */
      calling_party_type?: 'pstn' | 'sip';

      /**
       * Base64-encoded state received from a command.
       */
      client_state?: string;

      /**
       * Call Control App ID (formerly Telnyx connection ID) used in the call.
       */
      connection_id?: string;

      /**
       * Unique identifier of the conversation created for this call.
       */
      conversation_id?: string;

      /**
       * The caller's number or identifier.
       */
      from?: string;

      /**
       * The callee's number or SIP address.
       */
      to?: string;
    }
  }
}

export interface CallConversationEndedWebhookEvent {
  data?: CallConversationEnded;
}

export interface CallConversationInsightsGeneratedWebhookEvent {
  data?: CallConversationInsightsGenerated;
}

export interface CallConversationMessagesAddedWebhookEvent {
  /**
   * Sent once per conversation turn with the messages added since the previous one,
   * when the AI assistant has `telephony_settings.send_conversation_message_events`
   * enabled. A lighter alternative to `call.ai_gather.message_history_updated`,
   * which carries the full history each time.
   */
  data?: CallConversationMessagesAddedWebhookEvent.Data;
}

export namespace CallConversationMessagesAddedWebhookEvent {
  /**
   * Sent once per conversation turn with the messages added since the previous one,
   * when the AI assistant has `telephony_settings.send_conversation_message_events`
   * enabled. A lighter alternative to `call.ai_gather.message_history_updated`,
   * which carries the full history each time.
   */
  export interface Data {
    /**
     * Identifies the type of resource.
     */
    id?: string;

    /**
     * The type of event being delivered.
     */
    event_type?: 'call.conversation.messages_added';

    /**
     * ISO 8601 datetime of when the event occurred.
     */
    occurred_at?: string;

    payload?: Data.Payload;

    /**
     * Identifies the type of the resource.
     */
    record_type?: 'event';
  }

  export namespace Data {
    export interface Payload {
      /**
       * Call ID used to issue commands via Call Control API.
       */
      call_control_id?: string;

      /**
       * ID that is unique to the call and can be used to correlate webhook events.
       */
      call_leg_id?: string;

      /**
       * ID that is unique to the call session and can be used to correlate webhook
       * events. Call session is a group of related call legs that logically belong to
       * the same phone call, e.g. an inbound and outbound leg of a transferred call.
       */
      call_session_id?: string;

      /**
       * State received from a command.
       */
      client_state?: string;

      /**
       * Telnyx connection ID used in the call.
       */
      connection_id?: string;

      /**
       * ID of the AI assistant conversation. The same ID is sent in
       * `call.conversation.created` and `call.conversation.ended`.
       */
      conversation_id?: string;

      /**
       * Number or SIP URI placing the call.
       */
      from?: string;

      /**
       * The messages added to the conversation since the previous
       * `call.conversation.messages_added` webhook, in order. The webhook is only sent
       * when data retention is enabled for the assistant.
       */
      messages?: Array<Payload.Message>;

      /**
       * Destination number or SIP URI of the call.
       */
      to?: string;
    }

    export namespace Payload {
      export interface Message {
        /**
         * The text of the message. Absent on an assistant message that only calls tools.
         */
        content?: string;

        /**
         * Per-message details such as the speech-to-text model or latency measurements.
         * Informational: its keys are not a stable contract.
         */
        metadata?: { [key: string]: unknown };

        /**
         * The author of the message.
         */
        role?: 'user' | 'assistant' | 'tool';

        /**
         * The `id` of the tool call this message answers. Only present on `tool` messages.
         */
        tool_call_id?: string;

        /**
         * Tools the assistant called. Only present on `assistant` messages that call
         * tools.
         */
        tool_calls?: Array<Message.ToolCall>;
      }

      export namespace Message {
        export interface ToolCall {
          /**
           * Identifier of the tool call, referenced by the matching tool result's
           * `tool_call_id`.
           */
          id?: string;

          function?: ToolCall.Function;

          /**
           * The type of tool call.
           */
          type?: 'function';
        }

        export namespace ToolCall {
          export interface Function {
            /**
             * The arguments passed to the tool, as a JSON-encoded string.
             */
            arguments?: string;

            /**
             * The name of the tool that was called.
             */
            name?: string;
          }
        }
      }
    }
  }
}

export interface CallConversationStartFailedWebhookEvent {
  /**
   * The AI assistant requested for the call could not be started, so no conversation
   * was created. No `call.conversation.created` or `call.conversation.ended` is sent
   * for this attempt.
   */
  data?: CallConversationStartFailedWebhookEvent.Data;
}

export namespace CallConversationStartFailedWebhookEvent {
  /**
   * The AI assistant requested for the call could not be started, so no conversation
   * was created. No `call.conversation.created` or `call.conversation.ended` is sent
   * for this attempt.
   */
  export interface Data {
    /**
     * Unique identifier for the event.
     */
    id?: string;

    /**
     * Timestamp when the event was created in the system.
     */
    created_at?: string;

    /**
     * The type of event being delivered.
     */
    event_type?: 'call.conversation.start_failed';

    /**
     * ISO 8601 datetime of when the event occurred.
     */
    occurred_at?: string;

    payload?: Data.Payload;

    /**
     * Identifies the type of the resource.
     */
    record_type?: 'event';
  }

  export namespace Data {
    export interface Payload {
      /**
       * Identifier of the AI assistant that failed to start.
       */
      assistant_id?: string;

      /**
       * Call ID used to issue commands via Call Control API.
       */
      call_control_id?: string;

      /**
       * ID that is unique to the call leg.
       */
      call_leg_id?: string;

      /**
       * ID that is unique to the call session (group of related call legs).
       */
      call_session_id?: string;

      /**
       * The type of calling party connection.
       */
      calling_party_type?: 'pstn' | 'sip';

      /**
       * Base64-encoded state received from a command.
       */
      client_state?: string;

      /**
       * Call Control App ID (formerly Telnyx connection ID) used in the call.
       */
      connection_id?: string;

      /**
       * The caller's number or identifier.
       */
      from?: string;

      /**
       * Why the conversation could not be started. `invalid_request`: the assistant
       * request was rejected, for example because the assistant ID does not exist.
       * `service_error`: the assistant could not be started because of an error on the
       * Telnyx side.
       */
      reason?: 'invalid_request' | 'service_error';

      /**
       * The callee's number or SIP address.
       */
      to?: string;
    }
  }
}

export interface CallCostWebhookEvent {
  data?: CallCostWebhookEvent.Data;
}

export namespace CallCostWebhookEvent {
  export interface Data {
    /**
     * Unique identifier of the event.
     */
    id?: string;

    /**
     * The type of event being delivered.
     */
    event_type?: 'call.cost';

    /**
     * ISO 8601 datetime of when the event occurred.
     */
    occurred_at?: string;

    payload?: Data.Payload;

    /**
     * Identifies the type of the resource.
     */
    record_type?: 'event';
  }

  export namespace Data {
    export interface Payload {
      /**
       * The longest billed duration across all cost parts, in seconds.
       */
      billed_duration_secs?: number | null;

      /**
       * Identifies the billing group associated with the call.
       */
      billing_group_id?: string | null;

      /**
       * Call ID used to issue commands via Call Control API.
       */
      call_control_id?: string;

      /**
       * ID that is unique to the call and can be used to correlate webhook events.
       */
      call_leg_id?: string;

      /**
       * ID that is unique to the call session and can be used to correlate webhook
       * events. Call session is a group of related call legs that logically belong to
       * the same phone call, e.g. an inbound and outbound leg of a transferred call.
       */
      call_session_id?: string;

      /**
       * State received from a command. Base64-encoded.
       */
      client_state?: string;

      /**
       * Call Control App ID (formerly Telnyx connection ID) used in the call.
       */
      connection_id?: string;

      /**
       * Breakdown of costs by call part.
       */
      cost_parts?: Array<Payload.CostPart>;

      /**
       * ISO 8601 datetime of when the event occurred.
       */
      occurred_at?: string;

      /**
       * The status of the cost calculation (`success` or `error`).
       */
      status?: 'success' | 'error';

      /**
       * The total cost of the call.
       */
      total_cost?: string | null;
    }

    export namespace Payload {
      export interface CostPart {
        /**
         * The billed duration in seconds for this part of the call.
         */
        billed_duration_secs?: number;

        /**
         * The product component this cost applies to. Values are determined by the billing
         * system (e.g. sip-trunking, call-control, call-recording). Not a fixed set — new
         * values may appear as products evolve.
         */
        call_part?: string;

        /**
         * The cost for this part of the call.
         */
        cost?: string;

        /**
         * The currency of the cost.
         */
        currency?: string;

        /**
         * The per-minute rate applied.
         */
        rate?: string;
      }
    }
  }
}

export interface CallDeepfakeDetectionErrorWebhookEvent {
  data?: CallDeepfakeDetectionErrorWebhookEvent.Data;
}

export namespace CallDeepfakeDetectionErrorWebhookEvent {
  export interface Data {
    /**
     * Identifies the type of resource.
     */
    id?: string;

    /**
     * The type of event being delivered.
     */
    event_type?: 'call.deepfake_detection.error';

    /**
     * ISO 8601 datetime of when the event occurred.
     */
    occurred_at?: string;

    payload?: Data.Payload;

    /**
     * Identifies the type of the resource.
     */
    record_type?: 'event';
  }

  export namespace Data {
    export interface Payload {
      /**
       * Call ID used to issue commands via Call Control API.
       */
      call_control_id?: string;

      /**
       * ID that is unique to the call and can be used to correlate webhook events.
       */
      call_leg_id?: string;

      /**
       * ID that is unique to the call session and can be used to correlate webhook
       * events. Call session is a group of related call legs that logically belong to
       * the same phone call, e.g. an inbound and outbound leg of a transferred call.
       */
      call_session_id?: string;

      /**
       * State received from a command.
       */
      client_state?: string | null;

      /**
       * Call Control App ID (formerly Telnyx connection ID) used in the call.
       */
      connection_id?: string;

      /**
       * The error that occurred. 'detection_timeout' = no DFD response received,
       * 'rtp_timeout' = no RTP audio received, 'dfd_connection_error'/'dfd_stream_error'
       * = service connectivity issues.
       */
      error_message?: 'detection_timeout' | 'rtp_timeout' | 'dfd_connection_error' | 'dfd_stream_error';
    }
  }
}

export interface CallDeepfakeDetectionResultWebhookEvent {
  data?: CallDeepfakeDetectionResultWebhookEvent.Data;
}

export namespace CallDeepfakeDetectionResultWebhookEvent {
  export interface Data {
    /**
     * Identifies the type of resource.
     */
    id?: string;

    /**
     * The type of event being delivered.
     */
    event_type?: 'call.deepfake_detection.result';

    /**
     * ISO 8601 datetime of when the event occurred.
     */
    occurred_at?: string;

    payload?: Data.Payload;

    /**
     * Identifies the type of the resource.
     */
    record_type?: 'event';
  }

  export namespace Data {
    export interface Payload {
      /**
       * Call ID used to issue commands via Call Control API.
       */
      call_control_id?: string;

      /**
       * ID that is unique to the call and can be used to correlate webhook events.
       */
      call_leg_id?: string;

      /**
       * ID that is unique to the call session and can be used to correlate webhook
       * events. Call session is a group of related call legs that logically belong to
       * the same phone call, e.g. an inbound and outbound leg of a transferred call.
       */
      call_session_id?: string;

      /**
       * State received from a command.
       */
      client_state?: string | null;

      /**
       * Call Control App ID (formerly Telnyx connection ID) used in the call.
       */
      connection_id?: string;

      /**
       * Percentage (0-100) indicating how consistently the model classified the audio
       * across frames. High consistency (>90%) means confident classification
       * throughout; low consistency suggests mixed signals. Null for silence_timeout.
       */
      consistency?: number | null;

      /**
       * Detection outcome. 'real' = human voice, 'fake' = AI-generated voice,
       * 'silence_timeout' = no analyzable speech detected before timeout.
       */
      result?: 'real' | 'fake' | 'silence_timeout';

      /**
       * Probability that the audio is AI-generated, from 0.0 (likely real) to 1.0
       * (likely deepfake). Based on the model's aggregated confidence across analyzed
       * audio frames. Null for silence_timeout.
       */
      score?: number | null;
    }
  }
}

export interface CallDtmfReceivedWebhookEvent {
  data?: CallDtmfReceived;
}

export interface CallEnqueuedWebhookEvent {
  data?: CallEnqueued;
}

export interface CallForkStartedWebhookEvent {
  data?: CallForkStarted;
}

export interface CallForkStoppedWebhookEvent {
  data?: CallForkStopped;
}

export interface CallGatherEndedWebhookEvent {
  data?: CallGatherEnded;
}

export interface CallHangupWebhookEvent {
  data?: CallHangup;
}

export interface CallHoldWebhookEvent {
  data?: CallHoldWebhookEvent.Data;
}

export namespace CallHoldWebhookEvent {
  export interface Data {
    /**
     * Identifies the type of resource.
     */
    id?: string;

    /**
     * The type of event being delivered.
     */
    event_type?: 'call.hold';

    /**
     * ISO 8601 datetime of when the event occurred.
     */
    occurred_at?: string;

    payload?: Data.Payload;

    /**
     * Identifies the type of the resource.
     */
    record_type?: 'event';
  }

  export namespace Data {
    export interface Payload {
      /**
       * Call ID used to issue commands via Call Control API.
       */
      call_control_id?: string;

      /**
       * ID that is unique to the call and can be used to correlate webhook events.
       */
      call_leg_id?: string;

      /**
       * ID that is unique to the call session and can be used to correlate webhook
       * events. Call session is a group of related call legs that logically belong to
       * the same phone call, e.g. an inbound and outbound leg of a transferred call.
       */
      call_session_id?: string;

      /**
       * State received from a command.
       */
      client_state?: string;

      /**
       * Call Control App ID (formerly Telnyx connection ID) used in the call.
       */
      connection_id?: string;

      /**
       * Number or SIP URI placing the call.
       */
      from?: string;

      /**
       * Destination number or SIP URI of the call.
       */
      to?: string;
    }
  }
}

export interface CallInitiatedWebhookEvent {
  data?: CallInitiated;
}

export interface CallLeftQueueWebhookEvent {
  data?: CallLeftQueue;
}

export interface CallMachineDetectionEndedWebhookEvent {
  data?: CallMachineDetectionEnded;
}

export interface CallMachineGreetingEndedWebhookEvent {
  data?: CallMachineGreetingEnded;
}

export interface CallMachinePremiumCallScreeningDetectedWebhookEvent {
  data?: CallMachinePremiumCallScreeningDetectedWebhookEvent.Data;
}

export namespace CallMachinePremiumCallScreeningDetectedWebhookEvent {
  export interface Data {
    /**
     * Identifies the type of resource.
     */
    id?: string;

    /**
     * The type of event being delivered.
     */
    event_type?: 'call.machine.premium.call_screening.detected';

    /**
     * ISO 8601 datetime of when the event occurred.
     */
    occurred_at?: string;

    payload?: Data.Payload;

    /**
     * Identifies the type of the resource.
     */
    record_type?: 'event';
  }

  export namespace Data {
    export interface Payload {
      /**
       * Call ID used to issue commands via Call Control API.
       */
      call_control_id?: string;

      /**
       * ID that is unique to the call and can be used to correlate webhook events.
       */
      call_leg_id?: string;

      /**
       * ID that is unique to the call session and can be used to correlate webhook
       * events. Call session is a group of related call legs that logically belong to
       * the same phone call, e.g. an inbound and outbound leg of a transferred call.
       */
      call_session_id?: string;

      /**
       * State received from a command.
       */
      client_state?: string;

      /**
       * Call Control App ID (formerly Telnyx connection ID) used in the call.
       */
      connection_id?: string;

      /**
       * Number or SIP URI placing the call.
       */
      from?: string;

      /**
       * Apple Call Screening detection result. Sent when an Apple Call Screening tone is
       * detected; Premium Answering Machine Detection is restarted on the screened call
       * afterwards.
       */
      result?: 'screening';

      /**
       * Destination number or SIP URI of the call.
       */
      to?: string;
    }
  }
}

export interface CallMachinePremiumDetectionEndedWebhookEvent {
  data?: CallMachinePremiumDetectionEnded;
}

export interface CallMachinePremiumDetectionStartedWebhookEvent {
  data?: CallMachinePremiumDetectionStartedWebhookEvent.Data;
}

export namespace CallMachinePremiumDetectionStartedWebhookEvent {
  export interface Data {
    /**
     * Identifies the type of resource.
     */
    id?: string;

    /**
     * The type of event being delivered.
     */
    event_type?: 'call.machine.premium.detection.started';

    /**
     * ISO 8601 datetime of when the event occurred.
     */
    occurred_at?: string;

    payload?: Data.Payload;

    /**
     * Identifies the type of the resource.
     */
    record_type?: 'event';
  }

  export namespace Data {
    export interface Payload {
      /**
       * Call ID used to issue commands via Call Control API.
       */
      call_control_id?: string;

      /**
       * ID that is unique to the call and can be used to correlate webhook events.
       */
      call_leg_id?: string;

      /**
       * ID that is unique to the call session and can be used to correlate webhook
       * events. Call session is a group of related call legs that logically belong to
       * the same phone call, e.g. an inbound and outbound leg of a transferred call.
       */
      call_session_id?: string;

      /**
       * State received from a command.
       */
      client_state?: string;

      /**
       * Call Control App ID (formerly Telnyx connection ID) used in the call.
       */
      connection_id?: string;

      /**
       * Number or SIP URI placing the call.
       */
      from?: string;

      /**
       * Destination number or SIP URI of the call.
       */
      to?: string;
    }
  }
}

export interface CallMachinePremiumGreetingEndedWebhookEvent {
  data?: CallMachinePremiumGreetingEnded;
}

export interface CallPaymentCompletedWebhookEvent {
  data?: CallPaymentCompletedWebhookEvent.Data;
}

export namespace CallPaymentCompletedWebhookEvent {
  export interface Data {
    /**
     * Unique identifier for the event.
     */
    id?: string;

    /**
     * The type of event being delivered.
     */
    event_type?: 'call.payment.completed';

    /**
     * ISO 8601 datetime when the event occurred.
     */
    occurred_at?: string;

    payload?: Data.Payload;

    /**
     * Identifies the type of the resource.
     */
    record_type?: 'event';
  }

  export namespace Data {
    export interface Payload {
      /**
       * Masked bank account number with only the last two digits visible.
       */
      bank_account_number?: string;

      /**
       * Bank account type, when available.
       */
      bank_account_type?: string;

      /**
       * Bank routing number collected from the caller.
       */
      bank_routing_number?: string;

      /**
       * Call ID used to issue commands via Call Control API.
       */
      call_control_id?: string;

      /**
       * ID unique to the call leg.
       */
      call_leg_id?: string;

      /**
       * ID shared by related call legs in the same call session.
       */
      call_session_id?: string;

      /**
       * Charge identifier returned for a successful charge transaction.
       */
      charge_id?: string;

      /**
       * Base64-encoded state received from the command.
       */
      client_state?: string;

      /**
       * Call Control App ID used in the call.
       */
      connection_id?: string;

      /**
       * Additional connector error information, when supplied by the processor.
       */
      connector_error?: string | { [key: string]: unknown };

      /**
       * Card expiration date in MMYY format.
       */
      expiration_date?: string;

      /**
       * Number or SIP URI placing the call.
       */
      from?: string;

      /**
       * Error code returned by the payment connector or processor.
       */
      pay_error_code?: string;

      /**
       * Masked card number with only the last four digits visible.
       */
      payment_card_number?: string;

      /**
       * Billing postal code collected from the caller.
       */
      payment_card_postal_code?: string;

      /**
       * Detected card type. Present only for the recognized card brands listed below.
       */
      payment_card_type?:
        | 'visa'
        | 'mastercard'
        | 'amex'
        | 'optima'
        | 'discover'
        | 'diners-club'
        | 'jcb'
        | 'maestro'
        | 'enroute';

      /**
       * Payment confirmation code returned by the processor, when available.
       */
      payment_confirmation_code?: string;

      /**
       * Name of the Pay connector used.
       */
      payment_connector?: string;

      /**
       * Step-level or processor error associated with the final result.
       */
      payment_error?: string;

      /**
       * Payment method being collected.
       */
      payment_method?: 'credit-card' | 'ach-debit';

      /**
       * Final Pay session result.
       */
      result?:
        | 'success'
        | 'payment-connector-error'
        | 'internal-error'
        | 'too-many-failed-attempts'
        | 'cancelled';

      /**
       * Fully masked card security code.
       */
      security_code?: string;

      /**
       * Destination number or SIP URI of the call.
       */
      to?: string;

      /**
       * Token identifier returned for a successful tokenize transaction.
       */
      token_id?: string;
    }
  }
}

export interface CallPaymentProgressWebhookEvent {
  data?: CallPaymentProgressWebhookEvent.Data;
}

export namespace CallPaymentProgressWebhookEvent {
  export interface Data {
    /**
     * Unique identifier for the event.
     */
    id?: string;

    /**
     * The type of event being delivered.
     */
    event_type?: 'call.payment.progress';

    /**
     * ISO 8601 datetime when the event occurred.
     */
    occurred_at?: string;

    payload?: Data.Payload;

    /**
     * Identifies the type of the resource.
     */
    record_type?: 'event';
  }

  export namespace Data {
    export interface Payload {
      /**
       * Current 1-based attempt number for the step.
       */
      attempt?: number;

      /**
       * Masked bank account number with only the last two digits visible.
       */
      bank_account_number?: string;

      /**
       * Bank account type, when available.
       */
      bank_account_type?: string;

      /**
       * Bank routing number collected from the caller.
       */
      bank_routing_number?: string;

      /**
       * Call ID used to issue commands via Call Control API.
       */
      call_control_id?: string;

      /**
       * ID unique to the call leg.
       */
      call_leg_id?: string;

      /**
       * ID shared by related call legs in the same call session.
       */
      call_session_id?: string;

      /**
       * Base64-encoded state received from the command.
       */
      client_state?: string;

      /**
       * Call Control App ID used in the call.
       */
      connection_id?: string;

      /**
       * Step-level error when payment collection fails.
       */
      error_type?:
        | 'timeout'
        | 'invalid-card-number'
        | 'invalid-card-type'
        | 'invalid-date'
        | 'invalid-security-code'
        | 'invalid-postal-code'
        | 'invalid-bank-routing-number'
        | 'invalid-bank-account-number'
        | 'input-matching-failed';

      /**
       * Card expiration date in MMYY format.
       */
      expiration_date?: string;

      /**
       * Number or SIP URI placing the call.
       */
      from?: string;

      /**
       * Masked card number with only the last four digits visible.
       */
      payment_card_number?: string;

      /**
       * Billing postal code collected from the caller.
       */
      payment_card_postal_code?: string;

      /**
       * Detected card type. Present only for the recognized card brands listed below.
       */
      payment_card_type?:
        | 'visa'
        | 'mastercard'
        | 'amex'
        | 'optima'
        | 'discover'
        | 'diners-club'
        | 'jcb'
        | 'maestro'
        | 'enroute';

      /**
       * Name of the Pay connector used.
       */
      payment_connector?: string;

      /**
       * Payment method being collected.
       */
      payment_method?: 'credit-card' | 'ach-debit';

      /**
       * Status of the current payment step.
       */
      payment_status?: 'completed' | 'failed' | 'processing';

      /**
       * Current payment collection or processing step.
       */
      payment_step?:
        | 'payment-card-number'
        | 'expiration-date'
        | 'postal-code'
        | 'security-code'
        | 'bank-routing-number'
        | 'bank-account-number'
        | 'payment-processing';

      /**
       * Fully masked card security code.
       */
      security_code?: string;

      /**
       * Destination number or SIP URI of the call.
       */
      to?: string;
    }
  }
}

export interface CallPlaybackEndedWebhookEvent {
  data?: CallPlaybackEnded;
}

export interface CallPlaybackStartedWebhookEvent {
  data?: CallPlaybackStarted;
}

export interface CallRecordingErrorWebhookEvent {
  data?: CallRecordingError;
}

export interface CallRecordingSavedWebhookEvent {
  data?: CallRecordingSaved;
}

export interface CallRecordingTranscriptionSavedWebhookEvent {
  data?: CallRecordingTranscriptionSaved;
}

export interface CallReferCompletedWebhookEvent {
  data?: CallReferCompleted;
}

export interface CallReferFailedWebhookEvent {
  data?: CallReferFailed;
}

export interface CallReferStartedWebhookEvent {
  data?: CallReferStarted;
}

export interface CallSiprecFailedWebhookEvent {
  data?: CallSiprecFailed;
}

export interface CallSiprecStartedWebhookEvent {
  data?: CallSiprecStarted;
}

export interface CallSiprecStoppedWebhookEvent {
  data?: CallSiprecStopped;
}

export interface CallSpeakEndedWebhookEvent {
  data?: CallSpeakEnded;
}

export interface CallSpeakStartedWebhookEvent {
  data?: CallSpeakStarted;
}

export interface CallStreamingFailedWebhookEvent {
  data?: CallStreamingFailed;
}

export interface CallStreamingStartedWebhookEvent {
  data?: CallStreamingStarted;
}

export interface CallStreamingStoppedWebhookEvent {
  data?: CallStreamingStopped;
}

export interface CallUnholdWebhookEvent {
  data?: CallUnholdWebhookEvent.Data;
}

export namespace CallUnholdWebhookEvent {
  export interface Data {
    /**
     * Identifies the type of resource.
     */
    id?: string;

    /**
     * The type of event being delivered.
     */
    event_type?: 'call.unhold';

    /**
     * ISO 8601 datetime of when the event occurred.
     */
    occurred_at?: string;

    payload?: Data.Payload;

    /**
     * Identifies the type of the resource.
     */
    record_type?: 'event';
  }

  export namespace Data {
    export interface Payload {
      /**
       * Call ID used to issue commands via Call Control API.
       */
      call_control_id?: string;

      /**
       * ID that is unique to the call and can be used to correlate webhook events.
       */
      call_leg_id?: string;

      /**
       * ID that is unique to the call session and can be used to correlate webhook
       * events. Call session is a group of related call legs that logically belong to
       * the same phone call, e.g. an inbound and outbound leg of a transferred call.
       */
      call_session_id?: string;

      /**
       * State received from a command.
       */
      client_state?: string;

      /**
       * Call Control App ID (formerly Telnyx connection ID) used in the call.
       */
      connection_id?: string;

      /**
       * Number or SIP URI placing the call.
       */
      from?: string;

      /**
       * Destination number or SIP URI of the call.
       */
      to?: string;
    }
  }
}

export interface ConferenceCreatedWebhookEvent {
  data?: ConferenceCreated;
}

export interface ConferenceEndedWebhookEvent {
  data?: ConferenceEnded;
}

export interface ConferenceParticipantJoinedWebhookEvent {
  data?: ConferenceParticipantJoined;
}

export interface ConferenceParticipantLeftWebhookEvent {
  data?: ConferenceParticipantLeft;
}

export interface ConferenceParticipantPlaybackEndedWebhookEvent {
  data?: ConferenceParticipantPlaybackEnded;
}

export interface ConferenceParticipantPlaybackStartedWebhookEvent {
  data?: ConferenceParticipantPlaybackStarted;
}

export interface ConferenceParticipantSpeakEndedWebhookEvent {
  data?: ConferenceParticipantSpeakEnded;
}

export interface ConferenceParticipantSpeakStartedWebhookEvent {
  data?: ConferenceParticipantSpeakStarted;
}

export interface ConferencePlaybackEndedWebhookEvent {
  data?: ConferencePlaybackEnded;
}

export interface ConferencePlaybackStartedWebhookEvent {
  data?: ConferencePlaybackStarted;
}

export interface ConferenceRecordingSavedWebhookEvent {
  data?: ConferenceRecordingSaved;
}

export interface ConferenceSpeakEndedWebhookEvent {
  data?: ConferenceSpeakEnded;
}

export interface ConferenceSpeakStartedWebhookEvent {
  data?: ConferenceSpeakStarted;
}

export interface DeliveryUpdateWebhookEvent {
  data?: OutboundMessage;

  meta?: DeliveryUpdateWebhookEvent.Meta;
}

export namespace DeliveryUpdateWebhookEvent {
  export interface Meta {
    /**
     * Number of attempts to deliver the webhook event.
     */
    attempt?: number;

    /**
     * The webhook URL the event was delivered to.
     */
    delivered_to?: string;
  }
}

export interface HostedNumberOrderEventWebhookEvent {
  data?: HostedNumberOrderEventWebhookEvent.Data;
}

export namespace HostedNumberOrderEventWebhookEvent {
  export interface Data {
    /**
     * Unique identifier for the event.
     */
    id?: string;

    /**
     * The type of event being delivered. Internal transfer events are only emitted for
     * orders where the numbers are already active on another Telnyx account.
     */
    event_type?:
      | 'messaging_hosted_numbers_orders.created'
      | 'messaging_hosted_numbers_orders.updated'
      | 'messaging_hosted_numbers_orders.deleted'
      | 'messaging_hosted_numbers_orders.internal_transfer_detected'
      | 'messaging_hosted_numbers_orders.internal_transfer_approval_requested'
      | 'messaging_hosted_numbers_orders.internal_transfer_approved'
      | 'messaging_hosted_numbers_orders.internal_transfer_rejected'
      | 'messaging_hosted_numbers_orders.internal_transfer_auto_approved';

    /**
     * ISO 8601 formatted date indicating when the event was generated.
     */
    occurred_at?: string;

    /**
     * Payload delivered with every messaging*hosted_numbers_orders.\* event.
     * `approval_deadline` and `decision` are meaningful only for
     * `internal_transfer*\*` events.
     */
    payload?: Data.Payload;

    /**
     * Identifies the type of the resource.
     */
    record_type?: 'event';
  }

  export namespace Data {
    /**
     * Payload delivered with every messaging*hosted_numbers_orders.\* event.
     * `approval_deadline` and `decision` are meaningful only for
     * `internal_transfer*\*` events.
     */
    export interface Payload {
      /**
       * Unix timestamp (seconds) by which the losing organization must respond before
       * auto-approval. Populated on internal-transfer events once an approval window has
       * been issued.
       */
      approval_deadline?: number | null;

      /**
       * Approval decision for the internal transfer. Defaults to `pending` for
       * non-internal-transfer events.
       */
      decision?: 'pending' | 'approved' | 'rejected';

      numbers?: Array<Payload.Number>;

      /**
       * The ID of the hosted number order.
       */
      order_id?: string;

      /**
       * Current status of the order.
       */
      order_status?:
        | 'pending'
        | 'provisioning'
        | 'successful'
        | 'failed'
        | 'deleted'
        | 'carrier_rejected'
        | 'compliance_review_failed'
        | 'incomplete_documentation'
        | 'incorrect_billing_information'
        | 'ineligible_carrier'
        | 'loa_file_invalid'
        | 'loa_file_successful';

      /**
       * The messaging profile associated with the order.
       */
      profile_id?: string;

      /**
       * The organization that owns the order.
       */
      user_id?: string;
    }

    export namespace Payload {
      export interface Number {
        /**
         * Current status of this phone number within the order.
         */
        status?:
          | 'deleted'
          | 'failed'
          | 'failed_activation'
          | 'failed_carrier_rejected'
          | 'failed_ineligible_carrier'
          | 'failed_number_already_hosted'
          | 'failed_number_not_found'
          | 'failed_ownership_verification'
          | 'failed_timeout'
          | 'ownership_successful'
          | 'pending'
          | 'provisioning'
          | 'successful';

        /**
         * Phone number in +E.164 format.
         */
        value?: string;
      }
    }
  }
}

export interface InboundMessageWebhookEvent {
  data?: MessagingInboundMessage;
}

export interface NumberReputationExternalVerificationStatusChangedWebhookEvent {
  data: NumberReputationExternalVerificationStatusChangedWebhookEvent.Data;

  meta: NumberReputationExternalVerificationStatusChangedWebhookEvent.Meta;
}

export namespace NumberReputationExternalVerificationStatusChangedWebhookEvent {
  export interface Data {
    /**
     * Identifies the event; the same id is reused if the event is redelivered.
     */
    id: string;

    event_type: 'number_reputation.external_verification.status_changed';

    occurred_at: string;

    payload: Data.Payload;

    record_type: 'event';
  }

  export namespace Data {
    export interface Payload {
      enterprise_id: string;

      record_type: 'reputation_external_verification';

      /**
       * When the review decision was made. Always set: this event is only sent after a
       * review.
       */
      reviewed_at: string;

      /**
       * The review outcome. `pending` is never delivered: the event is sent only once
       * the proof is reviewed.
       */
      status: 'approved' | 'rejected';

      /**
       * Set only when `status` is `rejected`.
       */
      rejection_reason?: string | null;
    }
  }

  export interface Meta {
    attempt: number;

    delivered_to: string;
  }
}

export interface NumberReputationNumberFlaggedWebhookEvent {
  data: NumberReputationNumberFlaggedWebhookEvent.Data;

  meta: NumberReputationNumberFlaggedWebhookEvent.Meta;
}

export namespace NumberReputationNumberFlaggedWebhookEvent {
  export interface Data {
    /**
     * Identifies the event; the same id is reused if the event is redelivered.
     */
    id: string;

    event_type: 'number_reputation.number.flagged';

    occurred_at: string;

    payload: Data.Payload;

    record_type: 'event';
  }

  export namespace Data {
    export interface Payload {
      /**
       * Confirm ownership before this time or the number is removed (carrier change) or
       * flagged (re-verification).
       */
      confirm_by: string;

      enterprise_id: string;

      /**
       * `carrier_changed`: the number moved to a different carrier.
       * `reverification_due`: the periodic ownership re-verification is due.
       */
      flag_reason: 'carrier_changed' | 'reverification_due';

      ownership_status: 'pending_confirmation';

      phone_number: string;

      record_type: 'reputation_phone_number';

      /**
       * Where the phone number is hosted. `telnyx`: in your Telnyx inventory.
       * `external`: a number you own that is hosted with another provider.
       */
      source: NumbersAPI.ReputationNumberSource;
    }
  }

  export interface Meta {
    attempt: number;

    delivered_to: string;
  }
}

export interface NumberReputationNumberRemovedWebhookEvent {
  data: NumberReputationNumberRemovedWebhookEvent.Data;

  meta: NumberReputationNumberRemovedWebhookEvent.Meta;
}

export namespace NumberReputationNumberRemovedWebhookEvent {
  export interface Data {
    /**
     * Identifies the event; the same id is reused if the event is redelivered.
     */
    id: string;

    event_type: 'number_reputation.number.removed';

    occurred_at: string;

    payload: Data.Payload;

    record_type: 'event';
  }

  export namespace Data {
    export interface Payload {
      enterprise_id: string;

      ownership_status: 'removed';

      phone_number: string;

      record_type: 'reputation_phone_number';

      /**
       * `ported_away`: you confirmed you no longer own it after a carrier change.
       * `unconfirmed_ownership`: the confirmation deadline passed. `reassigned`: the
       * number was reported as permanently disconnected. `customer_reported`: you
       * reported that you no longer own it. Removing a number yourself with `DELETE`
       * sends no event.
       */
      removal_reason: 'ported_away' | 'unconfirmed_ownership' | 'reassigned' | 'customer_reported';

      removed_at: string;

      /**
       * Where the phone number is hosted. `telnyx`: in your Telnyx inventory.
       * `external`: a number you own that is hosted with another provider.
       */
      source: NumbersAPI.ReputationNumberSource;
    }
  }

  export interface Meta {
    attempt: number;

    delivered_to: string;
  }
}

export interface RecordingDeletedWebhookEvent {
  /**
   * Unique event id; deduplicate deliveries on it.
   */
  id: string;

  data: RecordingDeletedWebhookEvent.Data;

  /**
   * Event type.
   */
  event: 'recording.deleted';

  /**
   * When the event occurred.
   */
  occurred_at: string;

  /**
   * Envelope version.
   */
  version: string;
}

export namespace RecordingDeletedWebhookEvent {
  export interface Data {
    /**
     * When the recording became due for deletion.
     */
    delete_after: string;

    /**
     * When the deletion completed.
     */
    deleted_at: string;

    reason: 'retention';

    session_id: string;
  }
}

export interface RecordingDeletionFailedWebhookEvent {
  /**
   * Unique event id; deduplicate deliveries on it.
   */
  id: string;

  data: RecordingDeletionFailedWebhookEvent.Data;

  /**
   * Event type.
   */
  event: 'recording.deletion_failed';

  /**
   * When the event occurred.
   */
  occurred_at: string;

  /**
   * Envelope version.
   */
  version: string;
}

export namespace RecordingDeletionFailedWebhookEvent {
  export interface Data {
    /**
     * When the recording became due for deletion.
     */
    delete_after: string;

    failure_reason:
      | 'provider_error_4xx'
      | 'provider_error_5xx'
      | 'provider_error_network'
      | 'provider_deletion_unsupported'
      | 'storage_access_denied'
      | 'storage_unavailable'
      | 'storage_not_configured'
      | 'recording_lookup_unavailable'
      | 'export_pending'
      | 'object_changed'
      | 'unexpected_object_key'
      | 'service_destination_unsupported';

    reason: 'retention';

    session_id: string;
  }
}

export interface RecordingExportFailedWebhookEvent {
  /**
   * Unique event id; deduplicate deliveries on it.
   */
  id: string;

  data: RecordingExportFailedWebhookEvent.Data;

  /**
   * Event type.
   */
  event: 'recording.export_failed';

  /**
   * When the event occurred.
   */
  occurred_at: string;

  /**
   * Envelope version.
   */
  version: string;
}

export namespace RecordingExportFailedWebhookEvent {
  export interface Data {
    bucket: string;

    key: string;

    reason:
      | 'invalid_target'
      | 'invalid_media'
      | 'source_changed'
      | 'source_unavailable'
      | 'too_large'
      | 'storage_unavailable'
      | 'object_conflict'
      | 'verification_failed'
      | 'worker_lost'
      | 'internal_error';

    region: string;

    session_id: string;

    type: 'video';
  }
}

export interface RecordingExportedWebhookEvent {
  /**
   * Unique event id; deduplicate deliveries on it.
   */
  id: string;

  data: RecordingExportedWebhookEvent.Data;

  /**
   * Event type.
   */
  event: 'recording.exported';

  /**
   * When the event occurred.
   */
  occurred_at: string;

  /**
   * Envelope version.
   */
  version: string;
}

export namespace RecordingExportedWebhookEvent {
  export interface Data {
    bucket: string;

    bytes: number;

    key: string;

    region: string;

    session_id: string;

    sha256: string;

    type: 'video';
  }
}

export interface ReplacedLinkClickWebhookEvent {
  data?: ReplacedLinkClick;
}

export interface SessionStatusChangedWebhookEvent {
  /**
   * Unique event id; deduplicate deliveries on it.
   */
  id: string;

  /**
   * Status transition details.
   */
  data: SessionStatusChangedWebhookEvent.Data;

  /**
   * Event type.
   */
  event: 'session.status_changed';

  /**
   * When the event occurred.
   */
  occurred_at: string;

  /**
   * Envelope version.
   */
  version: string;
}

export namespace SessionStatusChangedWebhookEvent {
  /**
   * Status transition details.
   */
  export interface Data {
    /**
     * Whether the session is recording at this lifecycle edge.
     */
    recording: boolean;

    /**
     * The meeting session this event belongs to.
     */
    session_id: string;

    /**
     * The new session status.
     */
    status: string;

    /**
     * Additional detail about the status (for example `cancelled`), or null.
     */
    status_detail: string | null;

    /**
     * Previous lifecycle status, when supplied.
     */
    previous_status?:
      | 'scheduled'
      | 'joining'
      | 'waiting_for_admission'
      | 'active'
      | 'leaving'
      | 'ended'
      | 'failed'
      | 'admission_denied';
  }
}

export interface TranscriptCompletedWebhookEvent {
  /**
   * Unique event id; deduplicate deliveries on it.
   */
  id: string;

  /**
   * Finalized transcript details.
   */
  data: TranscriptCompletedWebhookEvent.Data;

  /**
   * Event type.
   */
  event: 'transcript.completed';

  /**
   * When the event occurred.
   */
  occurred_at: string;

  /**
   * Envelope version.
   */
  version: string;
}

export namespace TranscriptCompletedWebhookEvent {
  /**
   * Finalized transcript details.
   */
  export interface Data {
    /**
     * Session end time, or null when unavailable.
     */
    ended_at: string | null;

    /**
     * Last transcript segment sequence number, or null for an empty transcript.
     */
    last_seq: number | null;

    /**
     * Number of transcript segments observed during finalization.
     */
    segment_count: number;

    /**
     * The meeting session this event belongs to.
     */
    session_id: string;
  }
}

export interface TranscriptDeletedWebhookEvent {
  /**
   * Unique event id; deduplicate deliveries on it.
   */
  id: string;

  data: TranscriptDeletedWebhookEvent.Data;

  /**
   * Event type.
   */
  event: 'transcript.deleted';

  /**
   * When the event occurred.
   */
  occurred_at: string;

  /**
   * Envelope version.
   */
  version: string;
}

export namespace TranscriptDeletedWebhookEvent {
  export interface Data {
    /**
     * When the transcript was deleted.
     */
    deleted_at: string;

    /**
     * Transcript segments removed.
     */
    segment_count: number;

    session_id: string;
  }
}

export interface TranscriptionWebhookEvent {
  data?: Transcription;
}

export interface WhatsappWabaAddedWebhookEvent {
  data: WhatsappWabaAddedWebhookEvent.Data;
}

export namespace WhatsappWabaAddedWebhookEvent {
  export interface Data {
    id: string;

    event_type: 'whatsapp.waba_added';

    occurred_at: string;

    payload: Data.Payload;

    record_type: 'event';
  }

  export namespace Data {
    export interface Payload {
      /**
       * Signup session ID.
       */
      event_id: string;

      record_type: 'waba_account_added';

      /**
       * Signup session outcome.
       */
      status: 'SUCCESS' | 'FAILURE';

      /**
       * Meta WhatsApp Business Account identifier.
       */
      waba_id: string;

      /**
       * Errors recorded during provisioning.
       */
      errors?: Array<string>;

      /**
       * ID of the hosted signup URL that produced the session. Omitted for sessions not
       * started from a hosted signup URL.
       */
      hosted_signup_id?: string;

      /**
       * Phone numbers found on the WABA. Omitted for standard sessions started with a
       * phone_number_id, and for sessions that fail before Telnyx fetches the numbers.
       */
      phone_numbers?: Array<string>;
    }
  }
}

export interface CallAIGatherEndedWebhookEvent {
  data?: CallAIGatherEnded;
}

export interface CallAIGatherMessageHistoryUpdatedWebhookEvent {
  data?: CallAIGatherMessageHistoryUpdated;
}

export interface CallAIGatherPartialResultsWebhookEvent {
  data?: CallAIGatherPartialResults;
}

export interface ArtifactCompletedWebhookEvent {
  /**
   * Unique event id; deduplicate deliveries on it.
   */
  id: string;

  /**
   * Completed artifact, including its generated content.
   */
  data: ArtifactCompletedWebhookEvent.Data;

  /**
   * Event type.
   */
  event: 'artifact.completed';

  /**
   * When the event occurred.
   */
  occurred_at: string;

  /**
   * Envelope version.
   */
  version: string;
}

export namespace ArtifactCompletedWebhookEvent {
  /**
   * Completed artifact, including its generated content.
   */
  export interface Data {
    /**
     * Id of the completed artifact.
     */
    artifact_id: string;

    /**
     * Generated artifact content.
     */
    content: Data.Content;

    /**
     * Model that generated the artifact.
     */
    model_provenance: Data.ModelProvenance;

    /**
     * The prompt that produced this artifact, or null for a named type. Non-null only
     * when `type` is `custom`; the five named types always return `null`.
     */
    prompt: string | null;

    /**
     * The meeting session this event belongs to.
     */
    session_id: string;

    /**
     * Type of the completed artifact.
     */
    type: 'summary' | 'action_items' | 'decisions' | 'topics' | 'open_questions' | 'custom';
  }

  export namespace Data {
    /**
     * Generated artifact content.
     */
    export interface Content {
      /**
       * Generated artifact text.
       */
      text: string;
    }

    /**
     * Model that generated the artifact.
     */
    export interface ModelProvenance {
      model: string;

      provider: string;
    }
  }
}

export interface ArtifactFailedWebhookEvent {
  /**
   * Unique event id; deduplicate deliveries on it.
   */
  id: string;

  /**
   * Failed artifact reference and reason.
   */
  data: ArtifactFailedWebhookEvent.Data;

  /**
   * Event type.
   */
  event: 'artifact.failed';

  /**
   * When the event occurred.
   */
  occurred_at: string;

  /**
   * Envelope version.
   */
  version: string;
}

export namespace ArtifactFailedWebhookEvent {
  /**
   * Failed artifact reference and reason.
   */
  export interface Data {
    /**
     * Id of the failed artifact.
     */
    artifact_id: string;

    /**
     * The meeting session this event belongs to.
     */
    session_id: string;

    /**
     * Type of the failed artifact.
     */
    type: 'summary' | 'action_items' | 'decisions' | 'topics' | 'open_questions' | 'custom';
  }
}

export interface CallAnalyzedWebhookEvent {
  data?: CallAnalyzedWebhookEvent.Data;
}

export namespace CallAnalyzedWebhookEvent {
  export interface Data {
    /**
     * Unique identifier for the event.
     */
    id?: string;

    /**
     * The type of event being delivered.
     */
    event_type?: 'call.analyzed';

    /**
     * ISO 8601 datetime of when the event occurred.
     */
    occurred_at?: string;

    payload?: Data.Payload;

    /**
     * Identifies the type of the resource.
     */
    record_type?: 'event';
  }

  export namespace Data {
    export interface Payload {
      /**
       * Unique identifier of the assistant involved in the call.
       */
      assistant_id?: string;

      /**
       * Call ID used to issue commands via Call Control API.
       */
      call_control_id?: string;

      /**
       * ID that is unique to the call leg.
       */
      call_leg_id?: string;

      /**
       * ID that is unique to the call session (group of related call legs).
       */
      call_session_id?: string;

      /**
       * Base64-encoded state received from a command.
       */
      client_state?: string;

      /**
       * Call Control App ID (formerly Telnyx connection ID) used in the call.
       */
      connection_id?: string;

      /**
       * ID unique to the conversation generated for the call.
       */
      conversation_id?: string;

      /**
       * The conversation's generated insights, when insight generation was enabled for
       * the assistant and has completed. Each entry carries a `status` and the generated
       * `conversation_insights` results. An empty array when the conversation has no
       * generated insights; null when insight data could not be retrieved.
       */
      conversation_insights?: Array<Payload.ConversationInsight> | null;

      /**
       * The session's cost breakdown from Session Analysis, covering every product
       * billed on the call: the AI Voice Assistant engine minutes
       * (`ai-voice-assistant`), LLM inference tokens (`inference`), and call-control,
       * SIP trunking, and recording lines. If cost data could not be retrieved after
       * retries, this field carries the placeholder string `No cost data available.`
       * instead of an object.
       */
      cost?: Payload.CallCostBreakdown | string;

      /**
       * Duration of the conversation in seconds.
       */
      duration_sec?: number;

      /**
       * The caller's number or identifier.
       */
      from?: string;

      /**
       * The large language model used during the conversation.
       */
      llm_model?: string;

      /**
       * Reason the conversation ended.
       */
      reason?: string | null;

      /**
       * Recordings created for the call. An empty array when the call had no recordings;
       * null when recording data could not be retrieved.
       */
      recordings?: Array<Payload.Recording> | null;

      /**
       * The speech-to-text model used in the conversation.
       */
      stt_model?: string;

      /**
       * The callee's number or SIP address.
       */
      to?: string;

      /**
       * The model ID used for text-to-speech synthesis.
       */
      tts_model_id?: string;

      /**
       * The text-to-speech provider used in the call.
       */
      tts_provider?: string;

      /**
       * Voice ID used for TTS.
       */
      tts_voice_id?: string;
    }

    export namespace Payload {
      export interface ConversationInsight {
        /**
         * Generated insight results.
         */
        conversation_insights?: Array<ConversationInsight.ConversationInsight> | null;

        /**
         * Status of insight generation for this entry.
         */
        status?: string;
      }

      export namespace ConversationInsight {
        export interface ConversationInsight {
          /**
           * Identifier of the insight template the result was generated from.
           */
          insight_id?: string;

          /**
           * The generated insight result.
           */
          result?: string;
        }
      }

      /**
       * The itemized cost of the call.
       */
      export interface CallCostBreakdown {
        /**
         * Cost lines grouped by product.
         */
        breakdown?: Array<CallCostBreakdown.Breakdown>;

        /**
         * The currency of the cost amounts.
         */
        currency?: string;

        /**
         * The total cost of the call, summed across every product in the breakdown.
         */
        total?: string;
      }

      export namespace CallCostBreakdown {
        export interface Breakdown {
          /**
           * Total cost for this product across the call, in the currency given by
           * `cost.currency`.
           */
          cost?: string;

          /**
           * The Telnyx product the cost line belongs to (for example `ai-voice-assistant`,
           * `inference`, `callcontrol-cdrs`, `siptrunking-cdrs`, `recording-cdrs`).
           */
          product?: string;
        }
      }

      export interface Recording {
        /**
         * Unique identifier of the recording.
         */
        id?: string;

        /**
         * The recording channel configuration.
         */
        channels?: string;

        /**
         * Download URL per format. URLs are pre-signed and expire.
         */
        download_urls?: Recording.DownloadURLs;

        /**
         * ISO 8601 datetime of when the recording ended.
         */
        end_time?: string;

        /**
         * The recording file format.
         */
        format?: string;

        /**
         * ISO 8601 datetime of when the recording started.
         */
        start_time?: string;
      }

      export namespace Recording {
        /**
         * Download URL per format. URLs are pre-signed and expire.
         */
        export interface DownloadURLs {
          /**
           * Pre-signed URL for the mp3 recording file.
           */
          mp3?: string;

          /**
           * Pre-signed URL for the wav recording file.
           */
          wav?: string;
        }
      }
    }
  }
}

export interface CallAnsweredWebhookEvent {
  data?: CallAnswered;
}

export interface CallBridgedWebhookEvent {
  data?: CallBridged;
}

export interface CallConversationCreatedWebhookEvent {
  /**
   * A conversation has been created for the call. Use the conversation ID to
   * correlate subsequent conversation events.
   */
  data?: CallConversationCreatedWebhookEvent.Data;
}

export namespace CallConversationCreatedWebhookEvent {
  /**
   * A conversation has been created for the call. Use the conversation ID to
   * correlate subsequent conversation events.
   */
  export interface Data {
    /**
     * Unique identifier for the event.
     */
    id?: string;

    /**
     * Timestamp when the event was created in the system.
     */
    created_at?: string;

    /**
     * The type of event being delivered.
     */
    event_type?: 'call.conversation.created';

    /**
     * ISO 8601 datetime of when the event occurred.
     */
    occurred_at?: string;

    payload?: Data.Payload;

    /**
     * Identifies the type of the resource.
     */
    record_type?: 'event';
  }

  export namespace Data {
    export interface Payload {
      /**
       * Call ID used to issue commands via Call Control API.
       */
      call_control_id?: string;

      /**
       * ID that is unique to the call leg.
       */
      call_leg_id?: string;

      /**
       * ID that is unique to the call session (group of related call legs).
       */
      call_session_id?: string;

      /**
       * The type of calling party connection.
       */
      calling_party_type?: 'pstn' | 'sip';

      /**
       * Base64-encoded state received from a command.
       */
      client_state?: string;

      /**
       * Call Control App ID (formerly Telnyx connection ID) used in the call.
       */
      connection_id?: string;

      /**
       * Unique identifier of the conversation created for this call.
       */
      conversation_id?: string;

      /**
       * The caller's number or identifier.
       */
      from?: string;

      /**
       * The callee's number or SIP address.
       */
      to?: string;
    }
  }
}

export interface CallConversationEndedWebhookEvent {
  data?: CallConversationEnded;
}

export interface CallConversationInsightsGeneratedWebhookEvent {
  data?: CallConversationInsightsGenerated;
}

export interface CallConversationMessagesAddedWebhookEvent {
  /**
   * Sent once per conversation turn with the messages added since the previous one,
   * when the AI assistant has `telephony_settings.send_conversation_message_events`
   * enabled. A lighter alternative to `call.ai_gather.message_history_updated`,
   * which carries the full history each time.
   */
  data?: CallConversationMessagesAddedWebhookEvent.Data;
}

export namespace CallConversationMessagesAddedWebhookEvent {
  /**
   * Sent once per conversation turn with the messages added since the previous one,
   * when the AI assistant has `telephony_settings.send_conversation_message_events`
   * enabled. A lighter alternative to `call.ai_gather.message_history_updated`,
   * which carries the full history each time.
   */
  export interface Data {
    /**
     * Identifies the type of resource.
     */
    id?: string;

    /**
     * The type of event being delivered.
     */
    event_type?: 'call.conversation.messages_added';

    /**
     * ISO 8601 datetime of when the event occurred.
     */
    occurred_at?: string;

    payload?: Data.Payload;

    /**
     * Identifies the type of the resource.
     */
    record_type?: 'event';
  }

  export namespace Data {
    export interface Payload {
      /**
       * Call ID used to issue commands via Call Control API.
       */
      call_control_id?: string;

      /**
       * ID that is unique to the call and can be used to correlate webhook events.
       */
      call_leg_id?: string;

      /**
       * ID that is unique to the call session and can be used to correlate webhook
       * events. Call session is a group of related call legs that logically belong to
       * the same phone call, e.g. an inbound and outbound leg of a transferred call.
       */
      call_session_id?: string;

      /**
       * State received from a command.
       */
      client_state?: string;

      /**
       * Telnyx connection ID used in the call.
       */
      connection_id?: string;

      /**
       * ID of the AI assistant conversation. The same ID is sent in
       * `call.conversation.created` and `call.conversation.ended`.
       */
      conversation_id?: string;

      /**
       * Number or SIP URI placing the call.
       */
      from?: string;

      /**
       * The messages added to the conversation since the previous
       * `call.conversation.messages_added` webhook, in order. The webhook is only sent
       * when data retention is enabled for the assistant.
       */
      messages?: Array<Payload.Message>;

      /**
       * Destination number or SIP URI of the call.
       */
      to?: string;
    }

    export namespace Payload {
      export interface Message {
        /**
         * The text of the message. Absent on an assistant message that only calls tools.
         */
        content?: string;

        /**
         * Per-message details such as the speech-to-text model or latency measurements.
         * Informational: its keys are not a stable contract.
         */
        metadata?: { [key: string]: unknown };

        /**
         * The author of the message.
         */
        role?: 'user' | 'assistant' | 'tool';

        /**
         * The `id` of the tool call this message answers. Only present on `tool` messages.
         */
        tool_call_id?: string;

        /**
         * Tools the assistant called. Only present on `assistant` messages that call
         * tools.
         */
        tool_calls?: Array<Message.ToolCall>;
      }

      export namespace Message {
        export interface ToolCall {
          /**
           * Identifier of the tool call, referenced by the matching tool result's
           * `tool_call_id`.
           */
          id?: string;

          function?: ToolCall.Function;

          /**
           * The type of tool call.
           */
          type?: 'function';
        }

        export namespace ToolCall {
          export interface Function {
            /**
             * The arguments passed to the tool, as a JSON-encoded string.
             */
            arguments?: string;

            /**
             * The name of the tool that was called.
             */
            name?: string;
          }
        }
      }
    }
  }
}

export interface CallConversationStartFailedWebhookEvent {
  /**
   * The AI assistant requested for the call could not be started, so no conversation
   * was created. No `call.conversation.created` or `call.conversation.ended` is sent
   * for this attempt.
   */
  data?: CallConversationStartFailedWebhookEvent.Data;
}

export namespace CallConversationStartFailedWebhookEvent {
  /**
   * The AI assistant requested for the call could not be started, so no conversation
   * was created. No `call.conversation.created` or `call.conversation.ended` is sent
   * for this attempt.
   */
  export interface Data {
    /**
     * Unique identifier for the event.
     */
    id?: string;

    /**
     * Timestamp when the event was created in the system.
     */
    created_at?: string;

    /**
     * The type of event being delivered.
     */
    event_type?: 'call.conversation.start_failed';

    /**
     * ISO 8601 datetime of when the event occurred.
     */
    occurred_at?: string;

    payload?: Data.Payload;

    /**
     * Identifies the type of the resource.
     */
    record_type?: 'event';
  }

  export namespace Data {
    export interface Payload {
      /**
       * Identifier of the AI assistant that failed to start.
       */
      assistant_id?: string;

      /**
       * Call ID used to issue commands via Call Control API.
       */
      call_control_id?: string;

      /**
       * ID that is unique to the call leg.
       */
      call_leg_id?: string;

      /**
       * ID that is unique to the call session (group of related call legs).
       */
      call_session_id?: string;

      /**
       * The type of calling party connection.
       */
      calling_party_type?: 'pstn' | 'sip';

      /**
       * Base64-encoded state received from a command.
       */
      client_state?: string;

      /**
       * Call Control App ID (formerly Telnyx connection ID) used in the call.
       */
      connection_id?: string;

      /**
       * The caller's number or identifier.
       */
      from?: string;

      /**
       * Why the conversation could not be started. `invalid_request`: the assistant
       * request was rejected, for example because the assistant ID does not exist.
       * `service_error`: the assistant could not be started because of an error on the
       * Telnyx side.
       */
      reason?: 'invalid_request' | 'service_error';

      /**
       * The callee's number or SIP address.
       */
      to?: string;
    }
  }
}

export interface CallCostWebhookEvent {
  data?: CallCostWebhookEvent.Data;
}

export namespace CallCostWebhookEvent {
  export interface Data {
    /**
     * Unique identifier of the event.
     */
    id?: string;

    /**
     * The type of event being delivered.
     */
    event_type?: 'call.cost';

    /**
     * ISO 8601 datetime of when the event occurred.
     */
    occurred_at?: string;

    payload?: Data.Payload;

    /**
     * Identifies the type of the resource.
     */
    record_type?: 'event';
  }

  export namespace Data {
    export interface Payload {
      /**
       * The longest billed duration across all cost parts, in seconds.
       */
      billed_duration_secs?: number | null;

      /**
       * Identifies the billing group associated with the call.
       */
      billing_group_id?: string | null;

      /**
       * Call ID used to issue commands via Call Control API.
       */
      call_control_id?: string;

      /**
       * ID that is unique to the call and can be used to correlate webhook events.
       */
      call_leg_id?: string;

      /**
       * ID that is unique to the call session and can be used to correlate webhook
       * events. Call session is a group of related call legs that logically belong to
       * the same phone call, e.g. an inbound and outbound leg of a transferred call.
       */
      call_session_id?: string;

      /**
       * State received from a command. Base64-encoded.
       */
      client_state?: string;

      /**
       * Call Control App ID (formerly Telnyx connection ID) used in the call.
       */
      connection_id?: string;

      /**
       * Breakdown of costs by call part.
       */
      cost_parts?: Array<Payload.CostPart>;

      /**
       * ISO 8601 datetime of when the event occurred.
       */
      occurred_at?: string;

      /**
       * The status of the cost calculation (`success` or `error`).
       */
      status?: 'success' | 'error';

      /**
       * The total cost of the call.
       */
      total_cost?: string | null;
    }

    export namespace Payload {
      export interface CostPart {
        /**
         * The billed duration in seconds for this part of the call.
         */
        billed_duration_secs?: number;

        /**
         * The product component this cost applies to. Values are determined by the billing
         * system (e.g. sip-trunking, call-control, call-recording). Not a fixed set — new
         * values may appear as products evolve.
         */
        call_part?: string;

        /**
         * The cost for this part of the call.
         */
        cost?: string;

        /**
         * The currency of the cost.
         */
        currency?: string;

        /**
         * The per-minute rate applied.
         */
        rate?: string;
      }
    }
  }
}

export interface CallDeepfakeDetectionErrorWebhookEvent {
  data?: CallDeepfakeDetectionErrorWebhookEvent.Data;
}

export namespace CallDeepfakeDetectionErrorWebhookEvent {
  export interface Data {
    /**
     * Identifies the type of resource.
     */
    id?: string;

    /**
     * The type of event being delivered.
     */
    event_type?: 'call.deepfake_detection.error';

    /**
     * ISO 8601 datetime of when the event occurred.
     */
    occurred_at?: string;

    payload?: Data.Payload;

    /**
     * Identifies the type of the resource.
     */
    record_type?: 'event';
  }

  export namespace Data {
    export interface Payload {
      /**
       * Call ID used to issue commands via Call Control API.
       */
      call_control_id?: string;

      /**
       * ID that is unique to the call and can be used to correlate webhook events.
       */
      call_leg_id?: string;

      /**
       * ID that is unique to the call session and can be used to correlate webhook
       * events. Call session is a group of related call legs that logically belong to
       * the same phone call, e.g. an inbound and outbound leg of a transferred call.
       */
      call_session_id?: string;

      /**
       * State received from a command.
       */
      client_state?: string | null;

      /**
       * Call Control App ID (formerly Telnyx connection ID) used in the call.
       */
      connection_id?: string;

      /**
       * The error that occurred. 'detection_timeout' = no DFD response received,
       * 'rtp_timeout' = no RTP audio received, 'dfd_connection_error'/'dfd_stream_error'
       * = service connectivity issues.
       */
      error_message?: 'detection_timeout' | 'rtp_timeout' | 'dfd_connection_error' | 'dfd_stream_error';
    }
  }
}

export interface CallDeepfakeDetectionResultWebhookEvent {
  data?: CallDeepfakeDetectionResultWebhookEvent.Data;
}

export namespace CallDeepfakeDetectionResultWebhookEvent {
  export interface Data {
    /**
     * Identifies the type of resource.
     */
    id?: string;

    /**
     * The type of event being delivered.
     */
    event_type?: 'call.deepfake_detection.result';

    /**
     * ISO 8601 datetime of when the event occurred.
     */
    occurred_at?: string;

    payload?: Data.Payload;

    /**
     * Identifies the type of the resource.
     */
    record_type?: 'event';
  }

  export namespace Data {
    export interface Payload {
      /**
       * Call ID used to issue commands via Call Control API.
       */
      call_control_id?: string;

      /**
       * ID that is unique to the call and can be used to correlate webhook events.
       */
      call_leg_id?: string;

      /**
       * ID that is unique to the call session and can be used to correlate webhook
       * events. Call session is a group of related call legs that logically belong to
       * the same phone call, e.g. an inbound and outbound leg of a transferred call.
       */
      call_session_id?: string;

      /**
       * State received from a command.
       */
      client_state?: string | null;

      /**
       * Call Control App ID (formerly Telnyx connection ID) used in the call.
       */
      connection_id?: string;

      /**
       * Percentage (0-100) indicating how consistently the model classified the audio
       * across frames. High consistency (>90%) means confident classification
       * throughout; low consistency suggests mixed signals. Null for silence_timeout.
       */
      consistency?: number | null;

      /**
       * Detection outcome. 'real' = human voice, 'fake' = AI-generated voice,
       * 'silence_timeout' = no analyzable speech detected before timeout.
       */
      result?: 'real' | 'fake' | 'silence_timeout';

      /**
       * Probability that the audio is AI-generated, from 0.0 (likely real) to 1.0
       * (likely deepfake). Based on the model's aggregated confidence across analyzed
       * audio frames. Null for silence_timeout.
       */
      score?: number | null;
    }
  }
}

export interface CallDtmfReceivedWebhookEvent {
  data?: CallDtmfReceived;
}

export interface CallEnqueuedWebhookEvent {
  data?: CallEnqueued;
}

export interface CallForkStartedWebhookEvent {
  data?: CallForkStarted;
}

export interface CallForkStoppedWebhookEvent {
  data?: CallForkStopped;
}

export interface CallGatherEndedWebhookEvent {
  data?: CallGatherEnded;
}

export interface CallHangupWebhookEvent {
  data?: CallHangup;
}

export interface CallHoldWebhookEvent {
  data?: CallHoldWebhookEvent.Data;
}

export namespace CallHoldWebhookEvent {
  export interface Data {
    /**
     * Identifies the type of resource.
     */
    id?: string;

    /**
     * The type of event being delivered.
     */
    event_type?: 'call.hold';

    /**
     * ISO 8601 datetime of when the event occurred.
     */
    occurred_at?: string;

    payload?: Data.Payload;

    /**
     * Identifies the type of the resource.
     */
    record_type?: 'event';
  }

  export namespace Data {
    export interface Payload {
      /**
       * Call ID used to issue commands via Call Control API.
       */
      call_control_id?: string;

      /**
       * ID that is unique to the call and can be used to correlate webhook events.
       */
      call_leg_id?: string;

      /**
       * ID that is unique to the call session and can be used to correlate webhook
       * events. Call session is a group of related call legs that logically belong to
       * the same phone call, e.g. an inbound and outbound leg of a transferred call.
       */
      call_session_id?: string;

      /**
       * State received from a command.
       */
      client_state?: string;

      /**
       * Call Control App ID (formerly Telnyx connection ID) used in the call.
       */
      connection_id?: string;

      /**
       * Number or SIP URI placing the call.
       */
      from?: string;

      /**
       * Destination number or SIP URI of the call.
       */
      to?: string;
    }
  }
}

export interface CallInitiatedWebhookEvent {
  data?: CallInitiated;
}

export interface CallLeftQueueWebhookEvent {
  data?: CallLeftQueue;
}

export interface CallMachineDetectionEndedWebhookEvent {
  data?: CallMachineDetectionEnded;
}

export interface CallMachineGreetingEndedWebhookEvent {
  data?: CallMachineGreetingEnded;
}

export interface CallMachinePremiumCallScreeningDetectedWebhookEvent {
  data?: CallMachinePremiumCallScreeningDetectedWebhookEvent.Data;
}

export namespace CallMachinePremiumCallScreeningDetectedWebhookEvent {
  export interface Data {
    /**
     * Identifies the type of resource.
     */
    id?: string;

    /**
     * The type of event being delivered.
     */
    event_type?: 'call.machine.premium.call_screening.detected';

    /**
     * ISO 8601 datetime of when the event occurred.
     */
    occurred_at?: string;

    payload?: Data.Payload;

    /**
     * Identifies the type of the resource.
     */
    record_type?: 'event';
  }

  export namespace Data {
    export interface Payload {
      /**
       * Call ID used to issue commands via Call Control API.
       */
      call_control_id?: string;

      /**
       * ID that is unique to the call and can be used to correlate webhook events.
       */
      call_leg_id?: string;

      /**
       * ID that is unique to the call session and can be used to correlate webhook
       * events. Call session is a group of related call legs that logically belong to
       * the same phone call, e.g. an inbound and outbound leg of a transferred call.
       */
      call_session_id?: string;

      /**
       * State received from a command.
       */
      client_state?: string;

      /**
       * Call Control App ID (formerly Telnyx connection ID) used in the call.
       */
      connection_id?: string;

      /**
       * Number or SIP URI placing the call.
       */
      from?: string;

      /**
       * Apple Call Screening detection result. Sent when an Apple Call Screening tone is
       * detected; Premium Answering Machine Detection is restarted on the screened call
       * afterwards.
       */
      result?: 'screening';

      /**
       * Destination number or SIP URI of the call.
       */
      to?: string;
    }
  }
}

export interface CallMachinePremiumDetectionEndedWebhookEvent {
  data?: CallMachinePremiumDetectionEnded;
}

export interface CallMachinePremiumDetectionStartedWebhookEvent {
  data?: CallMachinePremiumDetectionStartedWebhookEvent.Data;
}

export namespace CallMachinePremiumDetectionStartedWebhookEvent {
  export interface Data {
    /**
     * Identifies the type of resource.
     */
    id?: string;

    /**
     * The type of event being delivered.
     */
    event_type?: 'call.machine.premium.detection.started';

    /**
     * ISO 8601 datetime of when the event occurred.
     */
    occurred_at?: string;

    payload?: Data.Payload;

    /**
     * Identifies the type of the resource.
     */
    record_type?: 'event';
  }

  export namespace Data {
    export interface Payload {
      /**
       * Call ID used to issue commands via Call Control API.
       */
      call_control_id?: string;

      /**
       * ID that is unique to the call and can be used to correlate webhook events.
       */
      call_leg_id?: string;

      /**
       * ID that is unique to the call session and can be used to correlate webhook
       * events. Call session is a group of related call legs that logically belong to
       * the same phone call, e.g. an inbound and outbound leg of a transferred call.
       */
      call_session_id?: string;

      /**
       * State received from a command.
       */
      client_state?: string;

      /**
       * Call Control App ID (formerly Telnyx connection ID) used in the call.
       */
      connection_id?: string;

      /**
       * Number or SIP URI placing the call.
       */
      from?: string;

      /**
       * Destination number or SIP URI of the call.
       */
      to?: string;
    }
  }
}

export interface CallMachinePremiumGreetingEndedWebhookEvent {
  data?: CallMachinePremiumGreetingEnded;
}

export interface CallPaymentCompletedWebhookEvent {
  data?: CallPaymentCompletedWebhookEvent.Data;
}

export namespace CallPaymentCompletedWebhookEvent {
  export interface Data {
    /**
     * Unique identifier for the event.
     */
    id?: string;

    /**
     * The type of event being delivered.
     */
    event_type?: 'call.payment.completed';

    /**
     * ISO 8601 datetime when the event occurred.
     */
    occurred_at?: string;

    payload?: Data.Payload;

    /**
     * Identifies the type of the resource.
     */
    record_type?: 'event';
  }

  export namespace Data {
    export interface Payload {
      /**
       * Masked bank account number with only the last two digits visible.
       */
      bank_account_number?: string;

      /**
       * Bank account type, when available.
       */
      bank_account_type?: string;

      /**
       * Bank routing number collected from the caller.
       */
      bank_routing_number?: string;

      /**
       * Call ID used to issue commands via Call Control API.
       */
      call_control_id?: string;

      /**
       * ID unique to the call leg.
       */
      call_leg_id?: string;

      /**
       * ID shared by related call legs in the same call session.
       */
      call_session_id?: string;

      /**
       * Charge identifier returned for a successful charge transaction.
       */
      charge_id?: string;

      /**
       * Base64-encoded state received from the command.
       */
      client_state?: string;

      /**
       * Call Control App ID used in the call.
       */
      connection_id?: string;

      /**
       * Additional connector error information, when supplied by the processor.
       */
      connector_error?: string | { [key: string]: unknown };

      /**
       * Card expiration date in MMYY format.
       */
      expiration_date?: string;

      /**
       * Number or SIP URI placing the call.
       */
      from?: string;

      /**
       * Error code returned by the payment connector or processor.
       */
      pay_error_code?: string;

      /**
       * Masked card number with only the last four digits visible.
       */
      payment_card_number?: string;

      /**
       * Billing postal code collected from the caller.
       */
      payment_card_postal_code?: string;

      /**
       * Detected card type. Present only for the recognized card brands listed below.
       */
      payment_card_type?:
        | 'visa'
        | 'mastercard'
        | 'amex'
        | 'optima'
        | 'discover'
        | 'diners-club'
        | 'jcb'
        | 'maestro'
        | 'enroute';

      /**
       * Payment confirmation code returned by the processor, when available.
       */
      payment_confirmation_code?: string;

      /**
       * Name of the Pay connector used.
       */
      payment_connector?: string;

      /**
       * Step-level or processor error associated with the final result.
       */
      payment_error?: string;

      /**
       * Payment method being collected.
       */
      payment_method?: 'credit-card' | 'ach-debit';

      /**
       * Final Pay session result.
       */
      result?:
        | 'success'
        | 'payment-connector-error'
        | 'internal-error'
        | 'too-many-failed-attempts'
        | 'cancelled';

      /**
       * Fully masked card security code.
       */
      security_code?: string;

      /**
       * Destination number or SIP URI of the call.
       */
      to?: string;

      /**
       * Token identifier returned for a successful tokenize transaction.
       */
      token_id?: string;
    }
  }
}

export interface CallPaymentProgressWebhookEvent {
  data?: CallPaymentProgressWebhookEvent.Data;
}

export namespace CallPaymentProgressWebhookEvent {
  export interface Data {
    /**
     * Unique identifier for the event.
     */
    id?: string;

    /**
     * The type of event being delivered.
     */
    event_type?: 'call.payment.progress';

    /**
     * ISO 8601 datetime when the event occurred.
     */
    occurred_at?: string;

    payload?: Data.Payload;

    /**
     * Identifies the type of the resource.
     */
    record_type?: 'event';
  }

  export namespace Data {
    export interface Payload {
      /**
       * Current 1-based attempt number for the step.
       */
      attempt?: number;

      /**
       * Masked bank account number with only the last two digits visible.
       */
      bank_account_number?: string;

      /**
       * Bank account type, when available.
       */
      bank_account_type?: string;

      /**
       * Bank routing number collected from the caller.
       */
      bank_routing_number?: string;

      /**
       * Call ID used to issue commands via Call Control API.
       */
      call_control_id?: string;

      /**
       * ID unique to the call leg.
       */
      call_leg_id?: string;

      /**
       * ID shared by related call legs in the same call session.
       */
      call_session_id?: string;

      /**
       * Base64-encoded state received from the command.
       */
      client_state?: string;

      /**
       * Call Control App ID used in the call.
       */
      connection_id?: string;

      /**
       * Step-level error when payment collection fails.
       */
      error_type?:
        | 'timeout'
        | 'invalid-card-number'
        | 'invalid-card-type'
        | 'invalid-date'
        | 'invalid-security-code'
        | 'invalid-postal-code'
        | 'invalid-bank-routing-number'
        | 'invalid-bank-account-number'
        | 'input-matching-failed';

      /**
       * Card expiration date in MMYY format.
       */
      expiration_date?: string;

      /**
       * Number or SIP URI placing the call.
       */
      from?: string;

      /**
       * Masked card number with only the last four digits visible.
       */
      payment_card_number?: string;

      /**
       * Billing postal code collected from the caller.
       */
      payment_card_postal_code?: string;

      /**
       * Detected card type. Present only for the recognized card brands listed below.
       */
      payment_card_type?:
        | 'visa'
        | 'mastercard'
        | 'amex'
        | 'optima'
        | 'discover'
        | 'diners-club'
        | 'jcb'
        | 'maestro'
        | 'enroute';

      /**
       * Name of the Pay connector used.
       */
      payment_connector?: string;

      /**
       * Payment method being collected.
       */
      payment_method?: 'credit-card' | 'ach-debit';

      /**
       * Status of the current payment step.
       */
      payment_status?: 'completed' | 'failed' | 'processing';

      /**
       * Current payment collection or processing step.
       */
      payment_step?:
        | 'payment-card-number'
        | 'expiration-date'
        | 'postal-code'
        | 'security-code'
        | 'bank-routing-number'
        | 'bank-account-number'
        | 'payment-processing';

      /**
       * Fully masked card security code.
       */
      security_code?: string;

      /**
       * Destination number or SIP URI of the call.
       */
      to?: string;
    }
  }
}

export interface CallPlaybackEndedWebhookEvent {
  data?: CallPlaybackEnded;
}

export interface CallPlaybackStartedWebhookEvent {
  data?: CallPlaybackStarted;
}

export interface CallRecordingErrorWebhookEvent {
  data?: CallRecordingError;
}

export interface CallRecordingSavedWebhookEvent {
  data?: CallRecordingSaved;
}

export interface CallRecordingTranscriptionSavedWebhookEvent {
  data?: CallRecordingTranscriptionSaved;
}

export interface CallReferCompletedWebhookEvent {
  data?: CallReferCompleted;
}

export interface CallReferFailedWebhookEvent {
  data?: CallReferFailed;
}

export interface CallReferStartedWebhookEvent {
  data?: CallReferStarted;
}

export interface CallSiprecFailedWebhookEvent {
  data?: CallSiprecFailed;
}

export interface CallSiprecStartedWebhookEvent {
  data?: CallSiprecStarted;
}

export interface CallSiprecStoppedWebhookEvent {
  data?: CallSiprecStopped;
}

export interface CallSpeakEndedWebhookEvent {
  data?: CallSpeakEnded;
}

export interface CallSpeakStartedWebhookEvent {
  data?: CallSpeakStarted;
}

export interface CallStreamingFailedWebhookEvent {
  data?: CallStreamingFailed;
}

export interface CallStreamingStartedWebhookEvent {
  data?: CallStreamingStarted;
}

export interface CallStreamingStoppedWebhookEvent {
  data?: CallStreamingStopped;
}

export interface CallUnholdWebhookEvent {
  data?: CallUnholdWebhookEvent.Data;
}

export namespace CallUnholdWebhookEvent {
  export interface Data {
    /**
     * Identifies the type of resource.
     */
    id?: string;

    /**
     * The type of event being delivered.
     */
    event_type?: 'call.unhold';

    /**
     * ISO 8601 datetime of when the event occurred.
     */
    occurred_at?: string;

    payload?: Data.Payload;

    /**
     * Identifies the type of the resource.
     */
    record_type?: 'event';
  }

  export namespace Data {
    export interface Payload {
      /**
       * Call ID used to issue commands via Call Control API.
       */
      call_control_id?: string;

      /**
       * ID that is unique to the call and can be used to correlate webhook events.
       */
      call_leg_id?: string;

      /**
       * ID that is unique to the call session and can be used to correlate webhook
       * events. Call session is a group of related call legs that logically belong to
       * the same phone call, e.g. an inbound and outbound leg of a transferred call.
       */
      call_session_id?: string;

      /**
       * State received from a command.
       */
      client_state?: string;

      /**
       * Call Control App ID (formerly Telnyx connection ID) used in the call.
       */
      connection_id?: string;

      /**
       * Number or SIP URI placing the call.
       */
      from?: string;

      /**
       * Destination number or SIP URI of the call.
       */
      to?: string;
    }
  }
}

export interface ConferenceCreatedWebhookEvent {
  data?: ConferenceCreated;
}

export interface ConferenceEndedWebhookEvent {
  data?: ConferenceEnded;
}

export interface ConferenceParticipantJoinedWebhookEvent {
  data?: ConferenceParticipantJoined;
}

export interface ConferenceParticipantLeftWebhookEvent {
  data?: ConferenceParticipantLeft;
}

export interface ConferenceParticipantPlaybackEndedWebhookEvent {
  data?: ConferenceParticipantPlaybackEnded;
}

export interface ConferenceParticipantPlaybackStartedWebhookEvent {
  data?: ConferenceParticipantPlaybackStarted;
}

export interface ConferenceParticipantSpeakEndedWebhookEvent {
  data?: ConferenceParticipantSpeakEnded;
}

export interface ConferenceParticipantSpeakStartedWebhookEvent {
  data?: ConferenceParticipantSpeakStarted;
}

export interface ConferencePlaybackEndedWebhookEvent {
  data?: ConferencePlaybackEnded;
}

export interface ConferencePlaybackStartedWebhookEvent {
  data?: ConferencePlaybackStarted;
}

export interface ConferenceRecordingSavedWebhookEvent {
  data?: ConferenceRecordingSaved;
}

export interface ConferenceSpeakEndedWebhookEvent {
  data?: ConferenceSpeakEnded;
}

export interface ConferenceSpeakStartedWebhookEvent {
  data?: ConferenceSpeakStarted;
}

export interface DeliveryUpdateWebhookEvent {
  data?: OutboundMessage;

  meta?: DeliveryUpdateWebhookEvent.Meta;
}

export namespace DeliveryUpdateWebhookEvent {
  export interface Meta {
    /**
     * Number of attempts to deliver the webhook event.
     */
    attempt?: number;

    /**
     * The webhook URL the event was delivered to.
     */
    delivered_to?: string;
  }
}

export interface HostedNumberOrderEventWebhookEvent {
  data?: HostedNumberOrderEventWebhookEvent.Data;
}

export namespace HostedNumberOrderEventWebhookEvent {
  export interface Data {
    /**
     * Unique identifier for the event.
     */
    id?: string;

    /**
     * The type of event being delivered. Internal transfer events are only emitted for
     * orders where the numbers are already active on another Telnyx account.
     */
    event_type?:
      | 'messaging_hosted_numbers_orders.created'
      | 'messaging_hosted_numbers_orders.updated'
      | 'messaging_hosted_numbers_orders.deleted'
      | 'messaging_hosted_numbers_orders.internal_transfer_detected'
      | 'messaging_hosted_numbers_orders.internal_transfer_approval_requested'
      | 'messaging_hosted_numbers_orders.internal_transfer_approved'
      | 'messaging_hosted_numbers_orders.internal_transfer_rejected'
      | 'messaging_hosted_numbers_orders.internal_transfer_auto_approved';

    /**
     * ISO 8601 formatted date indicating when the event was generated.
     */
    occurred_at?: string;

    /**
     * Payload delivered with every messaging*hosted_numbers_orders.\* event.
     * `approval_deadline` and `decision` are meaningful only for
     * `internal_transfer*\*` events.
     */
    payload?: Data.Payload;

    /**
     * Identifies the type of the resource.
     */
    record_type?: 'event';
  }

  export namespace Data {
    /**
     * Payload delivered with every messaging*hosted_numbers_orders.\* event.
     * `approval_deadline` and `decision` are meaningful only for
     * `internal_transfer*\*` events.
     */
    export interface Payload {
      /**
       * Unix timestamp (seconds) by which the losing organization must respond before
       * auto-approval. Populated on internal-transfer events once an approval window has
       * been issued.
       */
      approval_deadline?: number | null;

      /**
       * Approval decision for the internal transfer. Defaults to `pending` for
       * non-internal-transfer events.
       */
      decision?: 'pending' | 'approved' | 'rejected';

      numbers?: Array<Payload.Number>;

      /**
       * The ID of the hosted number order.
       */
      order_id?: string;

      /**
       * Current status of the order.
       */
      order_status?:
        | 'pending'
        | 'provisioning'
        | 'successful'
        | 'failed'
        | 'deleted'
        | 'carrier_rejected'
        | 'compliance_review_failed'
        | 'incomplete_documentation'
        | 'incorrect_billing_information'
        | 'ineligible_carrier'
        | 'loa_file_invalid'
        | 'loa_file_successful';

      /**
       * The messaging profile associated with the order.
       */
      profile_id?: string;

      /**
       * The organization that owns the order.
       */
      user_id?: string;
    }

    export namespace Payload {
      export interface Number {
        /**
         * Current status of this phone number within the order.
         */
        status?:
          | 'deleted'
          | 'failed'
          | 'failed_activation'
          | 'failed_carrier_rejected'
          | 'failed_ineligible_carrier'
          | 'failed_number_already_hosted'
          | 'failed_number_not_found'
          | 'failed_ownership_verification'
          | 'failed_timeout'
          | 'ownership_successful'
          | 'pending'
          | 'provisioning'
          | 'successful';

        /**
         * Phone number in +E.164 format.
         */
        value?: string;
      }
    }
  }
}

export interface InboundMessageWebhookEvent {
  data?: MessagingInboundMessage;
}

export interface NumberReputationExternalVerificationStatusChangedWebhookEvent {
  data: NumberReputationExternalVerificationStatusChangedWebhookEvent.Data;

  meta: NumberReputationExternalVerificationStatusChangedWebhookEvent.Meta;
}

export namespace NumberReputationExternalVerificationStatusChangedWebhookEvent {
  export interface Data {
    /**
     * Identifies the event; the same id is reused if the event is redelivered.
     */
    id: string;

    event_type: 'number_reputation.external_verification.status_changed';

    occurred_at: string;

    payload: Data.Payload;

    record_type: 'event';
  }

  export namespace Data {
    export interface Payload {
      enterprise_id: string;

      record_type: 'reputation_external_verification';

      /**
       * When the review decision was made. Always set: this event is only sent after a
       * review.
       */
      reviewed_at: string;

      /**
       * The review outcome. `pending` is never delivered: the event is sent only once
       * the proof is reviewed.
       */
      status: 'approved' | 'rejected';

      /**
       * Set only when `status` is `rejected`.
       */
      rejection_reason?: string | null;
    }
  }

  export interface Meta {
    attempt: number;

    delivered_to: string;
  }
}

export interface NumberReputationNumberFlaggedWebhookEvent {
  data: NumberReputationNumberFlaggedWebhookEvent.Data;

  meta: NumberReputationNumberFlaggedWebhookEvent.Meta;
}

export namespace NumberReputationNumberFlaggedWebhookEvent {
  export interface Data {
    /**
     * Identifies the event; the same id is reused if the event is redelivered.
     */
    id: string;

    event_type: 'number_reputation.number.flagged';

    occurred_at: string;

    payload: Data.Payload;

    record_type: 'event';
  }

  export namespace Data {
    export interface Payload {
      /**
       * Confirm ownership before this time or the number is removed (carrier change) or
       * flagged (re-verification).
       */
      confirm_by: string;

      enterprise_id: string;

      /**
       * `carrier_changed`: the number moved to a different carrier.
       * `reverification_due`: the periodic ownership re-verification is due.
       */
      flag_reason: 'carrier_changed' | 'reverification_due';

      ownership_status: 'pending_confirmation';

      phone_number: string;

      record_type: 'reputation_phone_number';

      /**
       * Where the phone number is hosted. `telnyx`: in your Telnyx inventory.
       * `external`: a number you own that is hosted with another provider.
       */
      source: NumbersAPI.ReputationNumberSource;
    }
  }

  export interface Meta {
    attempt: number;

    delivered_to: string;
  }
}

export interface NumberReputationNumberRemovedWebhookEvent {
  data: NumberReputationNumberRemovedWebhookEvent.Data;

  meta: NumberReputationNumberRemovedWebhookEvent.Meta;
}

export namespace NumberReputationNumberRemovedWebhookEvent {
  export interface Data {
    /**
     * Identifies the event; the same id is reused if the event is redelivered.
     */
    id: string;

    event_type: 'number_reputation.number.removed';

    occurred_at: string;

    payload: Data.Payload;

    record_type: 'event';
  }

  export namespace Data {
    export interface Payload {
      enterprise_id: string;

      ownership_status: 'removed';

      phone_number: string;

      record_type: 'reputation_phone_number';

      /**
       * `ported_away`: you confirmed you no longer own it after a carrier change.
       * `unconfirmed_ownership`: the confirmation deadline passed. `reassigned`: the
       * number was reported as permanently disconnected. `customer_reported`: you
       * reported that you no longer own it. Removing a number yourself with `DELETE`
       * sends no event.
       */
      removal_reason: 'ported_away' | 'unconfirmed_ownership' | 'reassigned' | 'customer_reported';

      removed_at: string;

      /**
       * Where the phone number is hosted. `telnyx`: in your Telnyx inventory.
       * `external`: a number you own that is hosted with another provider.
       */
      source: NumbersAPI.ReputationNumberSource;
    }
  }

  export interface Meta {
    attempt: number;

    delivered_to: string;
  }
}

export interface RecordingDeletedWebhookEvent {
  /**
   * Unique event id; deduplicate deliveries on it.
   */
  id: string;

  data: RecordingDeletedWebhookEvent.Data;

  /**
   * Event type.
   */
  event: 'recording.deleted';

  /**
   * When the event occurred.
   */
  occurred_at: string;

  /**
   * Envelope version.
   */
  version: string;
}

export namespace RecordingDeletedWebhookEvent {
  export interface Data {
    /**
     * When the recording became due for deletion.
     */
    delete_after: string;

    /**
     * When the deletion completed.
     */
    deleted_at: string;

    reason: 'retention';

    session_id: string;
  }
}

export interface RecordingDeletionFailedWebhookEvent {
  /**
   * Unique event id; deduplicate deliveries on it.
   */
  id: string;

  data: RecordingDeletionFailedWebhookEvent.Data;

  /**
   * Event type.
   */
  event: 'recording.deletion_failed';

  /**
   * When the event occurred.
   */
  occurred_at: string;

  /**
   * Envelope version.
   */
  version: string;
}

export namespace RecordingDeletionFailedWebhookEvent {
  export interface Data {
    /**
     * When the recording became due for deletion.
     */
    delete_after: string;

    failure_reason:
      | 'provider_error_4xx'
      | 'provider_error_5xx'
      | 'provider_error_network'
      | 'provider_deletion_unsupported'
      | 'storage_access_denied'
      | 'storage_unavailable'
      | 'storage_not_configured'
      | 'recording_lookup_unavailable'
      | 'export_pending'
      | 'object_changed'
      | 'unexpected_object_key'
      | 'service_destination_unsupported';

    reason: 'retention';

    session_id: string;
  }
}

export interface RecordingExportFailedWebhookEvent {
  /**
   * Unique event id; deduplicate deliveries on it.
   */
  id: string;

  data: RecordingExportFailedWebhookEvent.Data;

  /**
   * Event type.
   */
  event: 'recording.export_failed';

  /**
   * When the event occurred.
   */
  occurred_at: string;

  /**
   * Envelope version.
   */
  version: string;
}

export namespace RecordingExportFailedWebhookEvent {
  export interface Data {
    bucket: string;

    key: string;

    reason:
      | 'invalid_target'
      | 'invalid_media'
      | 'source_changed'
      | 'source_unavailable'
      | 'too_large'
      | 'storage_unavailable'
      | 'object_conflict'
      | 'verification_failed'
      | 'worker_lost'
      | 'internal_error';

    region: string;

    session_id: string;

    type: 'video';
  }
}

export interface RecordingExportedWebhookEvent {
  /**
   * Unique event id; deduplicate deliveries on it.
   */
  id: string;

  data: RecordingExportedWebhookEvent.Data;

  /**
   * Event type.
   */
  event: 'recording.exported';

  /**
   * When the event occurred.
   */
  occurred_at: string;

  /**
   * Envelope version.
   */
  version: string;
}

export namespace RecordingExportedWebhookEvent {
  export interface Data {
    bucket: string;

    bytes: number;

    key: string;

    region: string;

    session_id: string;

    sha256: string;

    type: 'video';
  }
}

export interface ReplacedLinkClickWebhookEvent {
  data?: ReplacedLinkClick;
}

export interface SessionStatusChangedWebhookEvent {
  /**
   * Unique event id; deduplicate deliveries on it.
   */
  id: string;

  /**
   * Status transition details.
   */
  data: SessionStatusChangedWebhookEvent.Data;

  /**
   * Event type.
   */
  event: 'session.status_changed';

  /**
   * When the event occurred.
   */
  occurred_at: string;

  /**
   * Envelope version.
   */
  version: string;
}

export namespace SessionStatusChangedWebhookEvent {
  /**
   * Status transition details.
   */
  export interface Data {
    /**
     * Whether the session is recording at this lifecycle edge.
     */
    recording: boolean;

    /**
     * The meeting session this event belongs to.
     */
    session_id: string;

    /**
     * The new session status.
     */
    status: string;

    /**
     * Additional detail about the status (for example `cancelled`), or null.
     */
    status_detail: string | null;

    /**
     * Previous lifecycle status, when supplied.
     */
    previous_status?:
      | 'scheduled'
      | 'joining'
      | 'waiting_for_admission'
      | 'active'
      | 'leaving'
      | 'ended'
      | 'failed'
      | 'admission_denied';
  }
}

export interface TranscriptCompletedWebhookEvent {
  /**
   * Unique event id; deduplicate deliveries on it.
   */
  id: string;

  /**
   * Finalized transcript details.
   */
  data: TranscriptCompletedWebhookEvent.Data;

  /**
   * Event type.
   */
  event: 'transcript.completed';

  /**
   * When the event occurred.
   */
  occurred_at: string;

  /**
   * Envelope version.
   */
  version: string;
}

export namespace TranscriptCompletedWebhookEvent {
  /**
   * Finalized transcript details.
   */
  export interface Data {
    /**
     * Session end time, or null when unavailable.
     */
    ended_at: string | null;

    /**
     * Last transcript segment sequence number, or null for an empty transcript.
     */
    last_seq: number | null;

    /**
     * Number of transcript segments observed during finalization.
     */
    segment_count: number;

    /**
     * The meeting session this event belongs to.
     */
    session_id: string;
  }
}

export interface TranscriptDeletedWebhookEvent {
  /**
   * Unique event id; deduplicate deliveries on it.
   */
  id: string;

  data: TranscriptDeletedWebhookEvent.Data;

  /**
   * Event type.
   */
  event: 'transcript.deleted';

  /**
   * When the event occurred.
   */
  occurred_at: string;

  /**
   * Envelope version.
   */
  version: string;
}

export namespace TranscriptDeletedWebhookEvent {
  export interface Data {
    /**
     * When the transcript was deleted.
     */
    deleted_at: string;

    /**
     * Transcript segments removed.
     */
    segment_count: number;

    session_id: string;
  }
}

export interface TranscriptionWebhookEvent {
  data?: Transcription;
}

export interface WhatsappWabaAddedWebhookEvent {
  data: WhatsappWabaAddedWebhookEvent.Data;
}

export namespace WhatsappWabaAddedWebhookEvent {
  export interface Data {
    id: string;

    event_type: 'whatsapp.waba_added';

    occurred_at: string;

    payload: Data.Payload;

    record_type: 'event';
  }

  export namespace Data {
    export interface Payload {
      /**
       * Signup session ID.
       */
      event_id: string;

      record_type: 'waba_account_added';

      /**
       * Signup session outcome.
       */
      status: 'SUCCESS' | 'FAILURE';

      /**
       * Meta WhatsApp Business Account identifier.
       */
      waba_id: string;

      /**
       * Errors recorded during provisioning.
       */
      errors?: Array<string>;

      /**
       * ID of the hosted signup URL that produced the session. Omitted for sessions not
       * started from a hosted signup URL.
       */
      hosted_signup_id?: string;

      /**
       * Phone numbers found on the WABA. Omitted for standard sessions started with a
       * phone_number_id, and for sessions that fail before Telnyx fetches the numbers.
       */
      phone_numbers?: Array<string>;
    }
  }
}

export type UnsafeUnwrapWebhookEvent =
  | CallAIGatherEndedWebhookEvent
  | CallAIGatherMessageHistoryUpdatedWebhookEvent
  | CallAIGatherPartialResultsWebhookEvent
  | ArtifactCompletedWebhookEvent
  | ArtifactFailedWebhookEvent
  | CallAnalyzedWebhookEvent
  | CallAnsweredWebhookEvent
  | CallBridgedWebhookEvent
  | CallConversationCreatedWebhookEvent
  | CallConversationEndedWebhookEvent
  | CallConversationInsightsGeneratedWebhookEvent
  | CallConversationMessagesAddedWebhookEvent
  | CallConversationStartFailedWebhookEvent
  | CallCostWebhookEvent
  | CallDeepfakeDetectionErrorWebhookEvent
  | CallDeepfakeDetectionResultWebhookEvent
  | CallDtmfReceivedWebhookEvent
  | CallEnqueuedWebhookEvent
  | CallForkStartedWebhookEvent
  | CallForkStoppedWebhookEvent
  | CallGatherEndedWebhookEvent
  | CallHangupWebhookEvent
  | CallHoldWebhookEvent
  | CallInitiatedWebhookEvent
  | CallLeftQueueWebhookEvent
  | CallMachineDetectionEndedWebhookEvent
  | CallMachineGreetingEndedWebhookEvent
  | CallMachinePremiumCallScreeningDetectedWebhookEvent
  | CallMachinePremiumDetectionEndedWebhookEvent
  | CallMachinePremiumDetectionStartedWebhookEvent
  | CallMachinePremiumGreetingEndedWebhookEvent
  | CallPaymentCompletedWebhookEvent
  | CallPaymentProgressWebhookEvent
  | CallPlaybackEndedWebhookEvent
  | CallPlaybackStartedWebhookEvent
  | CallRecordingErrorWebhookEvent
  | CallRecordingSavedWebhookEvent
  | CallRecordingTranscriptionSavedWebhookEvent
  | CallReferCompletedWebhookEvent
  | CallReferFailedWebhookEvent
  | CallReferStartedWebhookEvent
  | CallSiprecFailedWebhookEvent
  | CallSiprecStartedWebhookEvent
  | CallSiprecStoppedWebhookEvent
  | CallSpeakEndedWebhookEvent
  | CallSpeakStartedWebhookEvent
  | CallStreamingFailedWebhookEvent
  | CallStreamingStartedWebhookEvent
  | CallStreamingStoppedWebhookEvent
  | CallUnholdWebhookEvent
  | CampaignStatusUpdate
  | ConferenceCreatedWebhookEvent
  | ConferenceEndedWebhookEvent
  | ConferenceFloorChanged
  | ConferenceParticipantJoinedWebhookEvent
  | ConferenceParticipantLeftWebhookEvent
  | ConferenceParticipantPlaybackEndedWebhookEvent
  | ConferenceParticipantPlaybackStartedWebhookEvent
  | ConferenceParticipantSpeakEndedWebhookEvent
  | ConferenceParticipantSpeakStartedWebhookEvent
  | ConferencePlaybackEndedWebhookEvent
  | ConferencePlaybackStartedWebhookEvent
  | ConferenceRecordingSavedWebhookEvent
  | ConferenceSpeakEndedWebhookEvent
  | ConferenceSpeakStartedWebhookEvent
  | DeliveryUpdateWebhookEvent
  | FaxDelivered
  | FaxFailed
  | FaxMediaProcessed
  | FaxQueued
  | FaxSendingStarted
  | HostedNumberOrderEventWebhookEvent
  | InboundMessageWebhookEvent
  | NumberOrderStatusUpdate
  | NumberReputationExternalVerificationStatusChangedWebhookEvent
  | NumberReputationNumberFlaggedWebhookEvent
  | NumberReputationNumberRemovedWebhookEvent
  | RecordingDeletedWebhookEvent
  | RecordingDeletionFailedWebhookEvent
  | RecordingExportFailedWebhookEvent
  | RecordingExportedWebhookEvent
  | ReplacedLinkClickWebhookEvent
  | SessionStatusChangedWebhookEvent
  | TranscriptCompletedWebhookEvent
  | TranscriptDeletedWebhookEvent
  | TranscriptionWebhookEvent
  | WhatsappAccountUpdate
  | WhatsappMessageEcho
  | WhatsappWabaAddedWebhookEvent;

export type UnwrapWebhookEvent =
  | CallAIGatherEndedWebhookEvent
  | CallAIGatherMessageHistoryUpdatedWebhookEvent
  | CallAIGatherPartialResultsWebhookEvent
  | ArtifactCompletedWebhookEvent
  | ArtifactFailedWebhookEvent
  | CallAnalyzedWebhookEvent
  | CallAnsweredWebhookEvent
  | CallBridgedWebhookEvent
  | CallConversationCreatedWebhookEvent
  | CallConversationEndedWebhookEvent
  | CallConversationInsightsGeneratedWebhookEvent
  | CallConversationMessagesAddedWebhookEvent
  | CallConversationStartFailedWebhookEvent
  | CallCostWebhookEvent
  | CallDeepfakeDetectionErrorWebhookEvent
  | CallDeepfakeDetectionResultWebhookEvent
  | CallDtmfReceivedWebhookEvent
  | CallEnqueuedWebhookEvent
  | CallForkStartedWebhookEvent
  | CallForkStoppedWebhookEvent
  | CallGatherEndedWebhookEvent
  | CallHangupWebhookEvent
  | CallHoldWebhookEvent
  | CallInitiatedWebhookEvent
  | CallLeftQueueWebhookEvent
  | CallMachineDetectionEndedWebhookEvent
  | CallMachineGreetingEndedWebhookEvent
  | CallMachinePremiumCallScreeningDetectedWebhookEvent
  | CallMachinePremiumDetectionEndedWebhookEvent
  | CallMachinePremiumDetectionStartedWebhookEvent
  | CallMachinePremiumGreetingEndedWebhookEvent
  | CallPaymentCompletedWebhookEvent
  | CallPaymentProgressWebhookEvent
  | CallPlaybackEndedWebhookEvent
  | CallPlaybackStartedWebhookEvent
  | CallRecordingErrorWebhookEvent
  | CallRecordingSavedWebhookEvent
  | CallRecordingTranscriptionSavedWebhookEvent
  | CallReferCompletedWebhookEvent
  | CallReferFailedWebhookEvent
  | CallReferStartedWebhookEvent
  | CallSiprecFailedWebhookEvent
  | CallSiprecStartedWebhookEvent
  | CallSiprecStoppedWebhookEvent
  | CallSpeakEndedWebhookEvent
  | CallSpeakStartedWebhookEvent
  | CallStreamingFailedWebhookEvent
  | CallStreamingStartedWebhookEvent
  | CallStreamingStoppedWebhookEvent
  | CallUnholdWebhookEvent
  | CampaignStatusUpdate
  | ConferenceCreatedWebhookEvent
  | ConferenceEndedWebhookEvent
  | ConferenceFloorChanged
  | ConferenceParticipantJoinedWebhookEvent
  | ConferenceParticipantLeftWebhookEvent
  | ConferenceParticipantPlaybackEndedWebhookEvent
  | ConferenceParticipantPlaybackStartedWebhookEvent
  | ConferenceParticipantSpeakEndedWebhookEvent
  | ConferenceParticipantSpeakStartedWebhookEvent
  | ConferencePlaybackEndedWebhookEvent
  | ConferencePlaybackStartedWebhookEvent
  | ConferenceRecordingSavedWebhookEvent
  | ConferenceSpeakEndedWebhookEvent
  | ConferenceSpeakStartedWebhookEvent
  | DeliveryUpdateWebhookEvent
  | FaxDelivered
  | FaxFailed
  | FaxMediaProcessed
  | FaxQueued
  | FaxSendingStarted
  | HostedNumberOrderEventWebhookEvent
  | InboundMessageWebhookEvent
  | NumberOrderStatusUpdate
  | NumberReputationExternalVerificationStatusChangedWebhookEvent
  | NumberReputationNumberFlaggedWebhookEvent
  | NumberReputationNumberRemovedWebhookEvent
  | RecordingDeletedWebhookEvent
  | RecordingDeletionFailedWebhookEvent
  | RecordingExportFailedWebhookEvent
  | RecordingExportedWebhookEvent
  | ReplacedLinkClickWebhookEvent
  | SessionStatusChangedWebhookEvent
  | TranscriptCompletedWebhookEvent
  | TranscriptDeletedWebhookEvent
  | TranscriptionWebhookEvent
  | WhatsappAccountUpdate
  | WhatsappMessageEcho
  | WhatsappWabaAddedWebhookEvent;

export declare namespace Webhooks {
  export {
    type CallAIGatherEnded as CallAIGatherEnded,
    type CallAIGatherMessageHistoryUpdated as CallAIGatherMessageHistoryUpdated,
    type CallAIGatherPartialResults as CallAIGatherPartialResults,
    type CallAnswered as CallAnswered,
    type CallBridged as CallBridged,
    type CallConversationEnded as CallConversationEnded,
    type CallConversationInsightsGenerated as CallConversationInsightsGenerated,
    type CallDtmfReceived as CallDtmfReceived,
    type CallEnqueued as CallEnqueued,
    type CallForkStarted as CallForkStarted,
    type CallForkStopped as CallForkStopped,
    type CallGatherEnded as CallGatherEnded,
    type CallHangup as CallHangup,
    type CallInitiated as CallInitiated,
    type CallLeftQueue as CallLeftQueue,
    type CallMachineDetectionEnded as CallMachineDetectionEnded,
    type CallMachineGreetingEnded as CallMachineGreetingEnded,
    type CallMachinePremiumDetectionEnded as CallMachinePremiumDetectionEnded,
    type CallMachinePremiumGreetingEnded as CallMachinePremiumGreetingEnded,
    type CallPlaybackEnded as CallPlaybackEnded,
    type CallPlaybackStarted as CallPlaybackStarted,
    type CallRecordingError as CallRecordingError,
    type CallRecordingSaved as CallRecordingSaved,
    type CallRecordingTranscriptionSaved as CallRecordingTranscriptionSaved,
    type CallReferCompleted as CallReferCompleted,
    type CallReferFailed as CallReferFailed,
    type CallReferStarted as CallReferStarted,
    type CallSiprecFailed as CallSiprecFailed,
    type CallSiprecStarted as CallSiprecStarted,
    type CallSiprecStopped as CallSiprecStopped,
    type CallSpeakEnded as CallSpeakEnded,
    type CallSpeakStarted as CallSpeakStarted,
    type CallStreamingFailed as CallStreamingFailed,
    type CallStreamingStarted as CallStreamingStarted,
    type CallStreamingStopped as CallStreamingStopped,
    type CampaignStatusUpdate as CampaignStatusUpdate,
    type ConferenceCreated as ConferenceCreated,
    type ConferenceEnded as ConferenceEnded,
    type ConferenceFloorChanged as ConferenceFloorChanged,
    type ConferenceParticipantJoined as ConferenceParticipantJoined,
    type ConferenceParticipantLeft as ConferenceParticipantLeft,
    type ConferenceParticipantPlaybackEnded as ConferenceParticipantPlaybackEnded,
    type ConferenceParticipantPlaybackStarted as ConferenceParticipantPlaybackStarted,
    type ConferenceParticipantSpeakEnded as ConferenceParticipantSpeakEnded,
    type ConferenceParticipantSpeakStarted as ConferenceParticipantSpeakStarted,
    type ConferencePlaybackEnded as ConferencePlaybackEnded,
    type ConferencePlaybackStarted as ConferencePlaybackStarted,
    type ConferenceRecordingSaved as ConferenceRecordingSaved,
    type ConferenceSpeakEnded as ConferenceSpeakEnded,
    type ConferenceSpeakStarted as ConferenceSpeakStarted,
    type FaxDelivered as FaxDelivered,
    type FaxFailed as FaxFailed,
    type FaxMediaProcessed as FaxMediaProcessed,
    type FaxQueued as FaxQueued,
    type FaxSendingStarted as FaxSendingStarted,
    type InboundMessage as InboundMessage,
    type InboundSipHeader as InboundSipHeader,
    type MessagingInboundMessage as MessagingInboundMessage,
    type NumberOrderStatusUpdate as NumberOrderStatusUpdate,
    type OutboundMessage as OutboundMessage,
    type ReplacedLinkClick as ReplacedLinkClick,
    type Transcription as Transcription,
    type WhatsappAccountUpdate as WhatsappAccountUpdate,
    type WhatsappMessageEcho as WhatsappMessageEcho,
    type CallAIGatherEndedWebhookEvent as CallAIGatherEndedWebhookEvent,
    type CallAIGatherMessageHistoryUpdatedWebhookEvent as CallAIGatherMessageHistoryUpdatedWebhookEvent,
    type CallAIGatherPartialResultsWebhookEvent as CallAIGatherPartialResultsWebhookEvent,
    type ArtifactCompletedWebhookEvent as ArtifactCompletedWebhookEvent,
    type ArtifactFailedWebhookEvent as ArtifactFailedWebhookEvent,
    type CallAnalyzedWebhookEvent as CallAnalyzedWebhookEvent,
    type CallAnsweredWebhookEvent as CallAnsweredWebhookEvent,
    type CallBridgedWebhookEvent as CallBridgedWebhookEvent,
    type CallConversationCreatedWebhookEvent as CallConversationCreatedWebhookEvent,
    type CallConversationEndedWebhookEvent as CallConversationEndedWebhookEvent,
    type CallConversationInsightsGeneratedWebhookEvent as CallConversationInsightsGeneratedWebhookEvent,
    type CallConversationMessagesAddedWebhookEvent as CallConversationMessagesAddedWebhookEvent,
    type CallConversationStartFailedWebhookEvent as CallConversationStartFailedWebhookEvent,
    type CallCostWebhookEvent as CallCostWebhookEvent,
    type CallDeepfakeDetectionErrorWebhookEvent as CallDeepfakeDetectionErrorWebhookEvent,
    type CallDeepfakeDetectionResultWebhookEvent as CallDeepfakeDetectionResultWebhookEvent,
    type CallDtmfReceivedWebhookEvent as CallDtmfReceivedWebhookEvent,
    type CallEnqueuedWebhookEvent as CallEnqueuedWebhookEvent,
    type CallForkStartedWebhookEvent as CallForkStartedWebhookEvent,
    type CallForkStoppedWebhookEvent as CallForkStoppedWebhookEvent,
    type CallGatherEndedWebhookEvent as CallGatherEndedWebhookEvent,
    type CallHangupWebhookEvent as CallHangupWebhookEvent,
    type CallHoldWebhookEvent as CallHoldWebhookEvent,
    type CallInitiatedWebhookEvent as CallInitiatedWebhookEvent,
    type CallLeftQueueWebhookEvent as CallLeftQueueWebhookEvent,
    type CallMachineDetectionEndedWebhookEvent as CallMachineDetectionEndedWebhookEvent,
    type CallMachineGreetingEndedWebhookEvent as CallMachineGreetingEndedWebhookEvent,
    type CallMachinePremiumCallScreeningDetectedWebhookEvent as CallMachinePremiumCallScreeningDetectedWebhookEvent,
    type CallMachinePremiumDetectionEndedWebhookEvent as CallMachinePremiumDetectionEndedWebhookEvent,
    type CallMachinePremiumDetectionStartedWebhookEvent as CallMachinePremiumDetectionStartedWebhookEvent,
    type CallMachinePremiumGreetingEndedWebhookEvent as CallMachinePremiumGreetingEndedWebhookEvent,
    type CallPaymentCompletedWebhookEvent as CallPaymentCompletedWebhookEvent,
    type CallPaymentProgressWebhookEvent as CallPaymentProgressWebhookEvent,
    type CallPlaybackEndedWebhookEvent as CallPlaybackEndedWebhookEvent,
    type CallPlaybackStartedWebhookEvent as CallPlaybackStartedWebhookEvent,
    type CallRecordingErrorWebhookEvent as CallRecordingErrorWebhookEvent,
    type CallRecordingSavedWebhookEvent as CallRecordingSavedWebhookEvent,
    type CallRecordingTranscriptionSavedWebhookEvent as CallRecordingTranscriptionSavedWebhookEvent,
    type CallReferCompletedWebhookEvent as CallReferCompletedWebhookEvent,
    type CallReferFailedWebhookEvent as CallReferFailedWebhookEvent,
    type CallReferStartedWebhookEvent as CallReferStartedWebhookEvent,
    type CallSiprecFailedWebhookEvent as CallSiprecFailedWebhookEvent,
    type CallSiprecStartedWebhookEvent as CallSiprecStartedWebhookEvent,
    type CallSiprecStoppedWebhookEvent as CallSiprecStoppedWebhookEvent,
    type CallSpeakEndedWebhookEvent as CallSpeakEndedWebhookEvent,
    type CallSpeakStartedWebhookEvent as CallSpeakStartedWebhookEvent,
    type CallStreamingFailedWebhookEvent as CallStreamingFailedWebhookEvent,
    type CallStreamingStartedWebhookEvent as CallStreamingStartedWebhookEvent,
    type CallStreamingStoppedWebhookEvent as CallStreamingStoppedWebhookEvent,
    type CallUnholdWebhookEvent as CallUnholdWebhookEvent,
    type ConferenceCreatedWebhookEvent as ConferenceCreatedWebhookEvent,
    type ConferenceEndedWebhookEvent as ConferenceEndedWebhookEvent,
    type ConferenceParticipantJoinedWebhookEvent as ConferenceParticipantJoinedWebhookEvent,
    type ConferenceParticipantLeftWebhookEvent as ConferenceParticipantLeftWebhookEvent,
    type ConferenceParticipantPlaybackEndedWebhookEvent as ConferenceParticipantPlaybackEndedWebhookEvent,
    type ConferenceParticipantPlaybackStartedWebhookEvent as ConferenceParticipantPlaybackStartedWebhookEvent,
    type ConferenceParticipantSpeakEndedWebhookEvent as ConferenceParticipantSpeakEndedWebhookEvent,
    type ConferenceParticipantSpeakStartedWebhookEvent as ConferenceParticipantSpeakStartedWebhookEvent,
    type ConferencePlaybackEndedWebhookEvent as ConferencePlaybackEndedWebhookEvent,
    type ConferencePlaybackStartedWebhookEvent as ConferencePlaybackStartedWebhookEvent,
    type ConferenceRecordingSavedWebhookEvent as ConferenceRecordingSavedWebhookEvent,
    type ConferenceSpeakEndedWebhookEvent as ConferenceSpeakEndedWebhookEvent,
    type ConferenceSpeakStartedWebhookEvent as ConferenceSpeakStartedWebhookEvent,
    type DeliveryUpdateWebhookEvent as DeliveryUpdateWebhookEvent,
    type HostedNumberOrderEventWebhookEvent as HostedNumberOrderEventWebhookEvent,
    type InboundMessageWebhookEvent as InboundMessageWebhookEvent,
    type NumberReputationExternalVerificationStatusChangedWebhookEvent as NumberReputationExternalVerificationStatusChangedWebhookEvent,
    type NumberReputationNumberFlaggedWebhookEvent as NumberReputationNumberFlaggedWebhookEvent,
    type NumberReputationNumberRemovedWebhookEvent as NumberReputationNumberRemovedWebhookEvent,
    type RecordingDeletedWebhookEvent as RecordingDeletedWebhookEvent,
    type RecordingDeletionFailedWebhookEvent as RecordingDeletionFailedWebhookEvent,
    type RecordingExportFailedWebhookEvent as RecordingExportFailedWebhookEvent,
    type RecordingExportedWebhookEvent as RecordingExportedWebhookEvent,
    type ReplacedLinkClickWebhookEvent as ReplacedLinkClickWebhookEvent,
    type SessionStatusChangedWebhookEvent as SessionStatusChangedWebhookEvent,
    type TranscriptCompletedWebhookEvent as TranscriptCompletedWebhookEvent,
    type TranscriptDeletedWebhookEvent as TranscriptDeletedWebhookEvent,
    type TranscriptionWebhookEvent as TranscriptionWebhookEvent,
    type WhatsappWabaAddedWebhookEvent as WhatsappWabaAddedWebhookEvent,
    type UnsafeUnwrapWebhookEvent as UnsafeUnwrapWebhookEvent,
    type UnwrapWebhookEvent as UnwrapWebhookEvent,
  };
}
