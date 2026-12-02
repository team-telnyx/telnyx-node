// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as MessagesAPI from './messages';
import * as RcsAPI from './rcs';
import {
  RcGenerateDeeplinkParams,
  RcGenerateDeeplinkResponse,
  RcSendParams,
  RcSendResponse,
  Rcs,
} from './rcs';
import { APIPromise } from '../../core/api-promise';
import { buildHeaders } from '../../internal/headers';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class Messages extends APIResource {
  rcs: RcsAPI.Rcs = new RcsAPI.Rcs(this._client);

  /**
   * Send a message with a Phone Number, Alphanumeric Sender ID, Short Code or Number
   * Pool.
   *
   * This endpoint allows you to send a message with any messaging resource. Current
   * messaging resources include: long-code, short-code, number-pool, and
   * alphanumeric-sender-id.
   *
   * @example
   * ```ts
   * const response = await client.messages.send({
   *   to: '+18445550001',
   * });
   * ```
   */
  send(params: MessageSendParams, options?: RequestOptions): APIPromise<MessageSendResponse> {
    const { 'Idempotency-Key': idempotencyKey, ...body } = params;
    return this._client.post('/messages', {
      body,
      ...options,
      headers: buildHeaders([
        { ...(idempotencyKey != null ? { 'Idempotency-Key': idempotencyKey } : undefined) },
        options?.headers,
      ]),
    });
  }

  /**
   * Queues an outbound SMS or MMS using a long-code sender. Delivery progress and
   * final disposition are reported asynchronously through messaging webhooks.
   *
   * @example
   * ```ts
   * const response = await client.messages.sendLongCode({
   *   from: '+18445550001',
   *   to: '+13125550002',
   * });
   * ```
   */
  sendLongCode(
    params: MessageSendLongCodeParams,
    options?: RequestOptions,
  ): APIPromise<MessageSendLongCodeResponse> {
    const { 'Idempotency-Key': idempotencyKey, ...body } = params;
    return this._client.post('/messages/long_code', {
      body,
      ...options,
      headers: buildHeaders([
        { ...(idempotencyKey != null ? { 'Idempotency-Key': idempotencyKey } : undefined) },
        options?.headers,
      ]),
    });
  }

  /**
   * Queues an outbound message using a number pool. Telnyx selects an eligible
   * sender from the pool according to its messaging profile configuration.
   *
   * @example
   * ```ts
   * const response = await client.messages.sendNumberPool({
   *   messaging_profile_id:
   *     'abc85f64-5717-4562-b3fc-2c9600000000',
   *   to: '+13125550002',
   * });
   * ```
   */
  sendNumberPool(
    params: MessageSendNumberPoolParams,
    options?: RequestOptions,
  ): APIPromise<MessageSendNumberPoolResponse> {
    const { 'Idempotency-Key': idempotencyKey, ...body } = params;
    return this._client.post('/messages/number_pool', {
      body,
      ...options,
      headers: buildHeaders([
        { ...(idempotencyKey != null ? { 'Idempotency-Key': idempotencyKey } : undefined) },
        options?.headers,
      ]),
    });
  }

  /**
   * Queues an outbound SMS or MMS using a short-code sender. Delivery progress and
   * final disposition are reported asynchronously through messaging webhooks.
   *
   * @example
   * ```ts
   * const response = await client.messages.sendShortCode({
   *   from: '+18445550001',
   *   to: '+18445550001',
   * });
   * ```
   */
  sendShortCode(
    params: MessageSendShortCodeParams,
    options?: RequestOptions,
  ): APIPromise<MessageSendShortCodeResponse> {
    const { 'Idempotency-Key': idempotencyKey, ...body } = params;
    return this._client.post('/messages/short_code', {
      body,
      ...options,
      headers: buildHeaders([
        { ...(idempotencyKey != null ? { 'Idempotency-Key': idempotencyKey } : undefined) },
        options?.headers,
      ]),
    });
  }

  /**
   * Queues an MMS addressed to multiple recipients as a group conversation. Delivery
   * events are reported asynchronously through messaging webhooks.
   *
   * @example
   * ```ts
   * const response = await client.messages.sendGroupMms({
   *   from: '+13125551234',
   *   to: ['+18655551234', '+14155551234'],
   * });
   * ```
   */
  sendGroupMms(
    params: MessageSendGroupMmsParams,
    options?: RequestOptions,
  ): APIPromise<MessageSendGroupMmsResponse> {
    const { 'Idempotency-Key': idempotencyKey, ...body } = params;
    return this._client.post('/messages/group_mms', {
      body,
      ...options,
      headers: buildHeaders([
        { ...(idempotencyKey != null ? { 'Idempotency-Key': idempotencyKey } : undefined) },
        options?.headers,
      ]),
    });
  }

  /**
   * Schedule a message with a Phone Number, Alphanumeric Sender ID, Short Code or
   * Number Pool.
   *
   * This endpoint allows you to schedule a message with any messaging resource.
   * Current messaging resources include: long-code, short-code, number-pool, and
   * alphanumeric-sender-id.
   *
   * @example
   * ```ts
   * const response = await client.messages.schedule({
   *   to: '+18445550001',
   * });
   * ```
   */
  schedule(body: MessageScheduleParams, options?: RequestOptions): APIPromise<MessageScheduleResponse> {
    return this._client.post('/messages/schedule', { body, ...options });
  }

  /**
   * Cancel a scheduled message that has not yet been sent. Only messages with
   * `status=scheduled` and `send_at` more than a minute from now can be cancelled.
   *
   * @example
   * ```ts
   * const response = await client.messages.cancelScheduled(
   *   '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   * );
   * ```
   */
  cancelScheduled(id: string, options?: RequestOptions): APIPromise<MessageCancelScheduledResponse> {
    return this._client.delete(path`/messages/${id}`, options);
  }

  /**
   * Note: This API endpoint can only retrieve messages that are no older than 10
   * days since their creation. If you require messages older than this, please
   * generate an
   * [MDR report.](https://developers.telnyx.com/api-reference/mdr-usage-reports/create-mdr-usage-report)
   *
   * @example
   * ```ts
   * const message = await client.messages.retrieve(
   *   '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   * );
   * ```
   */
  retrieve(id: string, options?: RequestOptions): APIPromise<MessageRetrieveResponse> {
    return this._client.get(path`/messages/${id}`, options);
  }

  /**
   * Send an SMS message using an alphanumeric sender ID. This is SMS only.
   *
   * @example
   * ```ts
   * const response =
   *   await client.messages.sendWithAlphanumericSender({
   *     from: 'MyCompany',
   *     messaging_profile_id:
   *       '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *     text: 'text',
   *     to: '+E.164',
   *   });
   * ```
   */
  sendWithAlphanumericSender(
    params: MessageSendWithAlphanumericSenderParams,
    options?: RequestOptions,
  ): APIPromise<MessageSendWithAlphanumericSenderResponse> {
    const { 'Idempotency-Key': idempotencyKey, ...body } = params;
    return this._client.post('/messages/alphanumeric_sender_id', {
      body,
      ...options,
      headers: buildHeaders([
        { ...(idempotencyKey != null ? { 'Idempotency-Key': idempotencyKey } : undefined) },
        options?.headers,
      ]),
    });
  }

  /**
   * Retrieve all messages in a group MMS conversation by the group message ID.
   *
   * @example
   * ```ts
   * const response =
   *   await client.messages.retrieveGroupMessages(
   *     '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *   );
   * ```
   */
  retrieveGroupMessages(
    messageID: string,
    options?: RequestOptions,
  ): APIPromise<MessageRetrieveGroupMessagesResponse> {
    return this._client.get(path`/messages/group/${messageID}`, options);
  }

  /**
   * Sends a WhatsApp message using a Telnyx WhatsApp-enabled number. The message
   * body, interactive elements, media, location, and reaction content are specified
   * in the `whatsapp_message` field. Delivery progress and final disposition are
   * reported asynchronously through messaging webhooks.
   *
   * @example
   * ```ts
   * const response = await client.messages.whatsapp({
   *   from: '+13125551234',
   *   to: '+13125551234',
   *   whatsapp_message: {},
   * });
   * ```
   */
  whatsapp(params: MessageWhatsappParams, options?: RequestOptions): APIPromise<MessageWhatsappResponse> {
    const { 'Idempotency-Key': idempotencyKey, ...body } = params;
    return this._client.post('/messages/whatsapp', {
      body,
      ...options,
      headers: buildHeaders([
        { ...(idempotencyKey != null ? { 'Idempotency-Key': idempotencyKey } : undefined) },
        options?.headers,
      ]),
    });
  }
}

export interface MessagingError0b38e7044b {
  code: string;

  title: string;

  detail?: string;

  meta?: { [key: string]: unknown };

  source?: MessagingError0b38e7044b.Source;
}

export namespace MessagingError0b38e7044b {
  export interface Source {
    /**
     * Indicates which query parameter caused the error.
     */
    parameter?: string;

    /**
     * JSON pointer (RFC6901) to the offending entity.
     */
    pointer?: string;
  }
}

export interface MessagingInboundMessagePayload {
  /**
   * Identifies the type of resource.
   */
  id?: string;

  /**
   * Automatic response type triggered by an inbound opt-in, opt-out, or help
   * keyword. Examples include START, STOP, and HELP.
   */
  autoresponse_type?: string;

  /**
   * Message body for RCS and WhatsApp. RCS messages contain text, user_file,
   * location, or suggestion_response. For WhatsApp edits and revocations, inspect
   * type and the corresponding edit or revoke object.
   */
  body?: MessagingInboundMessagePayload.Body;

  cc?: Array<MessagingInboundMessagePayload.Cc>;

  /**
   * Not used for inbound messages.
   */
  completed_at?: string | null;

  cost?: MessagingInboundMessagePayload.Cost | null;

  /**
   * Detailed breakdown of the message cost components.
   */
  cost_breakdown?: MessagingInboundMessagePayload.CostBreakdown | null;

  /**
   * The direction of the message. Inbound messages are sent to you whereas outbound
   * messages are sent from you.
   */
  direction?: 'inbound';

  /**
   * Encoding scheme used for the message body.
   */
  encoding?: string;

  /**
   * These errors may point at addressees when referring to unsuccessful/unconfirmed
   * delivery statuses.
   */
  errors?: Array<MessagingError0b38e7044b>;

  from?: MessagingInboundMessagePayload.From;

  media?: Array<MessagingInboundMessagePayload.Media>;

  /**
   * Unique identifier for a messaging profile.
   */
  messaging_profile_id?: string;

  /**
   * The number of characters in the message text
   */
  num_chars?: number;

  /**
   * Unique identifier for a messaging profile.
   */
  organization_id?: string;

  /**
   * Number of parts into which the message's body must be split.
   */
  parts?: number;

  /**
   * ISO 8601 formatted date indicating when the message request was received.
   */
  received_at?: string;

  /**
   * Identifies the type of the resource.
   */
  record_type?: 'message';

  /**
   * Not used for inbound messages.
   */
  sent_at?: string | null;

  /**
   * Message subject.
   */
  subject?: string | null;

  /**
   * Tags associated with the resource.
   */
  tags?: Array<string>;

  /**
   * Indicates whether the TCR campaign is billable.
   */
  tcr_campaign_billable?: boolean;

  /**
   * The Campaign Registry (TCR) campaign ID associated with the message.
   */
  tcr_campaign_id?: string | null;

  /**
   * The registration status of the TCR campaign.
   */
  tcr_campaign_registered?: string | null;

  /**
   * Message body (i.e., content) as a non-empty string.
   *
   * **Required for SMS**
   */
  text?: string;

  /**
   * Receiving address. SMS, MMS and RCS webhooks use an array of recipients. RCS
   * recipients are identified by agent_id and agent_name. WhatsApp webhooks use one
   * E.164 phone number.
   */
  to?: Array<MessagingInboundMessagePayload.RecipientList> | string;

  /**
   * The messaging channel used for the message.
   */
  type?: 'SMS' | 'MMS' | 'WHATSAPP' | 'RCS';

  /**
   * Not used for inbound messages.
   */
  valid_until?: string | null;

  /**
   * The failover URL where webhooks related to this message will be sent if sending
   * to the primary URL fails.
   */
  webhook_failover_url?: string | null;

  /**
   * The URL where webhooks related to this message will be sent.
   */
  webhook_url?: string | null;
}

export namespace MessagingInboundMessagePayload {
  /**
   * Message body for RCS and WhatsApp. RCS messages contain text, user_file,
   * location, or suggestion_response. For WhatsApp edits and revocations, inspect
   * type and the corresponding edit or revoke object.
   */
  export interface Body {
    /**
     * Telnyx identifier for this webhook message.
     */
    id?: string;

    /**
     * Details for an edited WhatsApp message.
     */
    edit?: Body.Edit;

    /**
     * Meta WhatsApp message identifier for this webhook event.
     */
    foreign_id?: string;

    /**
     * WhatsApp sender in E.164 format. Empty when the user hides their phone number;
     * `from_user_id` then identifies the sender.
     */
    from?: string;

    /**
     * Business-scoped user ID (BSUID) of the WhatsApp sender when Meta provides one,
     * for example `US.13491208655302741918`. When `from` is empty, pass this value as
     * `to` to reply.
     */
    from_user_id?: string;

    /**
     * Location shared in an RCS message.
     */
    location?: Body.Location;

    /**
     * Details for a revoked WhatsApp message.
     */
    revoke?: Body.Revoke;

    /**
     * Selected RCS suggestion.
     */
    suggestion_response?: Body.SuggestionResponse;

    /**
     * RCS text string or WhatsApp text object.
     */
    text?: string | Body.Body;

    /**
     * Unix timestamp supplied by Meta.
     */
    timestamp?: string;

    /**
     * WhatsApp message body type. Edit and revoke events use `edit` and `revoke`,
     * respectively.
     */
    type?: string;

    /**
     * RCS file attachment and optional thumbnail.
     */
    user_file?: Body.UserFile;

    [k: string]: unknown;
  }

  export namespace Body {
    /**
     * Details for an edited WhatsApp message.
     */
    export interface Edit {
      /**
       * Replacement WhatsApp message content. Its shape depends on the message type.
       */
      message: { [key: string]: unknown };

      /**
       * Telnyx message ID when a mapping exists, otherwise the original Meta WhatsApp
       * message ID. Treat this value as opaque.
       */
      original_message_id: string;
    }

    /**
     * Location shared in an RCS message.
     */
    export interface Location {
      latitude?: number;

      longitude?: number;
    }

    /**
     * Details for a revoked WhatsApp message.
     */
    export interface Revoke {
      /**
       * Telnyx message ID when a mapping exists, otherwise the original Meta WhatsApp
       * message ID. Treat this value as opaque.
       */
      original_message_id: string;
    }

    /**
     * Selected RCS suggestion.
     */
    export interface SuggestionResponse {
      postback_data?: string;

      text?: string;
    }

    export interface Body {
      body?: string;

      [k: string]: unknown;
    }

    /**
     * RCS file attachment and optional thumbnail.
     */
    export interface UserFile {
      payload?: UserFile.Payload;

      thumbnail?: UserFile.Thumbnail;
    }

    export namespace UserFile {
      export interface Payload {
        file_name?: string;

        file_size_bytes?: number;

        file_uri?: string;

        mime_type?: string;
      }

      export interface Thumbnail {
        file_name?: string;

        file_size_bytes?: number;

        file_uri?: string;

        mime_type?: string;
      }
    }
  }

  export interface Cc {
    /**
     * The carrier of the receiver.
     */
    carrier?: string;

    /**
     * The line-type of the receiver.
     */
    line_type?: 'Wireline' | 'Wireless' | 'VoWiFi' | 'VoIP' | 'Pre-Paid Wireless' | '';

    /**
     * Receiving address (+E.164 formatted phone number or short code).
     */
    phone_number?: string;

    status?:
      | 'queued'
      | 'sending'
      | 'sent'
      | 'delivered'
      | 'sending_failed'
      | 'delivery_failed'
      | 'delivery_unconfirmed';
  }

  export interface Cost {
    /**
     * The amount deducted from your account.
     */
    amount?: string | null;

    /**
     * The ISO 4217 currency identifier.
     */
    currency?: string | null;
  }

  /**
   * Detailed breakdown of the message cost components.
   */
  export interface CostBreakdown {
    carrier_fee?: CostBreakdown.CarrierFee;

    rate?: CostBreakdown.Rate;
  }

  export namespace CostBreakdown {
    export interface CarrierFee {
      /**
       * The carrier fee amount.
       */
      amount?: string;

      /**
       * The ISO 4217 currency identifier.
       */
      currency?: string;
    }

    export interface Rate {
      /**
       * The rate amount applied.
       */
      amount?: string;

      /**
       * The ISO 4217 currency identifier.
       */
      currency?: string;
    }
  }

  export interface From {
    /**
     * The carrier of the sender.
     */
    carrier?: string;

    /**
     * The line-type of the sender.
     */
    line_type?: 'Wireline' | 'Wireless' | 'VoWiFi' | 'VoIP' | 'Pre-Paid Wireless' | '' | 'long_code';

    /**
     * Sending address (+E.164 formatted phone number, alphanumeric sender ID, or short
     * code).
     */
    phone_number?: string;

    status?: 'received' | 'delivered' | 'webhook_delivered';
  }

  export interface Media {
    /**
     * The MIME type of the requested media.
     */
    content_type?: string;

    /**
     * The SHA256 hash of the requested media.
     */
    hash_sha256?: string;

    /**
     * The size of the requested media.
     */
    size?: number;

    /**
     * The url of the media requested to be sent.
     */
    url?: string;
  }

  export interface RecipientList {
    /**
     * RCS agent identifier.
     */
    agent_id?: string;

    /**
     * RCS agent name.
     */
    agent_name?: string;

    /**
     * The carrier of the receiver.
     */
    carrier?: string;

    /**
     * The line-type of the receiver.
     */
    line_type?: 'Wireline' | 'Wireless' | 'VoWiFi' | 'VoIP' | 'Pre-Paid Wireless' | '';

    /**
     * Receiving address (+E.164 formatted phone number or short code).
     */
    phone_number?: string;

    status?:
      | 'queued'
      | 'sending'
      | 'sent'
      | 'delivered'
      | 'sending_failed'
      | 'delivery_failed'
      | 'delivery_unconfirmed'
      | 'webhook_delivered';
  }
}

export interface MessagingOutboundMessagePayload {
  /**
   * Identifies the type of resource.
   */
  id?: string;

  /**
   * Message body for RCS and WhatsApp. RCS text messages use the text property.
   * WhatsApp messages contain the `whatsapp_message` object from the send request.
   */
  body?: MessagingOutboundMessagePayload.Body;

  cc?: Array<MessagingOutboundMessagePayload.Cc>;

  /**
   * Identifies the next chunk when server-side SMS chunking
   * (`auto_chunk_long_messages` on the messaging profile) split this message. Always
   * present; null on non-chunked messages and on the final chunk.
   */
  child_message_id?: string | null;

  /**
   * ISO 8601 formatted date indicating when the message was finalized.
   */
  completed_at?: string | null;

  cost?: MessagingOutboundMessagePayload.Cost | null;

  /**
   * Detailed breakdown of the message cost components.
   */
  cost_breakdown?: MessagingOutboundMessagePayload.CostBreakdown | null;

  /**
   * The direction of the message. Inbound messages are sent to you whereas outbound
   * messages are sent from you.
   */
  direction?: 'outbound';

  /**
   * Encoding scheme used for the message body.
   */
  encoding?: string;

  /**
   * These errors may point at addressees when referring to unsuccessful/unconfirmed
   * delivery statuses.
   */
  errors?: Array<MessagingError0b38e7044b>;

  from?: MessagingOutboundMessagePayload.From;

  media?: Array<MessagingOutboundMessagePayload.Media>;

  /**
   * Unique identifier for a messaging profile.
   */
  messaging_profile_id?: string;

  /**
   * The number of characters in the message text
   */
  num_chars?: number;

  /**
   * The id of the organization the messaging profile belongs to.
   */
  organization_id?: string;

  /**
   * Identifies the original request's message when server-side SMS chunking
   * (`auto_chunk_long_messages` on the messaging profile) split it into chunks. The
   * first chunk's ID is the original request's message ID. Always present; null when
   * this message is not part of a chunked send.
   */
  parent_message_id?: string | null;

  /**
   * Number of parts into which the message's body must be split.
   */
  parts?: number;

  /**
   * ISO 8601 formatted date indicating when the message request was received.
   */
  received_at?: string;

  /**
   * Identifies the type of the resource.
   */
  record_type?: 'message';

  /**
   * ISO 8601 formatted date indicating when the message was sent.
   */
  sent_at?: string | null;

  /**
   * Indicates whether smart encoding was applied to this message. When `true`, one
   * or more Unicode characters were automatically replaced with GSM-7 equivalents to
   * reduce segment count and cost. The original message text is preserved in
   * webhooks.
   */
  smart_encoding_applied?: boolean;

  /**
   * Subject of multimedia message
   */
  subject?: string | null;

  /**
   * Tags associated with the resource.
   */
  tags?: Array<string>;

  /**
   * Indicates whether the TCR campaign is billable.
   */
  tcr_campaign_billable?: boolean;

  /**
   * The Campaign Registry (TCR) campaign ID associated with the message.
   */
  tcr_campaign_id?: string | null;

  /**
   * The registration status of the TCR campaign.
   */
  tcr_campaign_registered?: string | null;

  /**
   * Telnyx ID of the WhatsApp template used by the message, when known.
   */
  template_id?: string;

  /**
   * Name of the WhatsApp template used by the message. Present for WhatsApp template
   * messages.
   */
  template_name?: string;

  /**
   * Message body (i.e., content) as a non-empty string.
   *
   * **Required for SMS**
   */
  text?: string;

  to?: Array<MessagingOutboundMessagePayload.To>;

  /**
   * The type of message.
   */
  type?: 'SMS' | 'MMS' | 'RCS' | 'WHATSAPP';

  /**
   * Message must be out of the queue by this time or else it will be discarded and
   * marked as 'sending_failed'. Once the message moves out of the queue, this field
   * will be nulled
   */
  valid_until?: string | null;

  /**
   * Seconds the message is queued due to rate limiting before being sent to the
   * carrier. Represents the maximum wait across all applicable rate limits (account,
   * carrier, campaign). 0.0 = no queuing delay.
   */
  wait_seconds?: number | null;

  /**
   * The failover URL where webhooks related to this message will be sent if sending
   * to the primary URL fails.
   */
  webhook_failover_url?: string | null;

  /**
   * The URL where webhooks related to this message will be sent.
   */
  webhook_url?: string | null;
}

export namespace MessagingOutboundMessagePayload {
  /**
   * Message body for RCS and WhatsApp. RCS text messages use the text property.
   * WhatsApp messages contain the `whatsapp_message` object from the send request.
   */
  export interface Body {
    /**
     * RCS text message.
     */
    text?: string;

    [k: string]: unknown;
  }

  export interface Cc {
    /**
     * The carrier of the receiver.
     */
    carrier?: string;

    /**
     * The line-type of the receiver.
     */
    line_type?: 'Wireline' | 'Wireless' | 'VoWiFi' | 'VoIP' | 'Pre-Paid Wireless' | '';

    /**
     * Receiving address (+E.164 formatted phone number or short code).
     */
    phone_number?: string;

    status?:
      | 'queued'
      | 'sending'
      | 'sent'
      | 'delivered'
      | 'sending_failed'
      | 'delivery_failed'
      | 'delivery_unconfirmed';
  }

  export interface Cost {
    /**
     * The amount deducted from your account.
     */
    amount?: string;

    /**
     * The ISO 4217 currency identifier.
     */
    currency?: string;
  }

  /**
   * Detailed breakdown of the message cost components.
   */
  export interface CostBreakdown {
    carrier_fee?: CostBreakdown.CarrierFee;

    rate?: CostBreakdown.Rate;
  }

  export namespace CostBreakdown {
    export interface CarrierFee {
      /**
       * The carrier fee amount.
       */
      amount?: string;

      /**
       * The ISO 4217 currency identifier.
       */
      currency?: string;
    }

    export interface Rate {
      /**
       * The rate amount applied.
       */
      amount?: string;

      /**
       * The ISO 4217 currency identifier.
       */
      currency?: string;
    }
  }

  export interface From {
    /**
     * RCS agent identifier.
     */
    agent_id?: string;

    /**
     * RCS agent name.
     */
    agent_name?: string;

    /**
     * The carrier of the receiver.
     */
    carrier?: string;

    /**
     * The line-type of the receiver.
     */
    line_type?: 'Wireline' | 'Wireless' | 'VoWiFi' | 'VoIP' | 'Pre-Paid Wireless' | '';

    /**
     * Sending address (+E.164 formatted phone number, alphanumeric sender ID, or short
     * code).
     */
    phone_number?: string;
  }

  export interface Media {
    /**
     * The MIME type of the requested media.
     */
    content_type?: string | null;

    /**
     * The SHA256 hash of the requested media.
     */
    sha256?: string | null;

    /**
     * The size of the requested media.
     */
    size?: number | null;

    /**
     * The url of the media requested to be sent.
     */
    url?: string;
  }

  export interface To {
    /**
     * The carrier of the receiver.
     */
    carrier?: string;

    /**
     * The line-type of the receiver.
     */
    line_type?: 'Wireline' | 'Wireless' | 'VoWiFi' | 'VoIP' | 'Pre-Paid Wireless' | '';

    /**
     * Receiving address (+E.164 formatted phone number or short code).
     */
    phone_number?: string;

    /**
     * The delivery status of the message.
     */
    status?:
      | 'queued'
      | 'sending'
      | 'sent'
      | 'expired'
      | 'sending_failed'
      | 'delivery_unconfirmed'
      | 'delivered'
      | 'delivery_failed'
      | 'read';
  }
}

export interface OutboundMessagePayload {
  /**
   * Identifies the type of resource.
   */
  id?: string;

  /**
   * Message body for RCS and WhatsApp. RCS text messages use the text property.
   * WhatsApp messages contain the `whatsapp_message` object from the send request.
   */
  body?: OutboundMessagePayload.Body;

  cc?: Array<OutboundMessagePayload.Cc>;

  /**
   * Identifies the next chunk when server-side SMS chunking
   * (`auto_chunk_long_messages` on the messaging profile) split this message. Always
   * present; null on non-chunked messages and on the final chunk.
   */
  child_message_id?: string | null;

  /**
   * ISO 8601 formatted date indicating when the message was finalized.
   */
  completed_at?: string | null;

  cost?: OutboundMessagePayload.Cost | null;

  /**
   * Detailed breakdown of the message cost components.
   */
  cost_breakdown?: OutboundMessagePayload.CostBreakdown | null;

  /**
   * The direction of the message. Inbound messages are sent to you whereas outbound
   * messages are sent from you.
   */
  direction?: 'outbound';

  /**
   * Encoding scheme used for the message body.
   */
  encoding?: string;

  /**
   * These errors may point at addressees when referring to unsuccessful/unconfirmed
   * delivery statuses.
   */
  errors?: Array<MessagingError0b38e7044b>;

  from?: OutboundMessagePayload.From;

  media?: Array<OutboundMessagePayload.Media>;

  /**
   * Unique identifier for a messaging profile.
   */
  messaging_profile_id?: string;

  /**
   * The number of characters in the message text
   */
  num_chars?: number;

  /**
   * The id of the organization the messaging profile belongs to.
   */
  organization_id?: string;

  /**
   * Identifies the original request's message when server-side SMS chunking
   * (`auto_chunk_long_messages` on the messaging profile) split it into chunks. The
   * first chunk's ID is the original request's message ID. Always present; null when
   * this message is not part of a chunked send.
   */
  parent_message_id?: string | null;

  /**
   * Number of parts into which the message's body must be split.
   */
  parts?: number;

  /**
   * ISO 8601 formatted date indicating when the message request was received.
   */
  received_at?: string;

  /**
   * Identifies the type of the resource.
   */
  record_type?: 'message';

  /**
   * ISO 8601 formatted date indicating when the message was sent.
   */
  sent_at?: string | null;

  /**
   * Indicates whether smart encoding was applied to this message. When `true`, one
   * or more Unicode characters were automatically replaced with GSM-7 equivalents to
   * reduce segment count and cost. The original message text is preserved in
   * webhooks.
   */
  smart_encoding_applied?: boolean;

  /**
   * Subject of multimedia message
   */
  subject?: string | null;

  /**
   * Tags associated with the resource.
   */
  tags?: Array<string>;

  /**
   * Indicates whether the TCR campaign is billable.
   */
  tcr_campaign_billable?: boolean;

  /**
   * The Campaign Registry (TCR) campaign ID associated with the message.
   */
  tcr_campaign_id?: string | null;

  /**
   * The registration status of the TCR campaign.
   */
  tcr_campaign_registered?: string | null;

  /**
   * Telnyx ID of the WhatsApp template used by the message, when known.
   */
  template_id?: string;

  /**
   * Name of the WhatsApp template used by the message. Present for WhatsApp template
   * messages.
   */
  template_name?: string;

  /**
   * Message body (i.e., content) as a non-empty string.
   *
   * **Required for SMS**
   */
  text?: string;

  to?: Array<OutboundMessagePayload.To>;

  /**
   * The type of message.
   */
  type?: 'SMS' | 'MMS' | 'RCS' | 'WHATSAPP';

  /**
   * Message must be out of the queue by this time or else it will be discarded and
   * marked as 'sending_failed'. Once the message moves out of the queue, this field
   * will be nulled
   */
  valid_until?: string | null;

  /**
   * Seconds the message is queued due to rate limiting before being sent to the
   * carrier. Represents the maximum wait across all applicable rate limits (account,
   * carrier, campaign). 0.0 = no queuing delay.
   */
  wait_seconds?: number | null;

  /**
   * The failover URL where webhooks related to this message will be sent if sending
   * to the primary URL fails.
   */
  webhook_failover_url?: string | null;

  /**
   * The URL where webhooks related to this message will be sent.
   */
  webhook_url?: string | null;
}

export namespace OutboundMessagePayload {
  /**
   * Message body for RCS and WhatsApp. RCS text messages use the text property.
   * WhatsApp messages contain the `whatsapp_message` object from the send request.
   */
  export interface Body {
    /**
     * RCS text message.
     */
    text?: string;

    [k: string]: unknown;
  }

  export interface Cc {
    /**
     * The carrier of the receiver.
     */
    carrier?: string;

    /**
     * The line-type of the receiver.
     */
    line_type?: 'Wireline' | 'Wireless' | 'VoWiFi' | 'VoIP' | 'Pre-Paid Wireless' | '';

    /**
     * Receiving address (+E.164 formatted phone number or short code).
     */
    phone_number?: string;

    status?:
      | 'queued'
      | 'sending'
      | 'sent'
      | 'delivered'
      | 'sending_failed'
      | 'delivery_failed'
      | 'delivery_unconfirmed';
  }

  export interface Cost {
    /**
     * The amount deducted from your account.
     */
    amount?: string;

    /**
     * The ISO 4217 currency identifier.
     */
    currency?: string;
  }

  /**
   * Detailed breakdown of the message cost components.
   */
  export interface CostBreakdown {
    carrier_fee?: CostBreakdown.CarrierFee;

    rate?: CostBreakdown.Rate;
  }

  export namespace CostBreakdown {
    export interface CarrierFee {
      /**
       * The carrier fee amount.
       */
      amount?: string;

      /**
       * The ISO 4217 currency identifier.
       */
      currency?: string;
    }

    export interface Rate {
      /**
       * The rate amount applied.
       */
      amount?: string;

      /**
       * The ISO 4217 currency identifier.
       */
      currency?: string;
    }
  }

  export interface From {
    /**
     * RCS agent identifier.
     */
    agent_id?: string;

    /**
     * RCS agent name.
     */
    agent_name?: string;

    /**
     * The carrier of the receiver.
     */
    carrier?: string;

    /**
     * The line-type of the receiver.
     */
    line_type?: 'Wireline' | 'Wireless' | 'VoWiFi' | 'VoIP' | 'Pre-Paid Wireless' | '';

    /**
     * Sending address (+E.164 formatted phone number, alphanumeric sender ID, or short
     * code).
     */
    phone_number?: string;
  }

  export interface Media {
    /**
     * The MIME type of the requested media.
     */
    content_type?: string | null;

    /**
     * The SHA256 hash of the requested media.
     */
    sha256?: string | null;

    /**
     * The size of the requested media.
     */
    size?: number | null;

    /**
     * The url of the media requested to be sent.
     */
    url?: string;
  }

  export interface To {
    /**
     * The carrier of the receiver.
     */
    carrier?: string;

    /**
     * The line-type of the receiver.
     */
    line_type?: 'Wireline' | 'Wireless' | 'VoWiFi' | 'VoIP' | 'Pre-Paid Wireless' | '';

    /**
     * Receiving address (+E.164 formatted phone number or short code).
     */
    phone_number?: string;

    /**
     * The delivery status of the message.
     */
    status?:
      | 'queued'
      | 'sending'
      | 'sent'
      | 'expired'
      | 'sending_failed'
      | 'delivery_unconfirmed'
      | 'delivered'
      | 'delivery_failed'
      | 'read';
  }
}

export interface RcsAgentMessage {
  content_message?: RcsAgentMessage.ContentMessage;

  /**
   * RCS Event to send to the recipient
   */
  event?: RcsAgentMessage.Event;

  /**
   * Timestamp in UTC of when this message is considered expired
   */
  expire_time?: string;

  /**
   * Duration in seconds ending with 's'
   */
  ttl?: string;
}

export namespace RcsAgentMessage {
  export interface ContentMessage {
    content_info?: MessagesAPI.RcsContentInfo;

    rich_card?: ContentMessage.RichCard;

    /**
     * List of suggested actions and replies
     */
    suggestions?: Array<MessagesAPI.RcsSuggestion>;

    /**
     * Text (maximum 3072 characters)
     */
    text?: string;
  }

  export namespace ContentMessage {
    export interface RichCard {
      /**
       * Carousel of cards.
       */
      carousel_card?: RichCard.CarouselCard;

      /**
       * Standalone card
       */
      standalone_card?: RichCard.StandaloneCard;
    }

    export namespace RichCard {
      /**
       * Carousel of cards.
       */
      export interface CarouselCard {
        /**
         * The list of contents for each card in the carousel. A carousel can have a
         * minimum of 2 cards and a maximum 10 cards.
         */
        card_contents: Array<MessagesAPI.RcsCardContent>;

        /**
         * The width of the cards in the carousel.
         */
        card_width: 'CARD_WIDTH_UNSPECIFIED' | 'SMALL' | 'MEDIUM';
      }

      /**
       * Standalone card
       */
      export interface StandaloneCard {
        card_content: MessagesAPI.RcsCardContent;

        /**
         * Orientation of the card.
         */
        card_orientation: 'CARD_ORIENTATION_UNSPECIFIED' | 'HORIZONTAL' | 'VERTICAL';

        /**
         * Image preview alignment for standalone cards with horizontal layout.
         */
        thumbnail_image_alignment: 'THUMBNAIL_IMAGE_ALIGNMENT_UNSPECIFIED' | 'LEFT' | 'RIGHT';
      }
    }
  }

  /**
   * RCS Event to send to the recipient
   */
  export interface Event {
    event_type?: 'TYPE_UNSPECIFIED' | 'IS_TYPING' | 'READ';
  }
}

export interface RcsCardContent {
  /**
   * Description of the card (at most 2000 characters)
   */
  description?: string;

  /**
   * A media file within a rich card.
   */
  media?: RcsCardContent.Media;

  /**
   * List of suggestions to include in the card. Maximum 10 suggestions.
   */
  suggestions?: Array<RcsSuggestion>;

  /**
   * Title of the card (at most 200 characters)
   */
  title?: string;
}

export namespace RcsCardContent {
  /**
   * A media file within a rich card.
   */
  export interface Media {
    content_info?: MessagesAPI.RcsContentInfo;

    /**
     * The height of the media within a rich card with a vertical layout. For a
     * standalone card with horizontal layout, height is not customizable, and this
     * field is ignored.
     */
    height?: 'HEIGHT_UNSPECIFIED' | 'SHORT' | 'MEDIUM' | 'TALL';
  }
}

export interface RcsContentInfo {
  /**
   * Publicly reachable URL of the file.
   */
  file_url: string;

  /**
   * If set the URL content will not be cached.
   */
  force_refresh?: boolean;

  /**
   * Publicly reachable URL of the thumbnail. Maximum size of 100 kB.
   */
  thumbnail_url?: string;
}

export interface RcsSuggestion {
  /**
   * When tapped, initiates the corresponding native action on the device.
   */
  action?: RcsSuggestion.Action;

  reply?: RcsSuggestion.Reply;
}

export namespace RcsSuggestion {
  /**
   * When tapped, initiates the corresponding native action on the device.
   */
  export interface Action {
    /**
     * Opens the user's default calendar app and starts the new calendar event flow
     * with the agent-specified event data pre-filled.
     */
    create_calendar_event_action?: Action.CreateCalendarEventAction;

    /**
     * Opens the user's default dialer app with the agent-specified phone number filled
     * in.
     */
    dial_action?: Action.DialAction;

    /**
     * Fallback URL to use if a client doesn't support a suggested action. Fallback
     * URLs open in new browser windows. Maximum 2048 characters.
     */
    fallback_url?: string;

    /**
     * Opens the user's default web browser app to the specified URL.
     */
    open_url_action?: Action.OpenURLAction;

    /**
     * Payload (base64 encoded) that will be sent to the agent in the user event that
     * results when the user taps the suggested action. Maximum 2048 characters.
     */
    postback_data?: string;

    /**
     * Opens the RCS app's location chooser so the user can pick a location to send
     * back to the agent.
     */
    share_location_action?: { [key: string]: unknown };

    /**
     * Text that is shown in the suggested action. Maximum 25 characters.
     */
    text?: string;

    /**
     * Opens the user's default map app and selects the agent-specified location.
     */
    view_location_action?: Action.ViewLocationAction;
  }

  export namespace Action {
    /**
     * Opens the user's default calendar app and starts the new calendar event flow
     * with the agent-specified event data pre-filled.
     */
    export interface CreateCalendarEventAction {
      /**
       * Event description. Maximum 500 characters.
       */
      description?: string;

      end_time?: string;

      start_time?: string;

      /**
       * Event title. Maximum 100 characters.
       */
      title?: string;
    }

    /**
     * Opens the user's default dialer app with the agent-specified phone number filled
     * in.
     */
    export interface DialAction {
      /**
       * Phone number in +E.164 format
       */
      phone_number: string;
    }

    /**
     * Opens the user's default web browser app to the specified URL.
     */
    export interface OpenURLAction {
      /**
       * URL open application, browser or webview.
       */
      application: 'OPEN_URL_APPLICATION_UNSPECIFIED' | 'BROWSER' | 'WEBVIEW';

      url: string;

      webview_view_mode: 'WEBVIEW_VIEW_MODE_UNSPECIFIED' | 'FULL' | 'HALF' | 'TALL';

      /**
       * Accessbility description for webview.
       */
      description?: string;
    }

    /**
     * Opens the user's default map app and selects the agent-specified location.
     */
    export interface ViewLocationAction {
      /**
       * The label of the pin dropped
       */
      label?: string;

      lat_long?: ViewLocationAction.LatLong;

      /**
       * query string (Android only)
       */
      query?: string;
    }

    export namespace ViewLocationAction {
      export interface LatLong {
        /**
         * The latitude in degrees. It must be in the range [-90.0, +90.0].
         */
        latitude: number;

        /**
         * The longitude in degrees. It must be in the range [-180.0, +180.0].
         */
        longitude: number;
      }
    }
  }

  export interface Reply {
    /**
     * Payload (base64 encoded) that will be sent to the agent in the user event that
     * results when the user taps the suggested action. Maximum 2048 characters.
     */
    postback_data?: string;

    /**
     * Text that is shown in the suggested reply (maximum 25 characters)
     */
    text?: string;
  }
}

export interface RcsToItem {
  carrier?: string;

  line_type?: string;

  phone_number?: string;

  status?: string;
}

export interface WhatsappContact {
  addresses?: Array<WhatsappContact.Address>;

  birthday?: string;

  emails?: Array<WhatsappContact.Email>;

  name?: string;

  org?: WhatsappContact.Org;

  phones?: Array<WhatsappContact.Phone>;

  urls?: Array<WhatsappContact.URL>;
}

export namespace WhatsappContact {
  export interface Address {
    city?: string;

    country?: string;

    country_code?: string;

    state?: string;

    street?: string;

    type?: string;

    zip?: string;
  }

  export interface Email {
    email?: string;

    type?: string;
  }

  export interface Org {
    company?: string;

    department?: string;

    title?: string;
  }

  export interface Phone {
    phone?: string;

    type?: string;

    wa_id?: string;
  }

  export interface URL {
    type?: string;

    url?: string;
  }
}

export interface WhatsappInteractive {
  action?: WhatsappInteractive.Action;

  body?: WhatsappInteractive.Body;

  footer?: WhatsappInteractive.Footer;

  header?: WhatsappInteractive.Header;

  type?: 'cta_url' | 'list' | 'carousel' | 'button' | 'location_request_message';
}

export namespace WhatsappInteractive {
  export interface Action {
    button?: string;

    buttons?: Array<Action.Button>;

    cards?: Array<Action.Card>;

    catalog_id?: string;

    mode?: string;

    name?: string;

    parameters?: Action.Parameters;

    product_retailer_id?: string;

    sections?: Array<Action.Section>;
  }

  export namespace Action {
    export interface Button {
      reply?: Button.Reply;

      type?: 'reply';
    }

    export namespace Button {
      export interface Reply {
        /**
         * unique identifier for each button, 256 character maximum
         */
        id?: string;

        /**
         * button label, 20 character maximum
         */
        title?: string;
      }
    }

    export interface Card {
      action?: Card.Action;

      body?: Card.Body;

      /**
       * unique index for each card (0-9)
       */
      card_index?: number;

      header?: Card.Header;

      type?: 'cta_url';
    }

    export namespace Card {
      export interface Action {
        /**
         * the unique ID of the catalog
         */
        catalog_id?: string;

        /**
         * the unique retailer ID of the product
         */
        product_retailer_id?: string;
      }

      export interface Body {
        /**
         * 160 character maximum, up to 2 line breaks
         */
        text?: string;
      }

      export interface Header {
        image?: MessagesAPI.WhatsappMedia;

        type?: 'image' | 'video';

        video?: MessagesAPI.WhatsappMedia;
      }
    }

    export interface Parameters {
      /**
       * button label text, 20 character maximum
       */
      display_text?: string;

      /**
       * button URL to load when tapped by the user
       */
      url?: string;
    }

    export interface Section {
      product_items?: Array<Section.ProductItem>;

      rows?: Array<Section.Row>;

      /**
       * section title, 24 character maximum
       */
      title?: string;
    }

    export namespace Section {
      export interface ProductItem {
        product_retailer_id?: string;
      }

      export interface Row {
        /**
         * arbitrary string identifying the row, 200 character maximum
         */
        id?: string;

        /**
         * row description, 72 character maximum
         */
        description?: string;

        /**
         * row title, 24 character maximum
         */
        title?: string;
      }
    }
  }

  export interface Body {
    /**
     * body text, 1024 character maximum
     */
    text?: string;
  }

  export interface Footer {
    /**
     * footer text, 60 character maximum
     */
    text?: string;
  }

  export interface Header {
    document?: MessagesAPI.WhatsappMedia;

    image?: MessagesAPI.WhatsappMedia;

    sub_text?: string;

    /**
     * header text, 60 character maximum
     */
    text?: string;

    video?: MessagesAPI.WhatsappMedia;
  }
}

export interface WhatsappLocation {
  address?: string;

  latitude?: string;

  longitude?: string;

  name?: string;
}

export interface WhatsappMedia {
  /**
   * media caption
   */
  caption?: string;

  /**
   * file name with extension
   */
  filename?: string;

  /**
   * media URL
   */
  link?: string;

  /**
   * true if voice message
   */
  voice?: boolean;
}

export interface WhatsappMessageContent {
  audio?: WhatsappMedia;

  /**
   * custom data to return with status update
   */
  biz_opaque_callback_data?: string;

  contacts?: Array<WhatsappContact>;

  document?: WhatsappMedia;

  image?: WhatsappMedia;

  interactive?: WhatsappInteractive;

  location?: WhatsappLocation;

  reaction?: WhatsappReaction;

  sticker?: WhatsappMedia;

  /**
   * Template message object. Provide either template_id or name + language to
   * identify the template.
   */
  template?: WhatsappMessageContent.Template;

  /**
   * Text message content. Can only be sent within a 24-hour customer service window.
   */
  text?: WhatsappMessageContent.Text;

  type?:
    | 'audio'
    | 'document'
    | 'image'
    | 'sticker'
    | 'video'
    | 'interactive'
    | 'location'
    | 'template'
    | 'reaction'
    | 'contacts'
    | 'text';

  video?: WhatsappMedia;
}

export namespace WhatsappMessageContent {
  /**
   * Template message object. Provide either template_id or name + language to
   * identify the template.
   */
  export interface Template {
    /**
     * Template parameter values for header, body, and button components.
     */
    components?: Array<Template.Component>;

    /**
     * Template language. Required unless template_id is provided.
     */
    language?: Template.Language;

    /**
     * Template name as registered with Meta. Required unless template_id is provided.
     */
    name?: string;

    /**
     * Telnyx template ID (the id field from template list/get responses). When
     * provided, name and language are resolved automatically.
     */
    template_id?: string;
  }

  export namespace Template {
    export interface Component {
      /**
       * Button index (required for button components)
       */
      index?: number;

      parameters?: Array<Component.Parameter>;

      sub_type?: 'quick_reply' | 'url';

      type?: 'header' | 'body' | 'button';
    }

    export namespace Component {
      export interface Parameter {
        text?: string;

        type?: 'text' | 'image' | 'video' | 'document' | 'currency' | 'date_time';
      }
    }

    /**
     * Template language. Required unless template_id is provided.
     */
    export interface Language {
      /**
       * Language code (e.g. en_US)
       */
      code: string;

      policy?: string;
    }
  }

  /**
   * Text message content. Can only be sent within a 24-hour customer service window.
   */
  export interface Text {
    /**
     * The text message body.
     */
    body: string;

    /**
     * Whether to show a URL preview in the message.
     */
    preview_url?: boolean;
  }
}

export interface WhatsappReaction {
  emoji?: string;

  message_id?: string;
}

export interface MessageRetrieveResponse {
  data?: OutboundMessagePayload | MessagingInboundMessagePayload;
}

export interface MessageCancelScheduledResponse {
  /**
   * Identifies the type of resource.
   */
  id?: string;

  cc?: Array<MessageCancelScheduledResponse.Cc>;

  /**
   * ISO 8601 formatted date indicating when the message was finalized.
   */
  completed_at?: string | null;

  cost?: MessageCancelScheduledResponse.Cost | null;

  /**
   * Detailed breakdown of the message cost components.
   */
  cost_breakdown?: MessageCancelScheduledResponse.CostBreakdown | null;

  /**
   * The direction of the message. Inbound messages are sent to you whereas outbound
   * messages are sent from you.
   */
  direction?: 'outbound';

  /**
   * Encoding scheme used for the message body.
   */
  encoding?: string;

  /**
   * These errors may point at addressees when referring to unsuccessful/unconfirmed
   * delivery statuses.
   */
  errors?: Array<MessagingError0b38e7044b>;

  from?: MessageCancelScheduledResponse.From;

  media?: Array<MessageCancelScheduledResponse.Media>;

  /**
   * Unique identifier for a messaging profile.
   */
  messaging_profile_id?: string;

  /**
   * The number of characters in the message text
   */
  num_chars?: number;

  /**
   * The id of the organization the messaging profile belongs to.
   */
  organization_id?: string;

  /**
   * Number of parts into which the message's body must be split.
   */
  parts?: number;

  /**
   * ISO 8601 formatted date indicating when the message request was received.
   */
  received_at?: string;

  /**
   * Identifies the type of the resource.
   */
  record_type?: 'message';

  /**
   * ISO 8601 formatted date indicating when the message was sent.
   */
  sent_at?: string | null;

  /**
   * Indicates whether smart encoding was applied to this message. When `true`, one
   * or more Unicode characters were automatically replaced with GSM-7 equivalents to
   * reduce segment count and cost. The original message text is preserved in
   * webhooks.
   */
  smart_encoding_applied?: boolean;

  /**
   * Subject of multimedia message
   */
  subject?: string | null;

  /**
   * Tags associated with the resource.
   */
  tags?: Array<string>;

  /**
   * Indicates whether the TCR campaign is billable.
   */
  tcr_campaign_billable?: boolean;

  /**
   * The Campaign Registry (TCR) campaign ID associated with the message.
   */
  tcr_campaign_id?: string | null;

  /**
   * The registration status of the TCR campaign.
   */
  tcr_campaign_registered?: string | null;

  /**
   * Message body (i.e., content) as a non-empty string.
   *
   * **Required for SMS**
   */
  text?: string;

  to?: Array<MessageCancelScheduledResponse.To>;

  /**
   * The type of message.
   */
  type?: 'SMS' | 'MMS';

  /**
   * Message must be out of the queue by this time or else it will be discarded and
   * marked as 'sending_failed'. Once the message moves out of the queue, this field
   * will be nulled
   */
  valid_until?: string | null;

  /**
   * The failover URL where webhooks related to this message will be sent if sending
   * to the primary URL fails.
   */
  webhook_failover_url?: string | null;

  /**
   * The URL where webhooks related to this message will be sent.
   */
  webhook_url?: string | null;
}

export namespace MessageCancelScheduledResponse {
  export interface Cc {
    /**
     * The carrier of the receiver.
     */
    carrier?: string;

    /**
     * The line-type of the receiver.
     */
    line_type?: 'Wireline' | 'Wireless' | 'VoWiFi' | 'VoIP' | 'Pre-Paid Wireless' | '';

    /**
     * Receiving address (+E.164 formatted phone number or short code).
     */
    phone_number?: string;

    /**
     * The delivery status of the message.
     */
    status?:
      | 'scheduled'
      | 'queued'
      | 'sending'
      | 'sent'
      | 'cancelled'
      | 'expired'
      | 'sending_failed'
      | 'delivery_unconfirmed'
      | 'delivered'
      | 'delivery_failed';
  }

  export interface Cost {
    /**
     * The amount deducted from your account.
     */
    amount?: string;

    /**
     * The ISO 4217 currency identifier.
     */
    currency?: string;
  }

  /**
   * Detailed breakdown of the message cost components.
   */
  export interface CostBreakdown {
    carrier_fee?: CostBreakdown.CarrierFee;

    rate?: CostBreakdown.Rate;
  }

  export namespace CostBreakdown {
    export interface CarrierFee {
      /**
       * The carrier fee amount.
       */
      amount?: string;

      /**
       * The ISO 4217 currency identifier.
       */
      currency?: string;
    }

    export interface Rate {
      /**
       * The rate amount applied.
       */
      amount?: string;

      /**
       * The ISO 4217 currency identifier.
       */
      currency?: string;
    }
  }

  export interface From {
    /**
     * The carrier of the receiver.
     */
    carrier?: string;

    /**
     * The line-type of the receiver.
     */
    line_type?: 'Wireline' | 'Wireless' | 'VoWiFi' | 'VoIP' | 'Pre-Paid Wireless' | '';

    /**
     * Sending address (+E.164 formatted phone number, alphanumeric sender ID, or short
     * code).
     */
    phone_number?: string;
  }

  export interface Media {
    /**
     * The MIME type of the requested media.
     */
    content_type?: string | null;

    /**
     * The SHA256 hash of the requested media.
     */
    sha256?: string | null;

    /**
     * The size of the requested media.
     */
    size?: number | null;

    /**
     * The url of the media requested to be sent.
     */
    url?: string;
  }

  export interface To {
    /**
     * The carrier of the receiver.
     */
    carrier?: string;

    /**
     * The line-type of the receiver.
     */
    line_type?: 'Wireline' | 'Wireless' | 'VoWiFi' | 'VoIP' | 'Pre-Paid Wireless' | '';

    /**
     * Receiving address (+E.164 formatted phone number or short code).
     */
    phone_number?: string;

    /**
     * The delivery status of the message.
     */
    status?:
      | 'scheduled'
      | 'queued'
      | 'sending'
      | 'sent'
      | 'cancelled'
      | 'expired'
      | 'sending_failed'
      | 'delivery_unconfirmed'
      | 'delivered'
      | 'delivery_failed';
  }
}

export interface MessageRetrieveGroupMessagesResponse {
  data?: Array<OutboundMessagePayload>;
}

export interface MessageScheduleResponse {
  data?: OutboundMessagePayload;
}

export interface MessageSendResponse {
  data?: OutboundMessagePayload;
}

export interface MessageSendGroupMmsResponse {
  data?: OutboundMessagePayload;
}

export interface MessageSendLongCodeResponse {
  data?: OutboundMessagePayload;
}

export interface MessageSendNumberPoolResponse {
  data?: OutboundMessagePayload;
}

export interface MessageSendShortCodeResponse {
  data?: OutboundMessagePayload;
}

export interface MessageSendWithAlphanumericSenderResponse {
  data?: OutboundMessagePayload;
}

export interface MessageWhatsappResponse {
  data?: MessageWhatsappResponse.Data;
}

export namespace MessageWhatsappResponse {
  export interface Data {
    /**
     * message ID
     */
    id?: string;

    body?: MessagesAPI.WhatsappMessageContent;

    direction?: string;

    encoding?: string;

    from?: Data.From;

    messaging_profile_id?: string;

    organization_id?: string;

    received_at?: string;

    record_type?: string;

    to?: Array<MessagesAPI.RcsToItem>;

    type?: string;

    /**
     * Seconds the message is queued due to rate limiting before being sent to the
     * carrier. Represents the maximum wait across all applicable rate limits (account,
     * carrier, campaign). 0.0 = no queuing delay.
     */
    wait_seconds?: number | null;
  }

  export namespace Data {
    export interface From {
      /**
       * The carrier of the sender.
       */
      carrier?: string;

      /**
       * The line-type of the sender.
       */
      line_type?: 'Wireline' | 'Wireless' | 'VoWiFi' | 'VoIP' | 'Pre-Paid Wireless' | '';

      /**
       * Sending address (+E.164 formatted phone number, alphanumeric sender ID, or short
       * code).
       */
      phone_number?: string;

      status?: 'received' | 'delivered';
    }
  }
}

export interface MessageSendParams {
  /**
   * Body param: Receiving address (+E.164 formatted phone number or short code).
   */
  to: string;

  /**
   * Body param: When `true`, rejects the request with error `40328` if `text` is
   * longer than 765 characters and can be encoded as GSM-7, or longer than 670
   * characters otherwise. This is a character limit on `text` as submitted, before
   * `encoding` or smart encoding is applied, not a count of the parts the message is
   * sent in. Not applied to MMS or to messages sent from an alphanumeric sender ID.
   */
  auto_detect?: boolean;

  /**
   * Body param: Encoding to use for the message. `auto` (default) uses smart
   * encoding to automatically select the most efficient encoding. `gsm7` forces
   * GSM-7 encoding (returns 400 if message contains characters that cannot be
   * encoded). `ucs2` forces UCS-2 encoding and disables smart encoding. When set,
   * this overrides the messaging profile's `smart_encoding` setting.
   */
  encoding?: 'auto' | 'gsm7' | 'ucs2';

  /**
   * Body param: Sending address (+E.164 formatted phone number, alphanumeric sender
   * ID, or short code).
   *
   * **Required if sending with a phone number, short code, or alphanumeric sender
   * ID.**
   */
  from?: string;

  /**
   * Body param: A list of media URLs. The total media size must be less than 1 MB.
   *
   * **Required for MMS**
   */
  media_urls?: Array<string>;

  /**
   * Body param: Unique identifier for a messaging profile.
   *
   * **Required if sending via number pool or with an alphanumeric sender ID.**
   */
  messaging_profile_id?: string;

  /**
   * Body param: ISO 8601 formatted date indicating when to send the message -
   * accurate up till a minute.
   */
  send_at?: string | null;

  /**
   * Body param: Subject of multimedia message
   */
  subject?: string;

  /**
   * Body param: Message body (i.e., content) as a non-empty string.
   *
   * **Required for SMS**
   */
  text?: string;

  /**
   * Body param: The protocol for sending the message, either SMS or MMS.
   */
  type?: 'SMS' | 'MMS';

  /**
   * Body param: If the profile this number is associated with has webhooks, use them
   * for delivery notifications. If webhooks are also specified on the message
   * itself, they will be attempted first, then those on the profile.
   */
  use_profile_webhooks?: boolean;

  /**
   * Body param: The failover URL where webhooks related to this message will be sent
   * if sending to the primary URL fails.
   */
  webhook_failover_url?: string;

  /**
   * Body param: The URL where webhooks related to this message will be sent.
   */
  webhook_url?: string;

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

export interface MessageSendLongCodeParams {
  /**
   * Body param: Phone number, in +E.164 format, used to send the message.
   */
  from: string;

  /**
   * Body param: Receiving address (+E.164 formatted phone number or short code).
   */
  to: string;

  /**
   * Body param: When `true`, rejects the request with error `40328` if `text` is
   * longer than 765 characters and can be encoded as GSM-7, or longer than 670
   * characters otherwise. This is a character limit on `text` as submitted, before
   * `encoding` or smart encoding is applied, not a count of the parts the message is
   * sent in. Not applied to MMS.
   */
  auto_detect?: boolean;

  /**
   * Body param: Encoding to use for the message. `auto` (default) uses smart
   * encoding to automatically select the most efficient encoding. `gsm7` forces
   * GSM-7 encoding (returns 400 if message contains characters that cannot be
   * encoded). `ucs2` forces UCS-2 encoding and disables smart encoding. When set,
   * this overrides the messaging profile's `smart_encoding` setting.
   */
  encoding?: 'auto' | 'gsm7' | 'ucs2';

  /**
   * Body param: A list of media URLs. The total media size must be less than 1 MB.
   *
   * **Required for MMS**
   */
  media_urls?: Array<string>;

  /**
   * Body param: Subject of multimedia message
   */
  subject?: string;

  /**
   * Body param: Message body (i.e., content) as a non-empty string.
   *
   * **Required for SMS**
   */
  text?: string;

  /**
   * Body param: The protocol for sending the message, either SMS or MMS.
   */
  type?: 'SMS' | 'MMS';

  /**
   * Body param: If the profile this number is associated with has webhooks, use them
   * for delivery notifications. If webhooks are also specified on the message
   * itself, they will be attempted first, then those on the profile.
   */
  use_profile_webhooks?: boolean;

  /**
   * Body param: The failover URL where webhooks related to this message will be sent
   * if sending to the primary URL fails.
   */
  webhook_failover_url?: string;

  /**
   * Body param: The URL where webhooks related to this message will be sent.
   */
  webhook_url?: string;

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

export interface MessageSendNumberPoolParams {
  /**
   * Body param: Unique identifier for a messaging profile.
   */
  messaging_profile_id: string;

  /**
   * Body param: Receiving address (+E.164 formatted phone number or short code).
   */
  to: string;

  /**
   * Body param: When `true`, rejects the request with error `40328` if `text` is
   * longer than 765 characters and can be encoded as GSM-7, or longer than 670
   * characters otherwise. This is a character limit on `text` as submitted, before
   * `encoding` or smart encoding is applied, not a count of the parts the message is
   * sent in. Not applied to MMS.
   */
  auto_detect?: boolean;

  /**
   * Body param: Encoding to use for the message. `auto` (default) uses smart
   * encoding to automatically select the most efficient encoding. `gsm7` forces
   * GSM-7 encoding (returns 400 if message contains characters that cannot be
   * encoded). `ucs2` forces UCS-2 encoding and disables smart encoding. When set,
   * this overrides the messaging profile's `smart_encoding` setting.
   */
  encoding?: 'auto' | 'gsm7' | 'ucs2';

  /**
   * Body param: A list of media URLs. The total media size must be less than 1 MB.
   *
   * **Required for MMS**
   */
  media_urls?: Array<string>;

  /**
   * Body param: Subject of multimedia message
   */
  subject?: string;

  /**
   * Body param: Message body (i.e., content) as a non-empty string.
   *
   * **Required for SMS**
   */
  text?: string;

  /**
   * Body param: The protocol for sending the message, either SMS or MMS.
   */
  type?: 'SMS' | 'MMS';

  /**
   * Body param: If the profile this number is associated with has webhooks, use them
   * for delivery notifications. If webhooks are also specified on the message
   * itself, they will be attempted first, then those on the profile.
   */
  use_profile_webhooks?: boolean;

  /**
   * Body param: The failover URL where webhooks related to this message will be sent
   * if sending to the primary URL fails.
   */
  webhook_failover_url?: string;

  /**
   * Body param: The URL where webhooks related to this message will be sent.
   */
  webhook_url?: string;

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

export interface MessageSendShortCodeParams {
  /**
   * Body param: Phone number, in +E.164 format, used to send the message.
   */
  from: string;

  /**
   * Body param: Receiving address (+E.164 formatted phone number or short code).
   */
  to: string;

  /**
   * Body param: When `true`, rejects the request with error `40328` if `text` is
   * longer than 765 characters and can be encoded as GSM-7, or longer than 670
   * characters otherwise. This is a character limit on `text` as submitted, before
   * `encoding` or smart encoding is applied, not a count of the parts the message is
   * sent in. Not applied to MMS.
   */
  auto_detect?: boolean;

  /**
   * Body param: Encoding to use for the message. `auto` (default) uses smart
   * encoding to automatically select the most efficient encoding. `gsm7` forces
   * GSM-7 encoding (returns 400 if message contains characters that cannot be
   * encoded). `ucs2` forces UCS-2 encoding and disables smart encoding. When set,
   * this overrides the messaging profile's `smart_encoding` setting.
   */
  encoding?: 'auto' | 'gsm7' | 'ucs2';

  /**
   * Body param: A list of media URLs. The total media size must be less than 1 MB.
   *
   * **Required for MMS**
   */
  media_urls?: Array<string>;

  /**
   * Body param: Subject of multimedia message
   */
  subject?: string;

  /**
   * Body param: Message body (i.e., content) as a non-empty string.
   *
   * **Required for SMS**
   */
  text?: string;

  /**
   * Body param: The protocol for sending the message, either SMS or MMS.
   */
  type?: 'SMS' | 'MMS';

  /**
   * Body param: If the profile this number is associated with has webhooks, use them
   * for delivery notifications. If webhooks are also specified on the message
   * itself, they will be attempted first, then those on the profile.
   */
  use_profile_webhooks?: boolean;

  /**
   * Body param: The failover URL where webhooks related to this message will be sent
   * if sending to the primary URL fails.
   */
  webhook_failover_url?: string;

  /**
   * Body param: The URL where webhooks related to this message will be sent.
   */
  webhook_url?: string;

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

export interface MessageSendGroupMmsParams {
  /**
   * Body param: Phone number, in +E.164 format, used to send the message.
   */
  from: string;

  /**
   * Body param: A list of destinations. No more than 8 destinations are allowed.
   */
  to: Array<string>;

  /**
   * Body param: A list of media URLs. The total media size must be less than 1 MB.
   */
  media_urls?: Array<string>;

  /**
   * Body param: Subject of multimedia message
   */
  subject?: string;

  /**
   * Body param: Message body (i.e., content) as a non-empty string.
   */
  text?: string;

  /**
   * Body param: If the profile this number is associated with has webhooks, use them
   * for delivery notifications. If webhooks are also specified on the message
   * itself, they will be attempted first, then those on the profile.
   */
  use_profile_webhooks?: boolean;

  /**
   * Body param: The failover URL where webhooks related to this message will be sent
   * if sending to the primary URL fails.
   */
  webhook_failover_url?: string;

  /**
   * Body param: The URL where webhooks related to this message will be sent.
   */
  webhook_url?: string;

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

export interface MessageScheduleParams {
  /**
   * Receiving address (+E.164 formatted phone number or short code).
   */
  to: string;

  /**
   * When `true`, rejects the request with error `40328` if `text` is longer than 765
   * characters and can be encoded as GSM-7, or longer than 670 characters otherwise.
   * This is a character limit on `text` as submitted, before smart encoding is
   * applied, not a count of the parts the message is sent in. Not applied to MMS or
   * to messages sent from an alphanumeric sender ID.
   */
  auto_detect?: boolean;

  /**
   * Sending address (+E.164 formatted phone number, alphanumeric sender ID, or short
   * code).
   *
   * **Required if sending with a phone number, short code, or alphanumeric sender
   * ID.**
   */
  from?: string;

  /**
   * A list of media URLs. The total media size must be less than 1 MB.
   *
   * **Required for MMS**
   */
  media_urls?: Array<string>;

  /**
   * Unique identifier for a messaging profile.
   *
   * **Required if sending via number pool or with an alphanumeric sender ID.**
   */
  messaging_profile_id?: string;

  /**
   * ISO 8601 formatted date indicating when to send the message - accurate up till a
   * minute.
   */
  send_at?: string;

  /**
   * Subject of multimedia message
   */
  subject?: string;

  /**
   * Message body (i.e., content) as a non-empty string.
   *
   * **Required for SMS**
   */
  text?: string;

  /**
   * The protocol for sending the message, either SMS or MMS.
   */
  type?: 'SMS' | 'MMS';

  /**
   * If the profile this number is associated with has webhooks, use them for
   * delivery notifications. If webhooks are also specified on the message itself,
   * they will be attempted first, then those on the profile.
   */
  use_profile_webhooks?: boolean;

  /**
   * The failover URL where webhooks related to this message will be sent if sending
   * to the primary URL fails.
   */
  webhook_failover_url?: string;

  /**
   * The URL where webhooks related to this message will be sent.
   */
  webhook_url?: string;
}

export interface MessageSendWithAlphanumericSenderParams {
  /**
   * Body param: A valid alphanumeric sender ID on the user's account.
   */
  from: string;

  /**
   * Body param: The messaging profile ID to use.
   */
  messaging_profile_id: string;

  /**
   * Body param: The message body.
   */
  text: string;

  /**
   * Body param: Receiving address (+E.164 formatted phone number).
   */
  to: string;

  /**
   * Body param: If true, use the messaging profile's webhook settings.
   */
  use_profile_webhooks?: boolean;

  /**
   * Body param: Failover callback URL for delivery status updates.
   */
  webhook_failover_url?: string | null;

  /**
   * Body param: Callback URL for delivery status updates.
   */
  webhook_url?: string | null;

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

export interface MessageWhatsappParams {
  /**
   * Body param: Phone number in +E.164 format associated with Whatsapp account
   */
  from: string;

  /**
   * Body param: Recipient phone number in +E.164 format, or the business-scoped user
   * ID (BSUID) of a WhatsApp user who hides their phone number, for example
   * `US.13491208655302741918`. Authentication templates cannot be sent to a BSUID.
   */
  to: string;

  /**
   * Body param
   */
  whatsapp_message: MessageWhatsappParams.WhatsappMessage;

  /**
   * Body param: Messaging profile ID - required if the 'from' number is not
   * SMS-enabled
   */
  messaging_profile_id?: string;

  /**
   * Body param: Message type - must be set to "WHATSAPP"
   */
  type?: 'WHATSAPP';

  /**
   * Body param: The URL where webhooks related to this message will be sent.
   */
  webhook_url?: string;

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

export namespace MessageWhatsappParams {
  export interface WhatsappMessage {
    audio?: MessagesAPI.WhatsappMedia;

    /**
     * custom data to return with status update
     */
    biz_opaque_callback_data?: string;

    contacts?: Array<WhatsappMessage.Contact>;

    document?: MessagesAPI.WhatsappMedia;

    image?: MessagesAPI.WhatsappMedia;

    interactive?: WhatsappMessage.Interactive;

    location?: MessagesAPI.WhatsappLocation;

    reaction?: MessagesAPI.WhatsappReaction;

    sticker?: MessagesAPI.WhatsappMedia;

    /**
     * Template message object. Provide either template_id or name + language to
     * identify the template.
     */
    template?: WhatsappMessage.Template;

    /**
     * Text message content. Can only be sent within a 24-hour customer service window.
     */
    text?: WhatsappMessage.Text;

    type?:
      | 'audio'
      | 'document'
      | 'image'
      | 'sticker'
      | 'video'
      | 'interactive'
      | 'location'
      | 'template'
      | 'reaction'
      | 'contacts'
      | 'text';

    video?: MessagesAPI.WhatsappMedia;
  }

  export namespace WhatsappMessage {
    export interface Contact {
      addresses?: Array<Contact.Address>;

      birthday?: string;

      emails?: Array<Contact.Email>;

      name?: Contact.Name;

      org?: Contact.Org;

      phones?: Array<Contact.Phone>;

      urls?: Array<Contact.URL>;
    }

    export namespace Contact {
      export interface Address {
        city?: string;

        country?: string;

        country_code?: string;

        state?: string;

        street?: string;

        type?: string;

        zip?: string;
      }

      export interface Email {
        email?: string;

        type?: string;
      }

      export interface Name {
        /**
         * contact's full name as displayed in the message
         */
        formatted_name: string;

        first_name?: string;

        last_name?: string;

        middle_name?: string;

        prefix?: string;

        suffix?: string;
      }

      export interface Org {
        company?: string;

        department?: string;

        title?: string;
      }

      export interface Phone {
        phone?: string;

        type?: string;

        wa_id?: string;
      }

      export interface URL {
        type?: string;

        url?: string;
      }
    }

    export interface Interactive {
      action?: Interactive.Action;

      body?: Interactive.Body;

      footer?: Interactive.Footer;

      header?: Interactive.Header;

      type?: 'cta_url' | 'list' | 'carousel' | 'button' | 'location_request_message' | 'flow';
    }

    export namespace Interactive {
      export interface Action {
        button?: string;

        buttons?: Array<Action.Button>;

        cards?: Array<Action.Card>;

        catalog_id?: string;

        mode?: string;

        name?: string;

        parameters?: Action.Parameters;

        product_retailer_id?: string;

        sections?: Array<Action.Section>;
      }

      export namespace Action {
        export interface Button {
          reply?: Button.Reply;

          type?: 'reply';
        }

        export namespace Button {
          export interface Reply {
            /**
             * unique identifier for each button, 256 character maximum
             */
            id?: string;

            /**
             * button label, 20 character maximum
             */
            title?: string;
          }
        }

        export interface Card {
          action?: Card.Action;

          body?: Card.Body;

          /**
           * unique index for each card (0-9)
           */
          card_index?: number;

          header?: Card.Header;

          type?: 'cta_url';
        }

        export namespace Card {
          export interface Action {
            /**
             * the unique ID of the catalog
             */
            catalog_id?: string;

            /**
             * the unique retailer ID of the product
             */
            product_retailer_id?: string;
          }

          export interface Body {
            /**
             * 160 character maximum, up to 2 line breaks
             */
            text?: string;
          }

          export interface Header {
            image?: MessagesAPI.WhatsappMedia;

            type?: 'image' | 'video';

            video?: MessagesAPI.WhatsappMedia;
          }
        }

        export interface Parameters {
          /**
           * button label text, 20 character maximum
           */
          display_text?: string;

          /**
           * how the flow starts. navigate opens the screen in flow_action_payload;
           * data_exchange requests the first screen from the business's flow endpoint.
           * Defaults to navigate
           */
          flow_action?: 'navigate' | 'data_exchange';

          /**
           * optional initial screen and data. When omitted, the flow opens on its first
           * entry screen. Must be omitted when flow_action is data_exchange
           */
          flow_action_payload?: Parameters.FlowActionPayload;

          /**
           * text of the button that opens the flow, 1-20 characters, no emoji. Required for
           * flow messages
           */
          flow_cta?: string;

          /**
           * ID of the flow to open. Provide exactly one of flow_id or flow_name
           */
          flow_id?: string;

          /**
           * flow message version, must be 3. Required for flow messages
           */
          flow_message_version?: string;

          /**
           * name of the flow to open. Provide exactly one of flow_id or flow_name
           */
          flow_name?: string;

          /**
           * business-generated identifier for the flow session. Returned in the flow
           * response for correlation
           */
          flow_token?: string;

          /**
           * use draft to test an unpublished flow. Defaults to published
           */
          mode?: 'draft' | 'published';

          /**
           * button URL to load when tapped by the user
           */
          url?: string;
        }

        export namespace Parameters {
          /**
           * optional initial screen and data. When omitted, the flow opens on its first
           * entry screen. Must be omitted when flow_action is data_exchange
           */
          export interface FlowActionPayload {
            /**
             * input data for the first screen. Must be a non-empty object when provided
             */
            data?: { [key: string]: unknown };

            /**
             * ID of the first screen to show
             */
            screen?: string;
          }
        }

        export interface Section {
          product_items?: Array<Section.ProductItem>;

          rows?: Array<Section.Row>;

          /**
           * section title, 24 character maximum
           */
          title?: string;
        }

        export namespace Section {
          export interface ProductItem {
            product_retailer_id?: string;
          }

          export interface Row {
            /**
             * arbitrary string identifying the row, 200 character maximum
             */
            id?: string;

            /**
             * row description, 72 character maximum
             */
            description?: string;

            /**
             * row title, 24 character maximum
             */
            title?: string;
          }
        }
      }

      export interface Body {
        /**
         * body text, 1024 character maximum
         */
        text?: string;
      }

      export interface Footer {
        /**
         * footer text, 60 character maximum
         */
        text?: string;
      }

      export interface Header {
        /**
         * header type. Required when a header is provided; the matching document, image,
         * text, or video field must be set
         */
        type: 'document' | 'image' | 'text' | 'video';

        document?: MessagesAPI.WhatsappMedia;

        image?: MessagesAPI.WhatsappMedia;

        sub_text?: string;

        /**
         * header text, 60 character maximum
         */
        text?: string;

        video?: MessagesAPI.WhatsappMedia;
      }
    }

    /**
     * Template message object. Provide either template_id or name + language to
     * identify the template.
     */
    export interface Template {
      /**
       * Template parameter values for header, body, and button components.
       */
      components?: Array<Template.Component>;

      /**
       * Template language. Required unless template_id is provided.
       */
      language?: Template.Language;

      /**
       * Template name as registered with Meta. Required unless template_id is provided.
       */
      name?: string;

      /**
       * Telnyx template ID (the id field from template list/get responses). When
       * provided, name and language are resolved automatically.
       */
      template_id?: string;
    }

    export namespace Template {
      export interface Component {
        /**
         * Button index (required for button components)
         */
        index?: number;

        parameters?: Array<Component.Parameter>;

        sub_type?: 'quick_reply' | 'url' | 'flow';

        type?: 'header' | 'body' | 'button';
      }

      export namespace Component {
        export interface Parameter {
          /**
           * Flow button parameters. Used with type action on a flow button component
           */
          action?: Parameter.Action;

          text?: string;

          type?: 'text' | 'image' | 'video' | 'document' | 'currency' | 'date_time' | 'action';
        }

        export namespace Parameter {
          /**
           * Flow button parameters. Used with type action on a flow button component
           */
          export interface Action {
            /**
             * input data for the first screen of the flow
             */
            flow_action_data?: { [key: string]: unknown };

            /**
             * business-generated identifier for the flow session. Returned in the flow
             * response for correlation
             */
            flow_token?: string;
          }
        }
      }

      /**
       * Template language. Required unless template_id is provided.
       */
      export interface Language {
        /**
         * Language code (e.g. en_US)
         */
        code: string;

        policy?: string;
      }
    }

    /**
     * Text message content. Can only be sent within a 24-hour customer service window.
     */
    export interface Text {
      /**
       * The text message body.
       */
      body: string;

      /**
       * Whether to show a URL preview in the message.
       */
      preview_url?: boolean;
    }
  }
}

Messages.Rcs = Rcs;

export declare namespace Messages {
  export {
    type MessagingError0b38e7044b as MessagingError0b38e7044b,
    type MessagingInboundMessagePayload as MessagingInboundMessagePayload,
    type MessagingOutboundMessagePayload as MessagingOutboundMessagePayload,
    type OutboundMessagePayload as OutboundMessagePayload,
    type RcsAgentMessage as RcsAgentMessage,
    type RcsCardContent as RcsCardContent,
    type RcsContentInfo as RcsContentInfo,
    type RcsSuggestion as RcsSuggestion,
    type RcsToItem as RcsToItem,
    type WhatsappContact as WhatsappContact,
    type WhatsappInteractive as WhatsappInteractive,
    type WhatsappLocation as WhatsappLocation,
    type WhatsappMedia as WhatsappMedia,
    type WhatsappMessageContent as WhatsappMessageContent,
    type WhatsappReaction as WhatsappReaction,
    type MessageRetrieveResponse as MessageRetrieveResponse,
    type MessageCancelScheduledResponse as MessageCancelScheduledResponse,
    type MessageRetrieveGroupMessagesResponse as MessageRetrieveGroupMessagesResponse,
    type MessageScheduleResponse as MessageScheduleResponse,
    type MessageSendResponse as MessageSendResponse,
    type MessageSendGroupMmsResponse as MessageSendGroupMmsResponse,
    type MessageSendLongCodeResponse as MessageSendLongCodeResponse,
    type MessageSendNumberPoolResponse as MessageSendNumberPoolResponse,
    type MessageSendShortCodeResponse as MessageSendShortCodeResponse,
    type MessageSendWithAlphanumericSenderResponse as MessageSendWithAlphanumericSenderResponse,
    type MessageWhatsappResponse as MessageWhatsappResponse,
    type MessageSendParams as MessageSendParams,
    type MessageSendLongCodeParams as MessageSendLongCodeParams,
    type MessageSendNumberPoolParams as MessageSendNumberPoolParams,
    type MessageSendShortCodeParams as MessageSendShortCodeParams,
    type MessageSendGroupMmsParams as MessageSendGroupMmsParams,
    type MessageScheduleParams as MessageScheduleParams,
    type MessageSendWithAlphanumericSenderParams as MessageSendWithAlphanumericSenderParams,
    type MessageWhatsappParams as MessageWhatsappParams,
  };

  export {
    Rcs as Rcs,
    type RcGenerateDeeplinkResponse as RcGenerateDeeplinkResponse,
    type RcSendResponse as RcSendResponse,
    type RcGenerateDeeplinkParams as RcGenerateDeeplinkParams,
    type RcSendParams as RcSendParams,
  };
}
