// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import * as AssistantsAPI from './assistants';
import * as Shared from '../../shared';
import * as AvatarsAPI from '../avatars';
import * as ChatAPI from '../chat';
import * as ToolsAPI from '../tools';
import * as CanaryDeploysAPI from './canary-deploys';
import {
  CanaryDeploy,
  CanaryDeployCreateParams,
  CanaryDeployResponse,
  CanaryDeployUpdateParams,
  CanaryDeploys,
  Clause,
  RolloutSlot,
  RuleInput,
  RuleOutput,
  Serve,
} from './canary-deploys';
import * as DeletedAPI from './deleted';
import {
  Deleted,
  DeletedAssistant,
  DeletedAssistantsDefaultFlatPagination,
  DeletedListParams,
  InferenceEmbeddingMeta,
} from './deleted';
import * as InstructionsAPI from './instructions';
import { InstructionEnhanceParams, InstructionEnhanceResponse, Instructions } from './instructions';
import * as ScheduledEventsAPI from './scheduled-events';
import {
  ConversationChannelType,
  EventStatus,
  ScheduledCallSettings,
  ScheduledEventCreateParams,
  ScheduledEventDeleteParams,
  ScheduledEventListParams,
  ScheduledEventListResponse,
  ScheduledEventListResponsesDefaultFlatPagination,
  ScheduledEventResponse,
  ScheduledEventRetrieveParams,
  ScheduledEvents,
  ScheduledPhoneCallEventResponse,
  ScheduledSMSEventResponse,
  SipRegion,
} from './scheduled-events';
import * as TagsAPI from './tags';
import { TagAddParams, TagRemoveParams, Tags, TagsResponse } from './tags';
import * as AssistantsToolsAPI from './tools';
import {
  ToolAddParams,
  ToolAddResponse,
  ToolRemoveParams,
  ToolRemoveResponse,
  ToolTestParams,
  ToolTestResponse,
  Tools,
} from './tools';
import * as VersionsAPI from './versions';
import {
  UpdateAssistant,
  VersionDeleteParams,
  VersionPromoteParams,
  VersionRetrieveParams,
  VersionUpdateParams,
  Versions,
} from './versions';
import * as OpenAIChatAPI from '../openai/chat';
import * as TestsAPI from './tests/tests';
import {
  AssistantTest,
  AssistantTestsDefaultFlatPagination,
  TelnyxConversationChannel,
  TestCreateParams,
  TestListParams,
  TestUpdateParams,
  Tests,
} from './tests/tests';
import { APIPromise } from '../../../core/api-promise';
import { buildHeaders } from '../../../internal/headers';
import { RequestOptions } from '../../../internal/request-options';
import { path } from '../../../internal/utils/path';

/**
 * Configure AI assistant specifications
 */
export class Assistants extends APIResource {
  tests: TestsAPI.Tests = new TestsAPI.Tests(this._client);
  canaryDeploys: CanaryDeploysAPI.CanaryDeploys = new CanaryDeploysAPI.CanaryDeploys(this._client);
  scheduledEvents: ScheduledEventsAPI.ScheduledEvents = new ScheduledEventsAPI.ScheduledEvents(this._client);
  tools: AssistantsToolsAPI.Tools = new AssistantsToolsAPI.Tools(this._client);
  versions: VersionsAPI.Versions = new VersionsAPI.Versions(this._client);
  tags: TagsAPI.Tags = new TagsAPI.Tags(this._client);
  instructions: InstructionsAPI.Instructions = new InstructionsAPI.Instructions(this._client);
  deleted: DeletedAPI.Deleted = new DeletedAPI.Deleted(this._client);

  /**
   * Retrieve a list of all AI Assistants configured by the user.
   *
   * @example
   * ```ts
   * const assistantsList = await client.ai.assistants.list();
   * ```
   */
  list(options?: RequestOptions): APIPromise<AssistantsList> {
    return this._client.get('/ai/assistants', options);
  }

  /**
   * Creates a new AI assistant from the provided configuration, including its model,
   * instructions, and attached tools, and returns the created assistant.
   *
   * @example
   * ```ts
   * const inferenceEmbedding =
   *   await client.ai.assistants.create({
   *     instructions: 'instructions',
   *     name: 'name',
   *   });
   * ```
   */
  create(params: AssistantCreateParams, options?: RequestOptions): APIPromise<InferenceEmbedding> {
    const { 'Idempotency-Key': idempotencyKey, ...body } = params;
    return this._client.post('/ai/assistants', {
      body,
      ...options,
      headers: buildHeaders([
        { ...(idempotencyKey != null ? { 'Idempotency-Key': idempotencyKey } : undefined) },
        options?.headers,
      ]),
    });
  }

  /**
   * Import assistants from external providers. Any assistant that has already been
   * imported will be overwritten with its latest version from the importing
   * provider.
   *
   * @example
   * ```ts
   * const assistantsList = await client.ai.assistants.imports({
   *   api_key_ref: 'string',
   *   provider: 'elevenlabs',
   *   import_ids: ['string'],
   * });
   * ```
   */
  imports(params: AssistantImportsParams, options?: RequestOptions): APIPromise<AssistantsList> {
    const { 'Idempotency-Key': idempotencyKey, ...body } = params;
    return this._client.post('/ai/assistants/import', {
      body,
      ...options,
      headers: buildHeaders([
        { ...(idempotencyKey != null ? { 'Idempotency-Key': idempotencyKey } : undefined) },
        options?.headers,
      ]),
    });
  }

  /**
   * Delete an AI Assistant by `assistant_id`.
   *
   * By default this performs a soft delete: the assistant moves to the Recently
   * Deleted list and stays restorable for 30 days, after which it is permanently
   * deleted automatically. The assistant's versions and TeXML application are
   * preserved during the retention window.
   *
   * Pass `hard_delete=true` to skip the retention window and permanently delete the
   * assistant immediately. A hard delete erases the assistant and all of its
   * versions, and deletes its TeXML application unless phone numbers are still
   * assigned to it. It does not delete conversations, recordings, shared tools the
   * assistant referenced, or knowledge-base embeddings.
   *
   * Deletion fails with `400` if other assistants reference this one through a
   * handoff tool or a conversation-flow edge — remove those references first.
   *
   * @example
   * ```ts
   * const assistant = await client.ai.assistants.delete(
   *   'assistant_id',
   * );
   * ```
   */
  delete(
    assistantID: string,
    params: AssistantDeleteParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<AssistantDeleteResponse> {
    const { hard_delete } = params ?? {};
    return this._client.delete(path`/ai/assistants/${assistantID}`, { query: { hard_delete }, ...options });
  }

  /**
   * Retrieve an AI Assistant configuration by `assistant_id`.
   *
   * @example
   * ```ts
   * const inferenceEmbedding =
   *   await client.ai.assistants.retrieve('assistant_id');
   * ```
   */
  retrieve(
    assistantID: string,
    query: AssistantRetrieveParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<InferenceEmbedding> {
    return this._client.get(path`/ai/assistants/${assistantID}`, { query, ...options });
  }

  /**
   * Updates the specified AI assistant's attributes and returns the updated
   * assistant. The request can also control how the change is promoted across
   * assistant versions. Every update saves a new version, and an assistant keeps at
   * most 10 versions: once it has more, the oldest versions are permanently deleted,
   * except the main version and any version referenced by a traffic distribution
   * rule.
   *
   * @example
   * ```ts
   * const inferenceEmbedding =
   *   await client.ai.assistants.update('assistant_id');
   * ```
   */
  update(
    assistantID: string,
    body: AssistantUpdateParams,
    options?: RequestOptions,
  ): APIPromise<InferenceEmbedding> {
    return this._client.post(path`/ai/assistants/${assistantID}`, { body, ...options });
  }

  /**
   * This endpoint allows a client to send a chat message to a specific AI Assistant.
   * The assistant processes the message and returns a relevant reply based on the
   * current conversation context. Refer to the Conversation API to
   * [create a conversation](https://developers.telnyx.com/api-reference/conversations/create-a-conversation),
   * [filter existing conversations](https://developers.telnyx.com/api-reference/conversations/list-conversations),
   * [fetch messages for a conversation](https://developers.telnyx.com/api-reference/conversations/get-conversation-messages),
   * and
   * [manually add messages to a conversation](https://developers.telnyx.com/api-reference/conversations/create-message).
   *
   * @example
   * ```ts
   * const response = await client.ai.assistants.chat(
   *   'assistant_id',
   *   {
   *     content: 'Tell me a joke about cats',
   *     conversation_id: '42b20469-1215-4a9a-8964-c36f66b406f4',
   *   },
   * );
   * ```
   */
  chat(
    assistantID: string,
    body: AssistantChatParams,
    options?: RequestOptions,
  ): APIPromise<AssistantChatResponse> {
    return this._client.post(path`/ai/assistants/${assistantID}/chat`, { body, ...options });
  }

  /**
   * Clone an existing assistant, excluding telephony and messaging settings.
   *
   * @example
   * ```ts
   * const inferenceEmbedding = await client.ai.assistants.clone(
   *   'assistant_id',
   * );
   * ```
   */
  clone(
    assistantID: string,
    params: AssistantCloneParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<InferenceEmbedding> {
    const { 'Idempotency-Key': idempotencyKey } = params ?? {};
    return this._client.post(path`/ai/assistants/${assistantID}/clone`, {
      ...options,
      headers: buildHeaders([
        { ...(idempotencyKey != null ? { 'Idempotency-Key': idempotencyKey } : undefined) },
        options?.headers,
      ]),
    });
  }

  /**
   * Get an assistant texml by `assistant_id`.
   *
   * @example
   * ```ts
   * const response = await client.ai.assistants.getTexml(
   *   'assistant_id',
   * );
   * ```
   */
  getTexml(assistantID: string, options?: RequestOptions): APIPromise<string> {
    return this._client.get(path`/ai/assistants/${assistantID}/texml`, options);
  }

  /**
   * Send an SMS message for an assistant. This endpoint:
   *
   * 1. Validates the assistant exists and has messaging profile configured
   * 2. If should_create_conversation is true, creates a new conversation with
   *    metadata
   * 3. Sends the SMS message (If `text` is set, this will be sent. Otherwise, if
   *    this is the first message in the conversation and the assistant has a
   *    `greeting` configured, this will be sent. Otherwise the assistant will
   *    generate the text to send.)
   * 4. Updates conversation metadata if provided
   * 5. Returns the conversation ID
   *
   * @example
   * ```ts
   * const response = await client.ai.assistants.sendSMS(
   *   'assistant_id',
   *   {
   *     from: 'From',
   *     to: 'To',
   *     text: 'Text',
   *   },
   * );
   * ```
   */
  sendSMS(
    assistantID: string,
    params: AssistantSendSMSParams,
    options?: RequestOptions,
  ): APIPromise<AssistantSendSMSResponse> {
    const { 'Idempotency-Key': idempotencyKey, ...body } = params;
    return this._client.post(path`/ai/assistants/${assistantID}/chat/sms`, {
      body,
      ...options,
      headers: buildHeaders([
        { ...(idempotencyKey != null ? { 'Idempotency-Key': idempotencyKey } : undefined) },
        options?.headers,
      ]),
    });
  }

  /**
   * Start a WhatsApp conversation with a customer from the business side. This
   * endpoint:
   *
   * 1. Validates that `from` is a WhatsApp number on your account whose messaging
   *    profile has this assistant configured
   * 2. Creates a new `whatsapp_chat` conversation with the provided metadata
   * 3. Asks the assistant to pick one of its approved WhatsApp templates and fill
   *    its variables from `content`
   * 4. Sends the template from `from` to `to`
   * 5. Returns the conversation ID and the message ID
   *
   * When the customer replies, the reply is routed to the same conversation and the
   * assistant answers within the 24-hour customer service window. The assistant
   * needs a `whatsapp_template` tool with at least one approved template, data
   * retention enabled and PII redaction disabled.
   *
   * @example
   * ```ts
   * const response = await client.ai.assistants.whatsapp(
   *   'assistant_id',
   *   {
   *     content:
   *       'Send the login verification code 482913 to the customer.',
   *     from: '+13125550001',
   *     to: '+13125550002',
   *     conversation_metadata: { order_id: 'A1' },
   *   },
   * );
   * ```
   */
  whatsapp(
    assistantID: string,
    params: AssistantWhatsappParams,
    options?: RequestOptions,
  ): APIPromise<AssistantWhatsappResponse> {
    const { 'Idempotency-Key': idempotencyKey, ...body } = params;
    return this._client.post(path`/ai/assistants/${assistantID}/chat/whatsapp`, {
      body,
      ...options,
      headers: buildHeaders([
        { ...(idempotencyKey != null ? { 'Idempotency-Key': idempotencyKey } : undefined) },
        options?.headers,
      ]),
    });
  }

  /**
   * Restore a soft-deleted assistant from the Recently Deleted list.
   *
   * The assistant becomes fully active again with its versions and TeXML application
   * as they were at deletion time. Restoring does not re-enable numbers or
   * connections that were released separately after the deletion.
   *
   * @example
   * ```ts
   * const inferenceEmbedding =
   *   await client.ai.assistants.restore('assistant_id');
   * ```
   */
  restore(assistantID: string, options?: RequestOptions): APIPromise<InferenceEmbedding> {
    return this._client.post(path`/ai/assistants/${assistantID}/restore`, options);
  }
}

/**
 * Numeric expression: applies an arithmetic operator to two sub-expressions.
 *
 * Useful for derived numeric checks, e.g. `cart_total + shipping > 50`. Both
 * operands should resolve to numbers at runtime.
 */
export interface ArithmeticExpression {
  /**
   * Operand sub-expression (Expression AST node). Typed as free-form JSON to support
   * arbitrary recursion depth without an uncompilable by-value self-reference; see
   * the Expression schema for the variant structure.
   */
  left: unknown;

  /**
   * Arithmetic operator applied to `left` and `right`.
   */
  op: '+' | '-' | '*' | '/' | '%';

  /**
   * Operand sub-expression (Expression AST node). Typed as free-form JSON to support
   * arbitrary recursion depth without an uncompilable by-value self-reference; see
   * the Expression schema for the variant structure.
   */
  right: unknown;

  type: 'arithmetic';
}

/**
 * Assistant configuration including choice of LLM, custom instructions, and tools.
 */
export interface Assistant {
  /**
   * The system instructions that the voice assistant uses during the gather command
   */
  instructions?: string;

  /**
   * The model to be used by the voice assistant.
   */
  model?: string;

  /**
   * This is necessary only if the model selected is from OpenAI. You would pass the
   * `identifier` for an integration secret
   * [/v2/integration_secrets](https://developers.telnyx.com/api/secrets-manager/integration-secrets/create-integration-secret)
   * that refers to your OpenAI API Key. Warning: Free plans are unlikely to work
   * with this integration.
   */
  openai_api_key_ref?: string;

  /**
   * The tools that the voice assistant can use.
   */
  tools?: Array<
    | Shared.BookAppointmentTool
    | Shared.CheckAvailabilityTool
    | WebhookTool
    | HangupTool
    | TransferTool
    | Shared.CallControlRetrievalTool
  >;
}

/**
 * A remote agent, reachable over the A2A (Agent2Agent) protocol, that an assistant
 * can delegate to. Tools are not configured here: at the start of every
 * conversation the agent's card is fetched and one tool is derived per skill the
 * card advertises.
 */
export interface AssistantA2AAgent {
  /**
   * Identifies the agent and seeds the names of the tools derived from its card
   * (`a2a_<name>_<skill_id>`). Characters outside `[A-Za-z0-9_]` are replaced with
   * `_` before the tool name is built, so two agents whose names differ only in
   * punctuation collide and are rejected.
   */
  name: string;

  /**
   * The agent's base URL, or the URL of its agent card. At most 2,048 bytes once
   * UTF-8 encoded. `/.well-known/agent-card.json` is appended to the path unless it
   * already ends in `.json`. Must be an `http://` or `https://` URL for an
   * externally reachable host: internal destinations (`localhost`, private and
   * reserved IP ranges, `.local` domains) are rejected, and the hostname may not
   * contain a `{{...}}` placeholder. Placeholders in the path are allowed.
   */
  url: string;

  /**
   * When `true`, the assistant hands the turn straight back to the model and the
   * agent's answer is delivered into the conversation once it arrives, instead of
   * the caller waiting for it in silence.
   */
  async?: boolean;

  /**
   * Headers sent when fetching this agent's card and on every call made to it. Use
   * them to authenticate to the agent.
   */
  headers?: Array<AssistantA2AAgent.Header>;

  /**
   * Filler messages spoken while a call to this agent is in progress.
   * `request_start` messages are spoken immediately when the call begins.
   * `request_response_delayed` messages are spoken after `timing_ms` has elapsed
   * only if the agent has not answered yet. Filler messages are not used when
   * `async` is `true`.
   */
  messages?: Array<
    AssistantA2AAgent.A2AAgentRequestStartMessage | AssistantA2AAgent.A2AAgentRequestResponseDelayedMessage
  >;

  /**
   * How often, in milliseconds, to poll an agent task that has not finished yet.
   * Defaults to 500.
   */
  poll_interval_ms?: number;

  /**
   * Total budget, in milliseconds, for one call to this agent, including any time
   * spent polling a task that is still running. Omit to inherit the assistant's tool
   * timeout.
   */
  timeout_ms?: number;
}

export namespace AssistantA2AAgent {
  /**
   * A header sent when fetching an A2A agent's card and on every call made to that
   * agent.
   */
  export interface Header {
    /**
     * HTTP header name. May only contain alphanumeric characters, hyphens, and
     * underscores, or a `{{dynamic_variable}}` placeholder surrounded by those
     * characters.
     */
    name: string;

    /**
     * Header value, stored exactly as written. It may be a literal, a
     * `{{dynamic_variable}}`, or an
     * `{{#integration_secret}}identifier{{/integration_secret}}` section that resolves
     * to a stored integration secret when the conversation starts. Control characters
     * are not allowed. The encrypted `{{variable | encryption_secret_ref}}` form used
     * for per-caller credentials is not resolved here and is rejected when the
     * assistant is saved.
     */
    value: string;
  }

  export interface A2AAgentRequestStartMessage {
    /**
     * The text the assistant speaks.
     */
    content: string;

    /**
     * Speak the filler message immediately when the call to the agent begins.
     */
    type: 'request_start';

    /**
     * An optional delay value. This value is ignored for `request_start` messages.
     */
    timing_ms?: number;
  }

  export interface A2AAgentRequestResponseDelayedMessage {
    /**
     * The text the assistant speaks.
     */
    content: string;

    /**
     * How long to wait, in milliseconds, before speaking this message.
     */
    timing_ms: number;

    /**
     * Speak the filler message only if the agent has not answered yet after
     * `timing_ms`.
     */
    type: 'request_response_delayed';
  }
}

/**
 * Reference to a connected integration attached to an assistant. Discover
 * available integrations with `/ai/integrations` and connected integrations with
 * `/ai/integrations/connections`.
 */
export interface AssistantIntegration {
  /**
   * Catalog integration ID to attach. This is the `id` from the integrations catalog
   * at `/ai/integrations` (the same value also appears as `integration_id` on
   * entries returned by `/ai/integrations/connections`). It is **not** the
   * connection-level `id` from `/ai/integrations/connections`.
   */
  integration_id: string;

  /**
   * Optional per-assistant allowlist of integration tool names. When omitted or
   * empty, all tools allowed by the connected integration are available to the
   * assistant.
   */
  allowed_list?: Array<string>;
}

/**
 * Reference to an MCP server attached to an assistant. Create and manage MCP
 * servers with the `/ai/mcp_servers` endpoints, then attach them to assistants by
 * ID.
 */
export interface AssistantMcpServer {
  /**
   * ID of the MCP server to attach. This must be the `id` of an MCP server returned
   * by the `/ai/mcp_servers` endpoints.
   */
  id: string;

  /**
   * Optional per-assistant allowlist of MCP tool names. When omitted, the assistant
   * uses the MCP server's configured `allowed_tools`.
   */
  allowed_tools?: Array<string>;
}

/**
 * The handoff tool allows the assistant to hand off control of the conversation to
 * another AI assistant. By default, this will happen transparently to the end
 * user.
 */
export type AssistantTool =
  | AssistantTool.Function
  | InferenceEmbeddingWebhookToolParams
  | AssistantTool.ClientSideTool
  | RetrievalTool
  | AssistantTool.Handoff
  | AssistantTool.Hangup
  | AssistantTool.Transfer
  | AssistantTool.Invite
  | AssistantTool.Refer
  | AssistantTool.SendDtmf
  | AssistantTool.SendMessage
  | AssistantTool.SkipTurn
  | AssistantTool.Vision
  | AssistantTool.Pay
  | AssistantTool.UpdateDynamicVariables;

export namespace AssistantTool {
  export interface Function {
    function: OpenAIChatAPI.FunctionDefinition;

    type: 'function';

    /**
     * Whether this tool comes from the shared Tools Library. Responses merge shared
     * tools into `tools` with `shared: true`; inline tools carry `shared: false`.
     * Read-only: set by the server, not accepted in requests. When updating an
     * assistant, omit `shared: true` tools from the request `tools` array and manage
     * them through `tool_ids` instead — re-sending their definitions creates an inline
     * duplicate (rejected with error code 10015 when the type allows only one instance
     * per assistant).
     */
    shared?: boolean;
  }

  export interface ClientSideTool {
    client_side_tool: ClientSideTool.ClientSideTool;

    type: 'client_side_tool';

    /**
     * Whether this tool comes from the shared Tools Library. Responses merge shared
     * tools into `tools` with `shared: true`; inline tools carry `shared: false`.
     * Read-only: set by the server, not accepted in requests. When updating an
     * assistant, omit `shared: true` tools from the request `tools` array and manage
     * them through `tool_ids` instead — re-sending their definitions creates an inline
     * duplicate (rejected with error code 10015 when the type allows only one instance
     * per assistant).
     */
    shared?: boolean;
  }

  export namespace ClientSideTool {
    export interface ClientSideTool {
      /**
       * The description of the tool.
       */
      description: string;

      /**
       * The name of the tool.
       */
      name: string;

      /**
       * The parameters the tool accepts, described as a JSON Schema object. See the
       * [JSON Schema reference](https://json-schema.org/understanding-json-schema) for
       * documentation about the format
       */
      parameters: ClientSideTool.Parameters;
    }

    export namespace ClientSideTool {
      /**
       * The parameters the tool accepts, described as a JSON Schema object. See the
       * [JSON Schema reference](https://json-schema.org/understanding-json-schema) for
       * documentation about the format
       */
      export interface Parameters {
        /**
         * The properties of the parameters.
         */
        properties?: { [key: string]: unknown };

        /**
         * The required properties of the parameters.
         */
        required?: Array<string>;

        type?: 'object';
      }
    }
  }

  /**
   * The handoff tool allows the assistant to hand off control of the conversation to
   * another AI assistant. By default, this will happen transparently to the end
   * user.
   */
  export interface Handoff {
    handoff: Handoff.Handoff;

    type: 'handoff';

    /**
     * Whether this tool comes from the shared Tools Library. Responses merge shared
     * tools into `tools` with `shared: true`; inline tools carry `shared: false`.
     * Read-only: set by the server, not accepted in requests. When updating an
     * assistant, omit `shared: true` tools from the request `tools` array and manage
     * them through `tool_ids` instead — re-sending their definitions creates an inline
     * duplicate (rejected with error code 10015 when the type allows only one instance
     * per assistant).
     */
    shared?: boolean;
  }

  export namespace Handoff {
    export interface Handoff {
      /**
       * List of possible assistants that can receive a handoff.
       */
      ai_assistants: Array<Handoff.AIAssistant>;

      /**
       * With the unified voice mode all assistants share the same voice, making the
       * handoff transparent to the user. With the distinct voice mode all assistants
       * retain their voice configuration, providing the experience of a conference call
       * with a team of assistants.
       */
      voice_mode?: 'unified' | 'distinct';
    }

    export namespace Handoff {
      export interface AIAssistant {
        /**
         * The ID of the assistant to hand off to.
         */
        id: string;

        /**
         * Helpful name for giving context on when to handoff to the assistant.
         */
        name: string;
      }
    }
  }

  export interface Hangup {
    hangup: AssistantsAPI.HangupToolParams;

    type: 'hangup';

    /**
     * Whether this tool comes from the shared Tools Library. Responses merge shared
     * tools into `tools` with `shared: true`; inline tools carry `shared: false`.
     * Read-only: set by the server, not accepted in requests. When updating an
     * assistant, omit `shared: true` tools from the request `tools` array and manage
     * them through `tool_ids` instead — re-sending their definitions creates an inline
     * duplicate (rejected with error code 10015 when the type allows only one instance
     * per assistant).
     */
    shared?: boolean;
  }

  export interface Transfer {
    transfer: Transfer.Transfer;

    type: 'transfer';

    /**
     * Whether this tool comes from the shared Tools Library. Responses merge shared
     * tools into `tools` with `shared: true`; inline tools carry `shared: false`.
     * Read-only: set by the server, not accepted in requests. When updating an
     * assistant, omit `shared: true` tools from the request `tools` array and manage
     * them through `tool_ids` instead — re-sending their definitions creates an inline
     * duplicate (rejected with error code 10015 when the type allows only one instance
     * per assistant).
     */
    shared?: boolean;
  }

  export namespace Transfer {
    export interface Transfer {
      /**
       * Number or SIP URI placing the call.
       */
      from: string;

      /**
       * The different possible targets of the transfer. The assistant will be able to
       * choose one of the targets to transfer the call to. This can also be a dynamic
       * variable string like `{{ targets }}` where `targets` is returned by the dynamic
       * variables webhook and resolves to an array of target objects at runtime.
       */
      targets: Array<Transfer.TargetsList> | string;

      /**
       * Plays a short beep once the transfer completes and the calls are bridged, so the
       * transfer destination knows the caller is now on the line. The warm transfer
       * message plays before the bridge; this marks the moment the caller actually
       * joins. Works with and without `warm_transfer_acceptance`.
       */
      bridge_beep?: Transfer.BridgeBeep;

      /**
       * Custom headers to be added to the SIP INVITE for the transfer command.
       */
      custom_headers?: Array<Transfer.CustomHeader>;

      /**
       * A description of the transfer tool. By default, Telnyx generates this
       * automatically based on the configured targets. Typically only set when importing
       * an assistant from another provider that allowed a custom description; in that
       * case the provided value is preserved. Most users should leave this empty and let
       * Telnyx manage it.
       */
      description?: string;

      /**
       * How long, in seconds, the dialled destination may keep ringing before the
       * transfer leg is hung up. Mirrors the Call Control dial command's `timeout_secs`
       * (minimum 5, maximum 600); when omitted, the transfer default of 30 seconds
       * applies. The warm-transfer acceptance `timeout_secs` is the separate post-answer
       * consult timer.
       */
      dial_timeout_secs?: number;

      /**
       * The number the inbound call was received on, forwarded so an unverified
       * non-Telnyx `from` can be used as the caller id -- typically to transfer out as
       * the original caller by pairing `from: "{{telnyx_end_user_target}}"` with
       * `diversion: "{{telnyx_agent_target}}"`. The caller id is only accepted while
       * that number is still on an active inbound call to this `diversion` number, and
       * the `diversion` number must be one you own or have verified.
       */
      diversion?: string;

      /**
       * SIP edge region the transfer leg egresses from (the Call Control dial command's
       * `sip_region`). When omitted, the default `US` region is used; the platform
       * validates the value.
       */
      sip_region?: ScheduledEventsAPI.SipRegion;

      /**
       * Configuration for voicemail detection (AMD - Answering Machine Detection) on the
       * transferred call. Allows the assistant to detect when a voicemail system answers
       * the transferred call and take appropriate action.
       */
      voicemail_detection?: Transfer.VoicemailDetection;

      /**
       * Optional delay in milliseconds before playing the warm message audio when the
       * transferred call is answered. When set, the audio_url is not included in the
       * dial command; instead, playback starts after the specified delay. When not set,
       * existing behavior (audio_url in dial) is preserved.
       */
      warm_message_delay_ms?: number | null;

      /**
       * Requires the transfer destination to accept the call before the caller is
       * bridged. When enabled, the assistant speaks privately with the destination after
       * they answer — delivering the warm transfer message and asking whether they take
       * the call — while the caller keeps hearing ringback. The assistant then finalizes
       * the transfer with the built-in `complete_transfer` tool: an accept bridges the
       * calls, a decline hangs up the destination and returns the assistant to the
       * caller with the reason the destination gave. Requires either
       * `warm_transfer_instructions` or a `message` on every target, otherwise the
       * assistant fails to save. Only available for calls started with
       * `ai_assistant_start`; single-caller conversations only (a conference or
       * additional invited participants fall back to a regular warm transfer).
       */
      warm_transfer_acceptance?: Transfer.WarmTransferAcceptance;

      /**
       * Natural language instructions for your agent for how to provide context for the
       * transfer recipient.
       */
      warm_transfer_instructions?: string;
    }

    export namespace Transfer {
      export interface TargetsList {
        /**
         * The destination number or SIP URI of the call.
         */
        to: string;

        /**
         * DTMF digits to send automatically after the transfer destination answers. Useful
         * for reaching an extension behind an IVR (e.g. `"200"` to dial extension 200 once
         * the called party picks up). Allowed characters: `0-9`, `A-D`, `w` (0.5s pause),
         * `W` (1s pause), `*`, `#`. Maximum 64 characters. When omitted, no automatic DTMF
         * is sent.
         */
        extension?: string;

        /**
         * Media encryption for the transfer leg: `SRTP` (SDES-SRTP) or `DTLS` (DTLS-SRTP).
         * Applies when `to` is a SIP URI; ignored for phone numbers.
         */
        media_encryption?: 'disabled' | 'SRTP' | 'DTLS';

        /**
         * The warm transfer message to deliver to this specific target. When set, it takes
         * precedence over the message the assistant composes from
         * `warm_transfer_instructions`.
         */
        message?: string;

        /**
         * The name of the target.
         */
        name?: string;

        /**
         * SIP Authentication password used for SIP challenges. Applies when `to` is a SIP
         * URI.
         */
        sip_auth_password?: string;

        /**
         * SIP Authentication username used for SIP challenges. Applies when `to` is a SIP
         * URI.
         */
        sip_auth_username?: string;

        /**
         * SIP signaling transport for the transfer leg. Use `TLS` for endpoints that only
         * accept TLS (typically on port 5061), such as Cisco Webex. Applies when `to` is a
         * SIP URI; ignored for phone numbers.
         */
        sip_transport_protocol?: 'UDP' | 'TCP' | 'TLS';
      }

      /**
       * Plays a short beep once the transfer completes and the calls are bridged, so the
       * transfer destination knows the caller is now on the line. The warm transfer
       * message plays before the bridge; this marks the moment the caller actually
       * joins. Works with and without `warm_transfer_acceptance`.
       */
      export interface BridgeBeep {
        /**
         * Whether to play the beep when the calls are bridged.
         */
        enabled?: boolean;

        /**
         * Who hears the beep. `self` plays it to the transfer destination only; `both`
         * plays it to the destination and the original caller.
         */
        target_legs?: 'self' | 'both';
      }

      export interface CustomHeader {
        name?: string;

        /**
         * The value of the header. Note that we support mustache templating for the value.
         * For example you can use
         * `{{#integration_secret}}test-secret{{/integration_secret}}` to pass the value of
         * the integration secret.
         */
        value?: string;
      }

      /**
       * Configuration for voicemail detection (AMD - Answering Machine Detection) on the
       * transferred call. Allows the assistant to detect when a voicemail system answers
       * the transferred call and take appropriate action.
       */
      export interface VoicemailDetection {
        /**
         * Advanced AMD detection configuration parameters. All values are optional -
         * Telnyx will use defaults if not specified.
         */
        detection_config?: VoicemailDetection.DetectionConfig;

        /**
         * The AMD detection mode to use. 'premium' enables premium answering machine
         * detection. 'disabled' turns off AMD detection.
         */
        detection_mode?: 'disabled' | 'premium';

        /**
         * Action to take when voicemail is detected on the transferred call.
         */
        on_voicemail_detected?: VoicemailDetection.OnVoicemailDetected;
      }

      export namespace VoicemailDetection {
        /**
         * Advanced AMD detection configuration parameters. All values are optional -
         * Telnyx will use defaults if not specified.
         */
        export interface DetectionConfig {
          /**
           * Duration of silence after greeting detection before finalizing the result.
           */
          after_greeting_silence_millis?: number;

          /**
           * Maximum silence duration between words during greeting.
           */
          between_words_silence_millis?: number;

          /**
           * Expected duration of greeting speech.
           */
          greeting_duration_millis?: number;

          /**
           * Duration of silence after the greeting to wait before considering the greeting
           * complete.
           */
          greeting_silence_duration_millis?: number;

          /**
           * Maximum time to spend analyzing the greeting.
           */
          greeting_total_analysis_time_millis?: number;

          /**
           * Maximum silence duration at the start of the call before speech.
           */
          initial_silence_millis?: number;

          /**
           * Maximum number of words expected in a human greeting.
           */
          maximum_number_of_words?: number;

          /**
           * Maximum duration of a single word.
           */
          maximum_word_length_millis?: number;

          /**
           * Minimum duration for audio to be considered a word.
           */
          min_word_length_millis?: number;

          /**
           * Audio level threshold for silence detection.
           */
          silence_threshold?: number;

          /**
           * Total time allowed for AMD analysis.
           */
          total_analysis_time_millis?: number;
        }

        /**
         * Action to take when voicemail is detected on the transferred call.
         */
        export interface OnVoicemailDetected {
          /**
           * The action to take when voicemail is detected. 'stop_transfer' hangs up
           * immediately. 'leave_message_and_stop_transfer' leaves a message then hangs up.
           */
          action?: 'stop_transfer' | 'leave_message_and_stop_transfer';

          /**
           * Configuration for the voicemail message to leave. Only applicable when action is
           * 'leave_message_and_stop_transfer'.
           */
          voicemail_message?: OnVoicemailDetected.VoicemailMessage;
        }

        export namespace OnVoicemailDetected {
          /**
           * Configuration for the voicemail message to leave. Only applicable when action is
           * 'leave_message_and_stop_transfer'.
           */
          export interface VoicemailMessage {
            /**
             * The specific message to leave as voicemail (converted to speech). Only
             * applicable when type is 'message'.
             */
            message?: string;

            /**
             * The type of voicemail message. Use 'message' to leave a specific TTS message, or
             * 'warm_transfer_instructions' to play the warm transfer audio.
             */
            type?: 'message' | 'warm_transfer_instructions';
          }
        }
      }

      /**
       * Requires the transfer destination to accept the call before the caller is
       * bridged. When enabled, the assistant speaks privately with the destination after
       * they answer — delivering the warm transfer message and asking whether they take
       * the call — while the caller keeps hearing ringback. The assistant then finalizes
       * the transfer with the built-in `complete_transfer` tool: an accept bridges the
       * calls, a decline hangs up the destination and returns the assistant to the
       * caller with the reason the destination gave. Requires either
       * `warm_transfer_instructions` or a `message` on every target, otherwise the
       * assistant fails to save. Only available for calls started with
       * `ai_assistant_start`; single-caller conversations only (a conference or
       * additional invited participants fall back to a regular warm transfer).
       */
      export interface WarmTransferAcceptance {
        /**
         * Whether the destination must accept the transfer before the calls are bridged.
         */
        enabled?: boolean;

        /**
         * Controls whether the private exchange between the assistant and the transfer
         * destination is kept out of the conversation. With `private` (default) the
         * exchange never reaches the conversation history, AI conversations, webhooks or
         * insights, and the transfer tool result is rewritten with the outcome only. With
         * `shared` the exchange stays in the conversation like any other messages.
         */
        end_user_target_context_mode?: 'private' | 'shared';

        /**
         * Fail closed when the acceptance consult cannot run. Off by default: if the
         * consult cannot be set up for any reason — including where acceptance is
         * unavailable at all (`gather_using_ai`, Conversation Relay or web calls, a
         * conference, or additional invited participants) — the transfer degrades to a
         * plain warm transfer (the warm transfer message is played to the destination as
         * audio and the calls are bridged anyway). Set to true to treat those paths as a
         * decline instead: the destination is disconnected without being asked, the
         * assistant returns to the caller, and no bridge happens without an acceptance.
         * Only consult-setup failures are affected; the destination must still explicitly
         * accept on every consult that does run.
         */
        require_acceptance?: boolean;

        /**
         * How long, in seconds, the destination has to accept the transfer, counted from
         * when the private consult starts (right after the destination answers, or after
         * `warm_message_delay_ms`). The caller keeps hearing ringback the whole time. If
         * no acceptance arrives in time, the destination is hung up and the assistant
         * returns to the caller (the transfer fails as a timeout). Raise it for
         * destinations that answer before a human is on the line, such as a call-center
         * queue/ACD or an IVR playing hold audio; keep it as short as practical, since the
         * caller waits on ringback until it expires.
         */
        timeout_secs?: number;
      }
    }
  }

  export interface Invite {
    invite: Invite.Invite;

    type: 'invite';

    /**
     * Whether this tool comes from the shared Tools Library. Responses merge shared
     * tools into `tools` with `shared: true`; inline tools carry `shared: false`.
     * Read-only: set by the server, not accepted in requests. When updating an
     * assistant, omit `shared: true` tools from the request `tools` array and manage
     * them through `tool_ids` instead — re-sending their definitions creates an inline
     * duplicate (rejected with error code 10015 when the type allows only one instance
     * per assistant).
     */
    shared?: boolean;
  }

  export namespace Invite {
    export interface Invite {
      /**
       * Number or SIP URI placing the call.
       */
      from: string;

      /**
       * Custom headers to be added to the SIP INVITE for the invite command.
       */
      custom_headers?: Array<Invite.CustomHeader>;

      /**
       * The different possible targets of the invite. The assistant will be able to
       * choose one of the targets to invite to the call. This can also be a dynamic
       * variable string like `{{ targets }}` where `targets` is returned by the dynamic
       * variables webhook and resolves to an array of target objects at runtime. If
       * omitted or null, the invite tool can still be configured and targets may be
       * supplied dynamically at runtime.
       */
      targets?: Array<Invite.TargetsList> | string | null;

      /**
       * Configuration for voicemail detection (AMD - Answering Machine Detection) on the
       * invited call.
       */
      voicemail_detection?: Invite.VoicemailDetection;
    }

    export namespace Invite {
      export interface CustomHeader {
        name?: string;

        /**
         * The value of the header. Note that we support mustache templating for the value.
         * For example you can use
         * `{{#integration_secret}}test-secret{{/integration_secret}}` to pass the value of
         * the integration secret.
         */
        value?: string;
      }

      export interface TargetsList {
        /**
         * The destination number or SIP URI of the call.
         */
        to: string;

        /**
         * The name of the target.
         */
        name?: string;
      }

      /**
       * Configuration for voicemail detection (AMD - Answering Machine Detection) on the
       * invited call.
       */
      export interface VoicemailDetection {
        /**
         * The AMD detection mode to use. 'premium' enables premium answering machine
         * detection. 'disabled' turns off AMD detection.
         */
        detection_mode?: 'disabled' | 'premium';

        /**
         * Action to take when voicemail is detected on the invited call.
         */
        on_voicemail_detected?: VoicemailDetection.OnVoicemailDetected;
      }

      export namespace VoicemailDetection {
        /**
         * Action to take when voicemail is detected on the invited call.
         */
        export interface OnVoicemailDetected {
          /**
           * The action to take when voicemail is detected.
           */
          action?: 'stop_invite';
        }
      }
    }
  }

  export interface Refer {
    refer: Refer.Refer;

    type: 'refer';

    /**
     * Whether this tool comes from the shared Tools Library. Responses merge shared
     * tools into `tools` with `shared: true`; inline tools carry `shared: false`.
     * Read-only: set by the server, not accepted in requests. When updating an
     * assistant, omit `shared: true` tools from the request `tools` array and manage
     * them through `tool_ids` instead — re-sending their definitions creates an inline
     * duplicate (rejected with error code 10015 when the type allows only one instance
     * per assistant).
     */
    shared?: boolean;
  }

  export namespace Refer {
    export interface Refer {
      /**
       * The different possible targets of the SIP refer. The assistant will be able to
       * choose one of the targets to refer the call to.
       */
      targets: Array<Refer.Target>;

      /**
       * Custom headers to be added to the SIP REFER.
       */
      custom_headers?: Array<Refer.CustomHeader>;

      /**
       * SIP headers to be added to the SIP REFER. Currently only User-to-User and
       * Diversion headers are supported.
       */
      sip_headers?: Array<Refer.SipHeader>;
    }

    export namespace Refer {
      export interface Target {
        /**
         * The name of the target.
         */
        name: string;

        /**
         * The SIP URI to which the call will be referred.
         */
        sip_address: string;

        /**
         * SIP Authentication password used for SIP challenges.
         */
        sip_auth_password?: string;

        /**
         * SIP Authentication username used for SIP challenges.
         */
        sip_auth_username?: string;
      }

      export interface CustomHeader {
        name?: string;

        /**
         * The value of the header. Note that we support mustache templating for the value.
         * For example you can use
         * `{{#integration_secret}}test-secret{{/integration_secret}}` to pass the value of
         * the integration secret.
         */
        value?: string;
      }

      export interface SipHeader {
        name?: 'User-to-User' | 'Diversion';

        /**
         * The value of the header. Note that we support mustache templating for the value.
         * For example you can use
         * `{{#integration_secret}}test-secret{{/integration_secret}}` to pass the value of
         * the integration secret.
         */
        value?: string;
      }
    }
  }

  export interface SendDtmf {
    send_dtmf: { [key: string]: unknown };

    type: 'send_dtmf';

    /**
     * Whether this tool comes from the shared Tools Library. Responses merge shared
     * tools into `tools` with `shared: true`; inline tools carry `shared: false`.
     * Read-only: set by the server, not accepted in requests. When updating an
     * assistant, omit `shared: true` tools from the request `tools` array and manage
     * them through `tool_ids` instead — re-sending their definitions creates an inline
     * duplicate (rejected with error code 10015 when the type allows only one instance
     * per assistant).
     */
    shared?: boolean;
  }

  /**
   * The send_message tool allows the assistant to send SMS or MMS messages to the
   * end user. The 'to' and 'from' addresses are automatically determined from the
   * conversation context, and the message text is generated by the assistant unless
   * a message_template is provided for runtime variable substitution.
   */
  export interface SendMessage {
    send_message: SendMessage.SendMessage;

    type: 'send_message';

    /**
     * Whether this tool comes from the shared Tools Library. Responses merge shared
     * tools into `tools` with `shared: true`; inline tools carry `shared: false`.
     * Read-only: set by the server, not accepted in requests. When updating an
     * assistant, omit `shared: true` tools from the request `tools` array and manage
     * them through `tool_ids` instead — re-sending their definitions creates an inline
     * duplicate (rejected with error code 10015 when the type allows only one instance
     * per assistant).
     */
    shared?: boolean;
  }

  export namespace SendMessage {
    export interface SendMessage {
      /**
       * Optional message template with dynamic variable support using mustache syntax
       * (e.g., {{variable_name}}). When set, the assistant will use this template for
       * the SMS body instead of generating one. Dynamic variables like
       * {{telnyx_end_user_target}}, {{telnyx_agent_target}}, and custom webhook-provided
       * variables will be resolved at runtime.
       */
      message_template?: string | null;

      [k: string]: unknown;
    }
  }

  export interface SkipTurn {
    skip_turn: SkipTurn.SkipTurn;

    type: 'skip_turn';

    /**
     * Whether this tool comes from the shared Tools Library. Responses merge shared
     * tools into `tools` with `shared: true`; inline tools carry `shared: false`.
     * Read-only: set by the server, not accepted in requests. When updating an
     * assistant, omit `shared: true` tools from the request `tools` array and manage
     * them through `tool_ids` instead — re-sending their definitions creates an inline
     * duplicate (rejected with error code 10015 when the type allows only one instance
     * per assistant).
     */
    shared?: boolean;
  }

  export namespace SkipTurn {
    export interface SkipTurn {
      /**
       * The description of the function that will be passed to the assistant.
       */
      description?: string;
    }
  }

  /**
   * Lets the assistant look at recent image frames the client sent into the
   * conversation (for example webcam or screen-share frames). Frames are sent with
   * `conversation.item.create` and `item.buffer: true`; they never trigger a
   * response on their own. The assistant decides when to look and which frames it
   * needs. Requires a model that supports image input.
   */
  export interface Vision {
    type: 'vision';

    /**
     * Whether this tool comes from the shared Tools Library. Responses merge shared
     * tools into `tools` with `shared: true`; inline tools carry `shared: false`.
     * Read-only: set by the server, not accepted in requests. When updating an
     * assistant, omit `shared: true` tools from the request `tools` array and manage
     * them through `tool_ids` instead — re-sending their definitions creates an inline
     * duplicate (rejected with error code 10015 when the type allows only one instance
     * per assistant).
     */
    shared?: boolean;

    vision?: ToolsAPI.VisionToolParams;
  }

  /**
   * The pay tool allows the assistant to collect card payments from the caller via
   * DTMF during the conversation. Recording is automatically paused while the pay
   * tool is active and resumes when the payment flow completes. The connector_name
   * must reference a pay connector configured in the Telnyx API.
   */
  export interface Pay {
    pay: ToolsAPI.PayToolParams;

    type: 'pay';

    /**
     * Whether this tool comes from the shared Tools Library. Responses merge shared
     * tools into `tools` with `shared: true`; inline tools carry `shared: false`.
     * Read-only: set by the server, not accepted in requests. When updating an
     * assistant, omit `shared: true` tools from the request `tools` array and manage
     * them through `tool_ids` instead — re-sending their definitions creates an inline
     * duplicate (rejected with error code 10015 when the type allows only one instance
     * per assistant).
     */
    shared?: boolean;
  }

  /**
   * The update_dynamic_variables tool lets the assistant write values into the
   * conversation's dynamic-variables context during the call. Updated variables are
   * available to later `{{variable}}` interpolation (prompts, speak nodes, message
   * templates) and to flow edge conditions. Declare each variable the assistant is
   * allowed to set under `updatable_variables`.
   */
  export interface UpdateDynamicVariables {
    type: 'update_dynamic_variables';

    /**
     * Configuration for an update_dynamic_variables tool.
     */
    update_dynamic_variables: ToolsAPI.UpdateDynamicVariablesToolParams;

    /**
     * Whether this tool comes from the shared Tools Library. Responses merge shared
     * tools into `tools` with `shared: true`; inline tools carry `shared: false`.
     * Read-only: set by the server, not accepted in requests. When updating an
     * assistant, omit `shared: true` tools from the request `tools` array and manage
     * them through `tool_ids` instead — re-sending their definitions creates an inline
     * duplicate (rejected with error code 10015 when the type allows only one instance
     * per assistant).
     */
    shared?: boolean;
  }
}

export interface AssistantsList {
  data: Array<InferenceEmbedding>;
}

export interface AudioVisualizerConfig {
  /**
   * The color theme for the audio visualizer.
   */
  color?: 'verdant' | 'twilight' | 'bloom' | 'mystic' | 'flare' | 'glacier';

  /**
   * The preset style for the audio visualizer.
   */
  preset?: string;
}

/**
 * Authentication method used when connecting to the external LLM endpoint.
 */
export type AuthenticationMethod = 'token' | 'certificate';

/**
 * Configuration for the Telnyx open-source avatar provider. Use a stock avatar or
 * an organization-owned custom avatar returned by the Avatars API. Discover the
 * available stock catalog with GET /v2/ai/avatars and filter[avatar_type]=stock;
 * follow meta.total_pages to load every page. Set exactly one non-null background
 * selector: `background_id` for a preset, or `background_color` for a solid color.
 * Omit the unused selector or set it to null. Both set, neither set, or an invalid
 * color returns HTTP 400. Saved configurations return only the selected background
 * field. The selected background is composited behind the avatar across the full
 * video frame before video encoding; it applies when a new avatar session starts.
 * Updating the saved configuration does not change an active session.
 */
export interface AvatarSettingsRequest {
  /**
   * The Telnyx stock avatar or organization-owned custom avatar to render.
   */
  avatar_id: AvatarsAPI.AvatarID;

  /**
   * Required avatar model identifier, separate from `avatar_id`. The supported value
   * is `foxtrot-1`. Omission, null, and unsupported model identifiers are rejected.
   */
  model: 'foxtrot-1';

  /**
   * Selects the Telnyx open-source avatar provider.
   */
  provider: 'telnyx';

  /**
   * Solid background color to render behind the avatar, as an opaque sRGB value in
   * `#RRGGBB` format such as `#1F1F1F`. Set either `background_color` or
   * `background_id`, never both: use this field for a solid color, or
   * `background_id` for a preset scene. Required when `background_id` is omitted or
   * null. Omit this field or set it to null when `background_id` is set. Accepts
   * uppercase or lowercase hexadecimal digits and returns the saved value in
   * uppercase. Shorthand hex, alpha channels, color names, CSS functions,
   * whitespace, and empty strings are not accepted.
   */
  background_color?: string | null;

  /**
   * Preset background scene to render behind the avatar. Set either `background_id`
   * or `background_color`, never both: use this field for a preset scene, or
   * `background_color` for a solid color. Required when `background_color` is
   * omitted or null. Omit this field or set it to null when `background_color` is
   * set.
   */
  background_id?: 'office' | 'studio' | 'reception' | 'illustrated_workspace' | null;
}

/**
 * Combine sub-expressions with a logical operator (`and` / `or` / `not`).
 *
 * `and` and `or` accept two or more operands; `not` accepts exactly one.
 */
export interface BooleanOpExpression {
  /**
   * Logical operator. `not` is unary; `and`/`or` are n-ary (>=2).
   */
  op: 'and' | 'or' | 'not';

  /**
   * Operand sub-expressions. Length must be exactly 1 for `not` and >= 2 for
   * `and`/`or`.
   */
  operands: Array<Expression>;

  type: 'bool_op';
}

/**
 * Compare two sub-expressions with a relational or membership operator.
 *
 * Evaluates to a boolean. Used in edge conditions to gate transitions on runtime
 * values, e.g. `user_age >= 18` or `tier == "gold"`.
 */
export interface ComparisonExpression {
  /**
   * Operand sub-expression (Expression AST node). Typed as free-form JSON to support
   * arbitrary recursion depth without an uncompilable by-value self-reference; see
   * the Expression schema for the variant structure.
   */
  left: unknown;

  /**
   * Relational/membership operator. `contains` / `not_contains` apply to strings
   * (substring) and arrays (membership).
   */
  op: '==' | '!=' | '<' | '<=' | '>' | '>=' | 'contains' | 'not_contains';

  /**
   * Operand sub-expression (Expression AST node). Typed as free-form JSON to support
   * arbitrary recursion depth without an uncompilable by-value self-reference; see
   * the Expression schema for the variant structure.
   */
  right: unknown;

  type: 'comparison';
}

/**
 * Conversation flow as returned by the API.
 */
export interface ConversationFlow {
  /**
   * All nodes in the flow.
   */
  nodes: Array<FlowNode | ToolNode | SpeakNode>;

  /**
   * ID of the node where the conversation begins.
   */
  start_node_id: string;

  /**
   * Directed transitions between nodes.
   */
  edges?: Array<FlowEdge>;
}

/**
 * Conversation flow as supplied by API clients (create / update).
 *
 * A directed graph of `FlowNodeReq` connected by `FlowEdge`s. Validation enforces
 * unique node/edge IDs, that `start_node_id` references a real node, and that
 * every edge's endpoints reference real nodes.
 */
export interface ConversationFlowReq {
  /**
   * All nodes in the flow. Must contain `start_node_id`. Each node is a prompt node
   * (`type: prompt`), a tool node (`type: tool`), or a speak node (`type: speak`).
   */
  nodes: Array<FlowNodeReq | ToolNodeReq | SpeakNodeReq>;

  /**
   * ID of the node where the conversation begins.
   */
  start_node_id: string;

  /**
   * Directed transitions between nodes. May be empty for a single-node flow.
   */
  edges?: Array<FlowEdge>;
}

/**
 * Splits the conversation between a frontend model that talks to the caller and a
 * backend model that does the work. On the GPT-Live route the frontend model
 * cannot call tools at all — when it needs something done it raises a delegation
 * and waits. On the chat completion route the frontend keeps a single `delegate`
 * tool that returns immediately, so the conversation carries on while the backend
 * works. Either way the backend's answer is spoken as commentary or kept as silent
 * context, depending on `speak_results`.
 */
export interface DelegationSettings {
  /**
   * Whether the assistant delegates work to a backend model. Defaults to `true`: a
   * GPT-Live assistant with delegation disabled can hold a conversation but can
   * never look anything up or run a tool.
   */
  enabled?: boolean;

  /**
   * Run the backend on your own OpenAI-compatible endpoint instead of a
   * Telnyx-hosted model. As above, a raw `api_key` here is rejected — reference an
   * integration secret with `external_llm.llm_api_key_ref` instead.
   */
  external_llm?: ExternalLlm;

  /**
   * Extra instructions for the backend model, in addition to the assistant's own.
   * Use this for the business rules the backend needs and the talking model does
   * not.
   */
  instructions?: string;

  /**
   * Integration secret identifier for the backend model's API key. Required for
   * models from providers other than Telnyx, OpenAI and Anthropic. A raw `api_key`
   * is rejected rather than ignored, so that no plaintext credential is stored on
   * the assistant.
   */
  llm_api_key_ref?: string;

  /**
   * Who answers a delegation. `telnyx` runs the backend model on Telnyx with the
   * assistant's own tools, MCP servers and observability. `client` relays the
   * delegation to a server you host over the WebSocket configured in
   * `websocket_settings`: Telnyx sends a `session.delegation.created` frame and
   * waits for your `session.delegation.completed` answer. That answer is text only,
   * since the socket offers no tool vocabulary. If no socket is connected the
   * delegation is refused and the assistant tells the caller it cannot look things
   * up right now. Defaults to `telnyx`.
   */
  mode?: 'telnyx' | 'client';

  /**
   * The backend model that answers delegations. Must be a model available for AI
   * Assistants. When enabling `telnyx` delegation, explicitly set this field or
   * `external_llm.model`; a configuration without either backend model is rejected.
   * Only applies when `mode` is `telnyx`.
   */
  model?: string;

  /**
   * Whether the backend's answer is spoken to the caller. When `true` the result is
   * appended as commentary and paraphrased aloud; when `false` it is kept as silent
   * context that informs later answers without being read out. Defaults to `true`.
   */
  speak_results?: boolean;
}

/**
 * If `telephony` is enabled, the assistant will be able to make and receive calls.
 * If `messaging` is enabled, the assistant will be able to send and receive
 * messages.
 */
export type EnabledFeatures = 'telephony' | 'messaging';

/**
 * A node in a deterministic expression AST. Exactly one variant is selected by the
 * `type` discriminator. Terminal variants (`number_literal`, `string_literal`,
 * `bool_literal`, `variable`) bottom out the recursion; `arithmetic`, `bool_op`,
 * and `comparison` nest further sub-expressions.
 *
 * Extracted into a single named schema so the recursive union is defined once (was
 * previously inlined at every operand site).
 */
export type Expression =
  | ComparisonExpression
  | BooleanOpExpression
  | ArithmeticExpression
  | Expression.DynamicVariableExpression
  | Expression.StringLiteralExpression
  | Expression.NumberLiteralExpression
  | Expression.BooleanLiteralExpression;

export namespace Expression {
  /**
   * Reference a dynamic variable by name.
   *
   * Resolved at runtime from the assistant's dynamic-variables context (see
   * `Assistant.dynamic_variables` and the dynamic-variables webhook).
   */
  export interface DynamicVariableExpression {
    /**
     * Variable name to look up in the runtime context.
     */
    name: string;

    type: 'variable';
  }

  /**
   * Constant string value.
   */
  export interface StringLiteralExpression {
    type: 'string_literal';

    /**
     * Literal string value.
     */
    value: string;
  }

  /**
   * Constant numeric value (float; integers are accepted and stored as float).
   */
  export interface NumberLiteralExpression {
    type: 'number_literal';

    /**
     * Literal numeric value.
     */
    value: number;
  }

  /**
   * Constant boolean value. Useful for unconditional ('always') edges.
   */
  export interface BooleanLiteralExpression {
    type: 'bool_literal';

    /**
     * Literal boolean value.
     */
    value: boolean;
  }
}

export interface ExternalLlm {
  /**
   * Base URL for the external LLM endpoint.
   */
  base_url: string;

  /**
   * Model identifier to use with the external LLM endpoint.
   */
  model: string;

  /**
   * Authentication method used when connecting to the external LLM endpoint.
   */
  authentication_method?: AuthenticationMethod;

  /**
   * Integration secret identifier for the client certificate used with certificate
   * authentication.
   */
  certificate_ref?: string;

  /**
   * Custom HTTP headers Telnyx sets on every request to the external LLM endpoint,
   * in addition to the authentication header. Keys are header names. A value may
   * contain {{dynamic_variable}} placeholders and
   * {{#integration_secret}}identifier{{/integration_secret}} sections, filled in for
   * each conversation; a header whose variables do not resolve is left out of that
   * request, and every referenced integration secret must exist when the assistant
   * is saved. At most 32 headers. Reserved names are rejected: accept-encoding,
   * authorization, connection, content-encoding, content-length, content-type,
   * cookie, expect, host, keep-alive, proxy-authenticate, proxy-authorization,
   * proxy-connection, set-cookie, te, trailer, transfer-encoding, upgrade,
   * x-host-rewrite, x-request-id, x-trace-id, and any x-telnyx-_ or x-stainless-_
   * header; '\_' counts as '-' when names are compared. Names must be valid HTTP
   * header names (RFC 7230 token, at most 128 characters) and must not repeat
   * (case-insensitive). Values must be printable ASCII, at most 4096 characters,
   * with no leading or trailing whitespace. Values are stored as configured, so a
   * retrieved assistant returns the template, never a resolved secret.
   */
  extra_headers?: { [key: string]: string } | null;

  /**
   * When `true`, Telnyx forwards the assistant's dynamic variables to the external
   * LLM endpoint as a top-level `extra_metadata` object on the chat completion
   * request body. Defaults to `false`. Example payload sent to the external
   * endpoint:
   * `{"extra_metadata": {"customer_name": "Jane", "account_id": "acct_789", "telnyx_agent_target": "+13125550100", "telnyx_end_user_target": "+13125550123"}}`.
   * Distinct from OpenAI's native `metadata` field, which has its own size and type
   * limits.
   */
  forward_metadata?: boolean;

  /**
   * Integration secret identifier for the external LLM API key.
   */
  llm_api_key_ref?: string;

  /**
   * URL used to retrieve an access token when certificate authentication is enabled.
   */
  token_retrieval_url?: string;
}

export interface ExternalLlmReq {
  /**
   * Base URL for the external LLM endpoint.
   */
  base_url: string;

  /**
   * Model identifier to use with the external LLM endpoint.
   */
  model: string;

  /**
   * Authentication method used when connecting to the external LLM endpoint.
   */
  authentication_method?: AuthenticationMethod;

  /**
   * Integration secret identifier for the client certificate used with certificate
   * authentication.
   */
  certificate_ref?: string;

  /**
   * Custom HTTP headers Telnyx sets on every request to the external LLM endpoint,
   * in addition to the authentication header. Keys are header names. A value may
   * contain {{dynamic_variable}} placeholders and
   * {{#integration_secret}}identifier{{/integration_secret}} sections, filled in for
   * each conversation; a header whose variables do not resolve is left out of that
   * request, and every referenced integration secret must exist when the assistant
   * is saved. At most 32 headers. Reserved names are rejected: accept-encoding,
   * authorization, connection, content-encoding, content-length, content-type,
   * cookie, expect, host, keep-alive, proxy-authenticate, proxy-authorization,
   * proxy-connection, set-cookie, te, trailer, transfer-encoding, upgrade,
   * x-host-rewrite, x-request-id, x-trace-id, and any x-telnyx-_ or x-stainless-_
   * header; '\_' counts as '-' when names are compared. Names must be valid HTTP
   * header names (RFC 7230 token, at most 128 characters) and must not repeat
   * (case-insensitive). Values must be printable ASCII, at most 4096 characters,
   * with no leading or trailing whitespace. Values are stored as configured, so a
   * retrieved assistant returns the template, never a resolved secret.
   */
  extra_headers?: { [key: string]: string } | null;

  /**
   * When `true`, Telnyx forwards the assistant's dynamic variables to the external
   * LLM endpoint as a top-level `extra_metadata` object on the chat completion
   * request body. Defaults to `false`. Example payload sent to the external
   * endpoint:
   * `{"extra_metadata": {"customer_name": "Jane", "account_id": "acct_789", "telnyx_agent_target": "+13125550100", "telnyx_end_user_target": "+13125550123"}}`.
   * Distinct from OpenAI's native `metadata` field, which has its own size and type
   * limits.
   */
  forward_metadata?: boolean;

  /**
   * Integration secret identifier for the external LLM API key.
   */
  llm_api_key_ref?: string;

  /**
   * URL used to retrieve an access token when certificate authentication is enabled.
   */
  token_retrieval_url?: string;
}

export interface FallbackConfig {
  external_llm?: ExternalLlm;

  /**
   * Integration secret identifier for the fallback model API key.
   */
  llm_api_key_ref?: string;

  /**
   * Fallback Telnyx-hosted model to use when the primary LLM provider is
   * unavailable.
   */
  model?: string;
}

export interface FallbackConfigReq {
  external_llm?: ExternalLlmReq;

  /**
   * Integration secret identifier for the fallback model API key.
   */
  llm_api_key_ref?: string;

  /**
   * Fallback Telnyx-hosted model to use when the primary LLM provider is
   * unavailable.
   */
  model?: string;
}

/**
 * Directed transition from one node to a target, gated by a condition.
 *
 * The target is either another node in the same flow (`NodeTarget`) or a different
 * assistant (`AssistantTarget`). Multiple edges may share a `start_node_id`. On
 * calls, `expression` conditions are evaluated before the model turn and take
 * precedence over `llm` conditions regardless of declaration order, while `llm`
 * conditions are offered to the assistant's model as transition tools and fire
 * when the model selects one. On chat channels, an `expression` condition that is
 * true when the turn begins routes before the reply is generated; all conditioned
 * edges that remain are considered together in declaration order after the reply,
 * and the first true one wins.
 */
export interface FlowEdge {
  /**
   * Caller-supplied unique identifier for this edge within the flow.
   */
  id: string;

  /**
   * Condition that gates the transition. Discriminated by `type`: `llm`,
   * `expression`.
   */
  condition: FlowEdge.LlmCondition | FlowEdge.ExpressionCondition | FlowEdge.DefaultCondition;

  /**
   * ID of the node this edge transitions away from.
   */
  start_node_id: string;

  /**
   * Destination of the transition. Discriminated by `type`: `node` (jump to another
   * node in this flow) or `assistant` (hand off to a different assistant).
   */
  target: FlowEdge.NodeTarget | FlowEdge.AssistantTarget;
}

export namespace FlowEdge {
  /**
   * Edge condition routed by the assistant's LLM from a natural-language prompt.
   *
   * How the edge is decided depends on the channel. On calls, each outgoing `llm`
   * condition is offered to the assistant's model as a transition tool alongside the
   * assistant's tools, and the edge fires when the model selects it; the platform
   * does not evaluate the prompt itself, and instructions that forbid or discourage
   * tool calls can stop these edges from firing. On chat channels, the edge prompts
   * are evaluated in a separate model call after the reply, which does not use the
   * assistant's instructions. Use this for fuzzy intents that aren't expressible as
   * a deterministic expression (e.g. 'user wants to escalate to a human').
   */
  export interface LlmCondition {
    /**
     * Natural-language criterion the model routes on. On calls this is offered to the
     * model as the transition tool's description; on chat channels it is judged as a
     * statement in the post-reply evaluation call.
     */
    prompt: string;

    type: 'llm';
  }

  /**
   * Edge condition evaluated as a deterministic expression AST.
   *
   * The expression is computed against runtime dynamic variables and must evaluate
   * to a boolean. Prefer this over `LLMCondition` when the rule is a clean function
   * of known variables — it's cheaper and predictable.
   */
  export interface ExpressionCondition {
    /**
     * Root of the expression AST; evaluates to a boolean. Typed as free-form JSON to
     * avoid an uncompilable by-value self-reference; see the Expression schema for the
     * variant structure.
     */
    expression: unknown;

    type: 'expression';
  }

  /**
   * Fallback edge condition: fires only when no other edge's condition is true.
   *
   * Evaluated after every conditioned (`llm` / `expression`) edge regardless of
   * declaration order, so it routes the flow whenever none of the node's other
   * outgoing edges match. Valid **only** on edges leaving a `tool` or `speak` node,
   * where the deterministic step auto-advances and must always have somewhere to go.
   * A tool/speak node with any outgoing edge is required to carry exactly one
   * `default` edge so it never dead-ends; a tool/speak node with no outgoing edges
   * is a valid terminal step. Carries no parameters.
   */
  export interface DefaultCondition {
    type: 'default';
  }

  /**
   * Edge target referencing another node within the same flow.
   *
   * The runtime transitions the active node to `node_id` and continues processing
   * within the current assistant's flow.
   */
  export interface NodeTarget {
    /**
     * ID of the node this edge transitions into.
     */
    node_id: string;

    type: 'node';
  }

  /**
   * Edge target referencing a different assistant.
   *
   * When the edge fires, the conversation hands off to `assistant_id`: the active
   * assistant on the conversation row is rewritten and the new assistant's flow
   * starts at its own `start_node_id`. The current turn's LLM response is delivered
   * to the user as-is; subsequent turns route to the new assistant.
   */
  export interface AssistantTarget {
    /**
     * ID of the assistant the conversation transitions to.
     */
    assistant_id: string;

    type: 'assistant';

    /**
     * Optional canvas coordinates for rendering the target assistant as a node in
     * authoring UIs. Pure presentation — the runtime ignores it; round-trips so
     * frontends can persist graph layout across reloads. When multiple edges target
     * the same assistant, each edge's `position` is independent (frontends typically
     * use the first non-null one).
     */
    position?: AssistantsAPI.NodePosition;

    /**
     * Voice behavior when handing off to the target assistant, mirroring the handoff
     * tool's `voice_mode`. `unified` (default) keeps the current voice across the
     * handoff; `distinct` lets the target assistant speak with its own configured
     * voice. Only applies to assistant targets — node targets override voice via the
     * node's own `voice_settings`.
     */
    voice_mode?: 'unified' | 'distinct';
  }
}

/**
 * One step in a conversation flow, as returned by the API.
 */
export interface FlowNode {
  /**
   * Caller-supplied unique identifier for this node within the flow.
   */
  id: string;

  /**
   * Prompt that drives the LLM while this node is active. Required.
   */
  instructions: string;

  /**
   * Override for `Assistant.external_llm` while this node is active. Use this to
   * route a node's turns to a different external LLM (different `model`, `base_url`,
   * credentials). Part of the LLM bundle — see `model` for cascade semantics.
   * Mutually exclusive with `model` on the node (a single LLM identity per node).
   */
  external_llm?: ExternalLlm;

  /**
   * How `instructions` combine with the assistant-level instructions. `replace`
   * (default): the node's instructions are used alone. `append`: the node's
   * instructions are concatenated after the assistant's instructions.
   */
  instructions_mode?: 'replace' | 'append';

  /**
   * Override for `Assistant.llm_api_key_ref` while this node is active. Part of the
   * LLM bundle — see `model` for cascade semantics.
   */
  llm_api_key_ref?: string;

  /**
   * Override for `Assistant.model` while this node is active. Part of the LLM bundle
   * (`model` + `llm_api_key_ref` + `external_llm`): when any of the three is set on
   * the node, all three are taken from the node and the assistant-level LLM identity
   * is not consulted. When none of the three is set, the assistant's bundle cascades
   * unchanged.
   */
  model?: string;

  /**
   * Optional human-readable label, displayed in authoring UIs.
   */
  name?: string;

  /**
   * Optional canvas coordinates used by authoring UIs to lay out the graph. Ignored
   * by the runtime; round-trips so frontends can persist graph layout across
   * reloads.
   */
  position?: NodePosition;

  /**
   * IDs of shared (org-level) tools available at this node. Knowledge bases are
   * attached the same way — via a shared retrieval tool. Tools not listed here are
   * not callable while this node is active.
   */
  shared_tool_ids?: Array<string>;

  /**
   * Full tool definitions for this node, resolved from `shared_tool_ids`
   * server-side. Populated on responses so clients can render the flow without a
   * follow-up fetch per shared tool. Ignored on input — set `shared_tool_ids` to
   * configure a node's tools.
   */
  tools?: Array<Array<AssistantTool>>;

  /**
   * How `shared_tool_ids` combine with the assistant-level tool set. `replace`
   * (default): only the node's tools are callable. `append`: the node's tools are
   * added to the assistant's tools. Ignored when `shared_tool_ids` is null.
   */
  tools_mode?: 'replace' | 'append';

  /**
   * Per-node transcription override (response form).
   */
  transcription?: TranscriptionSettings;

  /**
   * Node kind discriminator. `prompt` is an LLM-driven step.
   */
  type?: 'prompt';

  /**
   * Per-node voice override (response form).
   */
  voice_settings?: FlowNode.VoiceSettings;
}

export namespace FlowNode {
  /**
   * Per-node voice override (response form).
   */
  export interface VoiceSettings extends AssistantsAPI.InferenceEmbeddingVoiceSettings {}
}

/**
 * One step in a conversation flow, as supplied by API clients.
 *
 * Each node carries the prompt, tool scope, and optional overrides for
 * model/voice/transcription. Unset overrides cascade from the assistant.
 */
export interface FlowNodeReq {
  /**
   * Caller-supplied unique identifier for this node within the flow.
   */
  id: string;

  /**
   * Prompt that drives the LLM while this node is active. Required.
   */
  instructions: string;

  /**
   * Override for `Assistant.external_llm` while this node is active. Use this to
   * route a node's turns to a different external LLM (different `model`, `base_url`,
   * credentials). Part of the LLM bundle — see `model` for cascade semantics.
   * Mutually exclusive with `model` on the node (a single LLM identity per node).
   */
  external_llm?: ExternalLlmReq;

  /**
   * How `instructions` combine with the assistant-level instructions. `replace`
   * (default): the node's instructions are used alone. `append`: the node's
   * instructions are concatenated after the assistant's instructions.
   */
  instructions_mode?: 'replace' | 'append';

  /**
   * Override for `Assistant.llm_api_key_ref` while this node is active. Part of the
   * LLM bundle — see `model` for cascade semantics.
   */
  llm_api_key_ref?: string;

  /**
   * Override for `Assistant.model` while this node is active. Part of the LLM bundle
   * (`model` + `llm_api_key_ref` + `external_llm`): when any of the three is set on
   * the node, all three are taken from the node and the assistant-level LLM identity
   * is not consulted. When none of the three is set, the assistant's bundle cascades
   * unchanged.
   */
  model?: string;

  /**
   * Optional human-readable label, displayed in authoring UIs.
   */
  name?: string;

  /**
   * Optional canvas coordinates used by authoring UIs to lay out the graph. Ignored
   * by the runtime; round-trips so frontends can persist graph layout across
   * reloads.
   */
  position?: NodePosition;

  /**
   * IDs of shared (org-level) tools available at this node. Knowledge bases are
   * attached the same way — via a shared retrieval tool. Tools not listed here are
   * not callable while this node is active.
   */
  shared_tool_ids?: Array<string>;

  /**
   * How `shared_tool_ids` combine with the assistant-level tool set. `replace`
   * (default): only the node's tools are callable. `append`: the node's tools are
   * added to the assistant's tools. Ignored when `shared_tool_ids` is null.
   */
  tools_mode?: 'replace' | 'append';

  /**
   * Per-node transcription override (model/language/region). Unset fields cascade
   * from the assistant-level transcription. A node that sets `model`,
   * `fallback_models`, or `challenger` doesn't inherit the assistant's
   * `fallback_models` or `challenger`; it uses only the ones it sets. Otherwise it
   * inherits them, and they must fit the model and language the node runs; a change
   * they no longer fit is rejected. A node that selects a different community STT
   * engine than the assistant's needs its own `api_key_ref`: a key belongs to its
   * engine, so another engine does not inherit it. A node that keeps the assistant's
   * engine inherits the key.
   */
  transcription?: TranscriptionSettings;

  /**
   * Node kind discriminator. `prompt` (default) is an LLM-driven step; `tool` is a
   * standalone tool execution and `speak` a scripted message (see `ToolNodeReq` /
   * `SpeakNodeReq`).
   */
  type?: 'prompt';

  /**
   * Per-node voice override. Only fields set here override the assistant-level voice
   * settings; unset fields cascade. `language_voices` is not accepted here:
   * per-language voice switching applies to the whole conversation and can only be
   * set on the assistant's `voice_settings`.
   */
  voice_settings?: FlowNodeReq.VoiceSettings;
}

export namespace FlowNodeReq {
  /**
   * Per-node voice override. Only fields set here override the assistant-level voice
   * settings; unset fields cascade. `language_voices` is not accepted here:
   * per-language voice switching applies to the whole conversation and can only be
   * set on the assistant's `voice_settings`.
   */
  export interface VoiceSettings extends AssistantsAPI.InferenceEmbeddingVoiceSettings {}
}

export interface HangupTool {
  hangup: HangupToolParams;

  type: 'hangup';
}

export interface HangupToolParams {
  /**
   * The description of the function that will be passed to the assistant.
   */
  description?: string;
}

export interface ImportMetadata {
  /**
   * ID of the assistant in the provider's system.
   */
  import_id?: string;

  /**
   * Provider the assistant was imported from.
   */
  import_provider?: 'elevenlabs' | 'vapi' | 'retell';
}

export interface InferenceEmbedding {
  id: string;

  created_at: string;

  /**
   * System instructions for the assistant. These may be templated with
   * [dynamic variables](https://developers.telnyx.com/docs/inference/ai-assistants/dynamic-variables)
   */
  instructions: string;

  /**
   * ID of the model to use when `external_llm` is not set. You can use the
   * [Get models API](https://developers.telnyx.com/api-reference/openai-chat/get-available-models-openai-compatible)
   * to see available models. If `external_llm` is provided, the assistant uses
   * `external_llm` instead of this field. If neither `model` nor `external_llm` is
   * provided, Telnyx applies the default model.
   */
  model: string;

  name: string;

  /**
   * A2A agents this assistant can delegate to. Tools are not stored here: at the
   * start of every conversation each agent's card is fetched and one tool is derived
   * per skill the card advertises, named `a2a_<name>_<skill_id>`. The following
   * limits are not enforced when the assistant is saved, and anything past them is
   * dropped when the conversation starts: 64 agents per assistant, 64 skills per
   * card, 128 derived tools per assistant, and a 6 second budget for all card
   * fetches combined. An agent whose card cannot be fetched costs the assistant that
   * capability for the conversation; it does not fail the call.
   */
  a2a_agents?: Array<AssistantA2AAgent>;

  /**
   * Configuration for the Telnyx open-source avatar provider. Use a stock avatar or
   * an organization-owned custom avatar returned by the Avatars API. Discover the
   * available stock catalog with GET /v2/ai/avatars and filter[avatar_type]=stock;
   * follow meta.total_pages to load every page. Set exactly one non-null background
   * selector: `background_id` for a preset, or `background_color` for a solid color.
   * Omit the unused selector or set it to null. Both set, neither set, or an invalid
   * color returns HTTP 400. Saved configurations return only the selected background
   * field. The selected background is composited behind the avatar across the full
   * video frame before video encoding; it applies when a new avatar session starts.
   * Updating the saved configuration does not change an active session.
   */
  avatar_settings?: TelnyxAvatarSettings | null;

  /**
   * Conversation flow as returned by the API.
   */
  conversation_flow?: ConversationFlow;

  /**
   * Splits the conversation between a frontend model that talks to the caller and a
   * backend model that does the work. On the GPT-Live route the frontend model
   * cannot call tools at all — when it needs something done it raises a delegation
   * and waits. On the chat completion route the frontend keeps a single `delegate`
   * tool that returns immediately, so the conversation carries on while the backend
   * works. Either way the backend's answer is spoken as commentary or kept as silent
   * context, depending on `speak_results`.
   */
  delegation_settings?: DelegationSettings;

  description?: string;

  /**
   * Map of dynamic variables and their values
   */
  dynamic_variables?: { [key: string]: unknown };

  /**
   * Timeout in milliseconds for the dynamic variables webhook. Must be between 1 and
   * 10000 ms. If the webhook does not respond within this timeout, the call proceeds
   * with default values. See the
   * [dynamic variables guide](https://developers.telnyx.com/docs/inference/ai-assistants/dynamic-variables).
   */
  dynamic_variables_webhook_timeout_ms?: number;

  /**
   * If `dynamic_variables_webhook_url` is set, Telnyx sends a POST request to this
   * URL at the start of the conversation to resolve dynamic variables. **Gotcha:**
   * the webhook response must wrap variables under a top-level `dynamic_variables`
   * object, e.g. `{"dynamic_variables": {"customer_name": "Jane"}}`. Returning a
   * flat object will be ignored and variables will fall back to their defaults. See
   * the
   * [dynamic variables guide](https://developers.telnyx.com/docs/inference/ai-assistants/dynamic-variables)
   * for the full request/response format and timeout behavior.
   */
  dynamic_variables_webhook_url?: string;

  enabled_features?: Array<EnabledFeatures>;

  external_llm?: ExternalLlm;

  fallback_config?: FallbackConfig;

  /**
   * Text that the assistant will use to start the conversation. This may be
   * templated with
   * [dynamic variables](https://developers.telnyx.com/docs/inference/ai-assistants/dynamic-variables).
   * Use an empty string to have the assistant wait for the user to speak first. Use
   * the special value `<assistant-speaks-first-with-model-generated-message>` to
   * have the assistant generate the greeting based on the system instructions.
   */
  greeting?: string;

  import_metadata?: ImportMetadata;

  insight_settings?: InsightSettings;

  /**
   * Connected integrations attached to the assistant. The catalog of available
   * integrations is at `/ai/integrations`; the user's connected integrations are at
   * `/ai/integrations/connections`. Each item references a catalog integration by
   * `integration_id`.
   */
  integrations?: Array<AssistantIntegration>;

  /**
   * Settings for interruptions and how the assistant decides the user has finished
   * speaking. These timings are most relevant when using non turn-taking
   * transcription models. For turn-taking models like `deepgram/flux`, end-of-turn
   * behavior is controlled by the transcription end-of-turn settings under
   * `transcription.settings` (`eot_threshold`, `eot_timeout_ms`,
   * `eager_eot_threshold`).
   */
  interruption_settings?: InferenceEmbeddingInterruptionSettings;

  /**
   * This is only needed when using third-party inference providers selected by
   * `model`. The `identifier` for an integration secret
   * [/v2/integration_secrets](https://developers.telnyx.com/api-reference/integration-secrets/create-a-secret)
   * that refers to your LLM provider's API key. For bring-your-own endpoint
   * authentication, use `external_llm.llm_api_key_ref` instead. Warning: Free plans
   * are unlikely to work with this integration.
   */
  llm_api_key_ref?: string;

  /**
   * MCP servers attached to the assistant. Create MCP servers with
   * `/ai/mcp_servers`, then reference them by `id` here.
   */
  mcp_servers?: Array<AssistantMcpServer>;

  messaging_settings?: MessagingSettings;

  observability_settings?: Observability;

  /**
   * Configuration for post-conversation processing. When enabled, the assistant
   * receives one additional LLM turn after the conversation ends, allowing it to
   * execute final tool calls such as sending a summary or updating a record via
   * webhook or function tools. Integration and MCP server tools are not available
   * post-conversation; call-control tools (e.g. hangup, transfer) are also
   * unavailable.
   */
  post_conversation_settings?: PostConversationSettings;

  privacy_settings?: PrivacySettings;

  /**
   * IDs of missions related to this assistant.
   */
  related_mission_ids?: Array<string>;

  /**
   * Tags associated with the assistant. Tags can also be managed with the assistant
   * tag endpoints.
   */
  tags?: Array<string>;

  telephony_settings?: TelephonySettings;

  /**
   * The assistant's tools. Responses merge the assistant's shared Tools Library
   * tools into this array alongside inline tools, each flagged `shared: true`;
   * inline tools carry `shared: false`. On update, a sent `tools` array fully
   * replaces the inline tools only — shared tools stay attached unless `tool_ids`
   * changes. Each tool type except `function`, `webhook`, and `client_side_tool`
   * allows at most one instance per assistant across both sources.
   */
  tools?: Array<AssistantTool>;

  transcription?: TranscriptionSettings;

  /**
   * Timestamp when this assistant version was created.
   */
  version_created_at?: string;

  /**
   * Identifier for the assistant version returned by version-aware assistant
   * endpoints.
   */
  version_id?: string;

  /**
   * Human-readable name for the assistant version.
   */
  version_name?: string;

  voice_settings?: InferenceEmbeddingVoiceSettings;

  /**
   * Streams conversation and telephony events to a WebSocket server you host, and
   * accepts messages injected back into the conversation. Telnyx opens the
   * connection as a client, once per conversation. Delivery is best effort
   * throughout: while the connection is down events are dropped rather than queued,
   * and no socket failure is ever allowed to affect the call.
   */
  websocket_settings?: WebsocketSettings;

  /**
   * Configuration settings for the assistant's web widget.
   */
  widget_settings?: WidgetSettings;
}

/**
 * Settings for interruptions and how the assistant decides the user has finished
 * speaking. These timings are most relevant when using non turn-taking
 * transcription models. For turn-taking models like `deepgram/flux`, end-of-turn
 * behavior is controlled by the transcription end-of-turn settings under
 * `transcription.settings` (`eot_threshold`, `eot_timeout_ms`,
 * `eager_eot_threshold`).
 */
export interface InferenceEmbeddingInterruptionSettings {
  /**
   * When true, disables user interruptions while the assistant greeting is playing.
   */
  disable_greeting_interruption?: boolean;

  /**
   * Whether users can interrupt the assistant while it is speaking.
   */
  enable?: boolean;

  /**
   * Interrupt-prediction sensitivity, from 0.0 to 1.0. Set to null or 0.0 to disable
   * interrupt prediction.
   */
  interrupt_prediction_threshold?: number | null;

  /**
   * Controls when the assistant starts speaking after the user stops. These
   * thresholds primarily apply to non turn-taking transcription models. For
   * turn-taking models like `deepgram/flux`, end-of-turn detection is driven by the
   * transcription end-of-turn settings under `transcription.settings` instead.
   *
   * Sending any `start_speaking_plan` object — an empty `{}` included (the stored
   * config fills in field defaults) — engages per-turn transcript matching: on each
   * turn the transcript tail is evaluated against the configured
   * `transcription_endpointing_plan` tiers, and the wait is set to the matching
   * tier's seconds. When the transcript ends without terminal punctuation or a
   * number and `transcription_endpointing_plan` is set, its
   * `on_no_punctuation_seconds` tier applies. Only when no tier matches
   * (`transcription_endpointing_plan` unset or null) does the wait stay on
   * `wait_seconds`. Setting `start_speaking_plan` to `null` (or omitting it) turns
   * per-turn matching off entirely, and the assistant starts speaking as soon as
   * silence is detected.
   */
  start_speaking_plan?: StartSpeakingPlan | null;
}

export interface InferenceEmbeddingVoiceSettings {
  /**
   * The voice to be used by the voice assistant. Check the full list of
   * [available voices](https://developers.telnyx.com/docs/voice/tts/available-voices)
   * via our voices API. To use ElevenLabs, you must reference your ElevenLabs API
   * key as an integration secret under the `api_key_ref` field. See
   * [integration secrets documentation](https://developers.telnyx.com/api-reference/integration-secrets/create-a-secret)
   * for details. For Telnyx voices, use `Telnyx.<model_id>.<voice_id>` (e.g.
   * Telnyx.KokoroTTS.af_heart). For Soniox voices, use `Soniox.tts-rt-v2.<voice_id>`
   * (e.g. Soniox.tts-rt-v2.Emma); every Soniox voice speaks all supported languages.
   * For ElevenLabs voices, use `ElevenLabs.<model_id>.<voice_id>` (e.g.
   * `ElevenLabs.eleven_flash_v2_5.cgSgspJ2msm6clMCkdW9`), with the `ElevenLabs`
   * prefix written exactly as shown. The voice must exist in the ElevenLabs account
   * behind `api_key_ref`, and `<model_id>` must be a model that voice supports: list
   * the exact identifiers with the
   * [Voices API](https://developers.telnyx.com/api-reference/text-to-speech-commands/list-available-voices)
   * by passing `provider=elevenlabs` and your ElevenLabs API key. Voices that list
   * no models, such as instant clones and designed voices, also accept
   * `ElevenLabs.<voice_id>`, which uses ElevenLabs' default model. With `eleven_v3`
   * and `eleven_v4` models only `temperature` is applied; `similarity_boost`,
   * `style`, `use_speaker_boost` and `voice_speed` have no effect. The voice portion
   * of the identifier supports
   * [dynamic variables](https://developers.telnyx.com/docs/inference/ai-assistants/dynamic-variables)
   * using mustache syntax (e.g. `Telnyx.Ultra.{{voice_id}}`). The variable is
   * resolved at call time from your dynamic variables webhook, allowing you to
   * select the voice dynamically per call.
   */
  voice: string;

  /**
   * The `identifier` for an integration secret
   * [/v2/integration_secrets](https://developers.telnyx.com/api-reference/integration-secrets/create-a-secret)
   * that refers to your ElevenLabs API key. Warning: Free plans are unlikely to work
   * with this integration.
   */
  api_key_ref?: string;

  /**
   * Optional background audio to play on the call. Use a predefined media bed, or
   * supply a looped MP3 URL. If a media URL is chosen in the portal, customers can
   * preview it before saving.
   */
  background_audio?:
    | InferenceEmbeddingVoiceSettings.BackgroundAudioPredefinedMedia
    | InferenceEmbeddingVoiceSettings.BackgroundAudioMediaURL
    | InferenceEmbeddingVoiceSettings.MediaName;

  /**
   * Enables emotionally expressive speech using SSML emotion tags. When enabled, the
   * assistant uses audio tags like angry, excited, content, and sad to add emotional
   * nuance. Only supported for Telnyx Ultra voices.
   */
  expressive_mode?: boolean;

  /**
   * Two-letter ISO 639-1 code of the language the voice synthesizes, for example
   * `es`. Applies to Soniox and AssemblyAI voices, which speak every language of
   * their model (AssemblyAI voices speak `en`, `es`, `de`, `fr`, `it`, `pt`). When
   * unset, the voice synthesizes English.
   */
  language?: string | null;

  /**
   * Language hint for speech synthesis. Default is null (no hint). Set to `auto` for
   * automatic language detection. Used by Telnyx Ultra (`Telnyx.Ultra.*`), Telnyx
   * Qwen3TTS (`Telnyx.Qwen3TTS.*`) and MiniMax (`Minimax.*`) voices. The accepted
   * values depend on the voice, and a value the voice does not support is rejected
   * with a `400`. Telnyx Ultra accepts every listed value except `Afrikaans`,
   * `Catalan`, `Chinese,Yue`, `Filipino`, `Nynorsk`, `Persian` and `Slovenian`;
   * `Georgian`, `Kannada`, `Malayalam` and `Tagalog` are accepted only for Telnyx
   * Ultra. Telnyx Qwen3TTS accepts `auto`, `Chinese`, `English`, `French`, `German`,
   * `Italian`, `Japanese`, `Korean`, `Portuguese`, `Russian` and `Spanish`. MiniMax
   * accepts the plain language names except `Bengali`, `Georgian`, `Gujarati`,
   * `Kannada`, `Malayalam`, `Marathi`, `Māori`, `Punjabi`, `Tagalog` and `Telugu`.
   * For any other voice, the API accepts every plain language name except the four
   * that are Telnyx Ultra only; whether the hint has an effect depends on the voice
   * provider. The regional locales in this list are accepted only by Telnyx Ultra
   * voices; other voices reject them with a `400`. Supports dynamic variable
   * templates like `{{caller_language}}`, resolved from the assistant's dynamic
   * variables at fetch time.
   *
   * Only Telnyx Ultra voices additionally accept regional locales in
   * `<base>-<REGION>` form (`es-MX`, `en-GB`, `pt-BR`, …) — the regional locales
   * Cartesia's Sonic 3 synthesis supports, used to select an accent where the voice
   * offers one. A regional value is matched case-insensitively and with underscores
   * normalized (`ES-mx` and `es_mx` both save as `es-MX`); a value that is not a
   * supported locale is rejected with a `400`. This list mirrors the accepted
   * regional locales; the plain names above stay accepted.
   */
  language_boost?:
    | 'auto'
    | 'Chinese'
    | 'Chinese,Yue'
    | 'English'
    | 'Arabic'
    | 'Russian'
    | 'Spanish'
    | 'French'
    | 'Portuguese'
    | 'German'
    | 'Turkish'
    | 'Dutch'
    | 'Ukrainian'
    | 'Vietnamese'
    | 'Indonesian'
    | 'Japanese'
    | 'Italian'
    | 'Korean'
    | 'Thai'
    | 'Polish'
    | 'Romanian'
    | 'Greek'
    | 'Czech'
    | 'Finnish'
    | 'Hindi'
    | 'Bulgarian'
    | 'Danish'
    | 'Hebrew'
    | 'Malay'
    | 'Persian'
    | 'Slovak'
    | 'Swedish'
    | 'Croatian'
    | 'Filipino'
    | 'Hungarian'
    | 'Norwegian'
    | 'Slovenian'
    | 'Catalan'
    | 'Nynorsk'
    | 'Tamil'
    | 'Afrikaans'
    | 'Bengali'
    | 'Georgian'
    | 'Gujarati'
    | 'Kannada'
    | 'Malayalam'
    | 'Marathi'
    | 'Māori'
    | 'Punjabi'
    | 'Tagalog'
    | 'Telugu'
    | 'bg-BG'
    | 'bn-IN'
    | 'cs-CZ'
    | 'da-DK'
    | 'de-DE'
    | 'el-GR'
    | 'en-AU'
    | 'en-CA'
    | 'en-GB'
    | 'en-IE'
    | 'en-IN'
    | 'en-NZ'
    | 'en-SG'
    | 'en-US'
    | 'en-ZA'
    | 'es-ES'
    | 'es-MX'
    | 'es-US'
    | 'fi-FI'
    | 'fr-CA'
    | 'fr-FR'
    | 'gu-IN'
    | 'he-IL'
    | 'hi-IN'
    | 'hr-HR'
    | 'hu-HU'
    | 'id-ID'
    | 'it-IT'
    | 'ja-JP'
    | 'ka-GE'
    | 'kn-IN'
    | 'ko-KR'
    | 'ml-IN'
    | 'mr-IN'
    | 'ms-MY'
    | 'nl-BE'
    | 'nl-NL'
    | 'no-NO'
    | 'or-IN'
    | 'pa-IN'
    | 'pl-PL'
    | 'pt-BR'
    | 'pt-PT'
    | 'ro-RO'
    | 'ru-RU'
    | 'sk-SK'
    | 'sv-SE'
    | 'ta-IN'
    | 'te-IN'
    | 'th-TH'
    | 'tl-PH'
    | 'tr-TR'
    | 'uk-UA'
    | 'ur-IN'
    | 'vi-VN'
    | 'zh-CN'
    | null
    | (string & {});

  /**
   * Per-language voice settings for AI Assistants: when the caller's language is
   * detected, the assistant switches to the matching entry for the rest of the call.
   * Each entry is a voice settings object plus the two-letter ISO 639-1 `language`
   * it applies to; fields the entry leaves unset are inherited from these voice
   * settings, and a detected language with no entry keeps these voice settings. Set
   * `language_voices` only on the assistant's `voice_settings`, not on a
   * conversation-flow node. Voice switching runs only while the transcription
   * language is `auto`, `auto_beta`, or `multi`, and only detections at or above the
   * runtime confidence gate (default 0.7) switch the voice. Entries cannot use
   * OpenAI Live, PersonaPlex, NemotronLabs VoiceChat, or Grok voices, and the same
   * restriction applies to the assistant's own voice: setting `language_voices` is
   * rejected when the assistant's voice is one of these. An entry's `language` must
   * be a language its voice speaks, and for Soniox and AssemblyAI voices it is also
   * the synthesis language. At most 10 entries.
   */
  language_voices?: Array<InferenceEmbeddingVoiceSettings.LanguageVoice> | null;

  /**
   * Determines how closely the AI should adhere to the original voice when
   * attempting to replicate it. Only applicable when using ElevenLabs.
   */
  similarity_boost?: number;

  /**
   * Determines the style exaggeration of the voice. Amplifies speaker style but
   * consumes additional resources when set above 0. Only applicable when using
   * ElevenLabs.
   */
  style?: number;

  /**
   * Determines how stable the voice is and the randomness between each generation.
   * Lower values create a broader emotional range; higher values produce more
   * consistent, monotonous output. Only applicable when using ElevenLabs, where it
   * sets the voice's stability. When unset, the stability saved on the voice in your
   * ElevenLabs account applies.
   */
  temperature?: number;

  /**
   * Optional sound played to the caller while the assistant runs a tool (for example
   * a webhook or MCP tool). It replaces the background audio until the tool
   * responds, then the background audio resumes. Defaults to null, which plays no
   * sound; send `null` on update to clear it. Not played in conference calls.
   */
  tool_call_audio?:
    | InferenceEmbeddingVoiceSettings.ToolCallAudioPredefinedMedia
    | InferenceEmbeddingVoiceSettings.ToolCallAudioMediaURL
    | null;

  /**
   * Amplifies similarity to the original speaker voice. Increases computational load
   * and latency slightly. Only applicable when using ElevenLabs.
   */
  use_speaker_boost?: boolean;

  /**
   * The speed of the voice in the range [0.6, 1.5]. 1.0 is the default speed. Larger
   * numbers make the voice faster, smaller numbers make it slower. Applies to Telnyx
   * `Ultra` voices; values outside this range are rejected by the synthesis engine.
   * Soniox voices support a speed range of 0.7 to 1.3. For ElevenLabs voices this
   * sets the ElevenLabs speed, limited to 0.7 to 1.2: values outside that range are
   * clamped to the nearest bound.
   */
  voice_speed?: number;
}

export namespace InferenceEmbeddingVoiceSettings {
  export interface BackgroundAudioPredefinedMedia {
    /**
     * Select from predefined media options.
     */
    type: 'predefined_media';

    /**
     * The predefined media to use. `silence` disables background audio.
     */
    value: 'silence' | 'office';

    /**
     * Volume level for the predefined background audio. Supports values from 0.1 to
     * 1.0 in 0.1 increments.
     */
    volume?: number;
  }

  export interface BackgroundAudioMediaURL {
    /**
     * Provide a direct URL to an MP3 file. The audio will loop during the call.
     */
    type: 'media_url';

    /**
     * HTTPS URL to an MP3 file.
     */
    value: string;
  }

  export interface MediaName {
    /**
     * Reference a previously uploaded media by its name from Telnyx Media Storage.
     */
    type: 'media_name';

    /**
     * The `name` of a media asset created via
     * [Media Storage API](https://developers.telnyx.com/api/media-storage/create-media-storage).
     * The audio will loop during the call.
     */
    value: string;
  }

  /**
   * Voice settings the assistant switches to when the caller's language is detected.
   * Fields left unset are inherited from the parent voice_settings.
   */
  export interface LanguageVoice {
    /**
     * Two-letter ISO 639-1 code of the detected language this entry applies to (e.g.
     * `es`). Also the synthesis language for Soniox and AssemblyAI voices.
     */
    language: string;

    /**
     * Voice to speak with, in the same format as voice_settings.voice. Cannot use
     * OpenAI Live, PersonaPlex, NemotronLabs VoiceChat, or Grok voices.
     */
    voice: string;

    /**
     * The `identifier` for an integration secret that refers to this entry's voice
     * provider API key, when the entry uses a different provider key than the parent
     * voice settings. Blank or null inherits the parent key.
     */
    api_key_ref?: string | null;

    /**
     * Expressive Mode for the entry's voice, as in voice_settings.expressive_mode.
     * Only supported for Telnyx Ultra and xAI voices.
     */
    expressive_mode?: boolean | null;

    /**
     * Language boost for the entry's voice. The accepted values depend on the entry's
     * voice (the common set below is the superset; the API rejects a value the entry's
     * voice does not accept). Set to `auto` for automatic language detection. Dynamic
     * variable templates are only supported on the assistant-level
     * `voice_settings.language_boost`, not on an entry.
     *
     * The plain language names here are the common superset; the regional locales in
     * this list are accepted only when the entry's voice is a Telnyx Ultra voice
     * (`Telnyx.Ultra.*`), which also accepts them in `<base>-<REGION>` form (`es-MX`,
     * `en-GB`, …), canonicalized the same way as the parent
     * `voice_settings.language_boost`.
     */
    language_boost?:
      | 'auto'
      | 'Afrikaans'
      | 'Arabic'
      | 'Bengali'
      | 'Bulgarian'
      | 'Catalan'
      | 'Chinese'
      | 'Chinese,Yue'
      | 'Croatian'
      | 'Czech'
      | 'Danish'
      | 'Dutch'
      | 'English'
      | 'Filipino'
      | 'Finnish'
      | 'French'
      | 'Georgian'
      | 'German'
      | 'Greek'
      | 'Gujarati'
      | 'Hebrew'
      | 'Hindi'
      | 'Hungarian'
      | 'Indonesian'
      | 'Italian'
      | 'Japanese'
      | 'Kannada'
      | 'Korean'
      | 'Malay'
      | 'Malayalam'
      | 'Marathi'
      | 'Māori'
      | 'Norwegian'
      | 'Nynorsk'
      | 'Persian'
      | 'Polish'
      | 'Portuguese'
      | 'Punjabi'
      | 'Romanian'
      | 'Russian'
      | 'Slovak'
      | 'Slovenian'
      | 'Spanish'
      | 'Swedish'
      | 'Tagalog'
      | 'Tamil'
      | 'Telugu'
      | 'Thai'
      | 'Turkish'
      | 'Ukrainian'
      | 'Vietnamese'
      | 'bg-BG'
      | 'bn-IN'
      | 'cs-CZ'
      | 'da-DK'
      | 'de-DE'
      | 'el-GR'
      | 'en-AU'
      | 'en-CA'
      | 'en-GB'
      | 'en-IE'
      | 'en-IN'
      | 'en-NZ'
      | 'en-SG'
      | 'en-US'
      | 'en-ZA'
      | 'es-ES'
      | 'es-MX'
      | 'es-US'
      | 'fi-FI'
      | 'fr-CA'
      | 'fr-FR'
      | 'gu-IN'
      | 'he-IL'
      | 'hi-IN'
      | 'hr-HR'
      | 'hu-HU'
      | 'id-ID'
      | 'it-IT'
      | 'ja-JP'
      | 'ka-GE'
      | 'kn-IN'
      | 'ko-KR'
      | 'ml-IN'
      | 'mr-IN'
      | 'ms-MY'
      | 'nl-BE'
      | 'nl-NL'
      | 'no-NO'
      | 'or-IN'
      | 'pa-IN'
      | 'pl-PL'
      | 'pt-BR'
      | 'pt-PT'
      | 'ro-RO'
      | 'ru-RU'
      | 'sk-SK'
      | 'sv-SE'
      | 'ta-IN'
      | 'te-IN'
      | 'th-TH'
      | 'tl-PH'
      | 'tr-TR'
      | 'uk-UA'
      | 'ur-IN'
      | 'vi-VN'
      | 'zh-CN'
      | null;

    /**
     * ElevenLabs data residency stack that this entry's `api_key_ref` belongs to:
     * `global` or a two-letter region code (e.g. `eu`). Requires the entry's own
     * `api_key_ref`.
     */
    region?: 'global' | null | (string & {});

    /**
     * Repetition penalty for the entry's voice; values must be at least 1.0 and at
     * most 2.0.
     */
    repetition_penalty?: number | null;

    /**
     * Similarity boost for the entry's voice, as in voice_settings.similarity_boost.
     */
    similarity_boost?: number | null;

    /**
     * Style exaggeration for the entry's voice, as in voice_settings.style.
     */
    style?: number | null;

    /**
     * Stability of the entry's voice, as in voice_settings.temperature.
     */
    temperature?: number | null;

    /**
     * Top-p sampling for the entry's voice; values must be greater than 0 and at most
     * 1.0.
     */
    top_p?: number | null;

    /**
     * Speaker boost for the entry's voice, as in voice_settings.use_speaker_boost.
     */
    use_speaker_boost?: boolean | null;

    /**
     * The speed of the voice; unset entries inherit the parent voice_speed. Values
     * must be greater than 0 and at most 2.0.
     */
    voice_speed?: number | null;
  }

  export interface ToolCallAudioPredefinedMedia {
    /**
     * Select from predefined media options.
     */
    type: 'predefined_media';

    /**
     * The predefined media to use. `typing` plays a keyboard typing sound.
     */
    value: 'typing';

    /**
     * Volume level for the predefined media. Supports values from 0.0 to 1.0 in 0.1
     * increments. `0.0` plays no sound.
     */
    volume?: number;
  }

  export interface ToolCallAudioMediaURL {
    /**
     * Provide a direct URL to an MP3 file. The audio loops while the tool runs.
     */
    type: 'media_url';

    /**
     * HTTPS URL to an MP3 file.
     */
    value: string;
  }
}

export interface InferenceEmbeddingWebhookToolParams {
  type: 'webhook';

  webhook: InferenceEmbeddingWebhookToolParams.Webhook;

  /**
   * Whether this tool comes from the shared Tools Library. Responses merge shared
   * tools into `tools` with `shared: true`; inline tools carry `shared: false`.
   * Read-only: set by the server, not accepted in requests. When updating an
   * assistant, omit `shared: true` tools from the request `tools` array and manage
   * them through `tool_ids` instead — re-sending their definitions creates an inline
   * duplicate (rejected with error code 10015 when the type allows only one instance
   * per assistant).
   */
  shared?: boolean;

  /**
   * The maximum number of milliseconds to wait for the webhook to respond before the
   * tool call is aborted. Set this at the tool level, as a sibling of `type` — a
   * `timeout_ms` nested inside the `webhook` object is stored but not applied, and
   * the tool runs at this default instead. Applies when `webhook.async` is false.
   */
  timeout_ms?: number;
}

export namespace InferenceEmbeddingWebhookToolParams {
  export interface Webhook {
    /**
     * The description of the tool.
     */
    description: string;

    /**
     * The name of the tool.
     */
    name: string;

    /**
     * The URL of the external tool to be called. This URL is going to be used by the
     * assistant. The URL can be templated like: `https://example.com/api/v1/{id}`,
     * where `{id}` is a placeholder for a value that will be provided by the assistant
     * if `path_parameters` are provided with the `id` attribute.
     */
    url: string;

    /**
     * If async, the assistant will move forward without waiting for your server to
     * respond.
     */
    async?: boolean;

    /**
     * Maximum time in milliseconds that the conversation worker waits for an async
     * webhook response before returning "Submitted" to the LLM. If unset, the platform
     * default (currently 300ms) is used.
     */
    async_timeout_ms?: number;

    /**
     * The body parameters the webhook tool accepts, described as a JSON Schema object.
     * These parameters will be passed to the webhook as the body of the request. See
     * the [JSON Schema reference](https://json-schema.org/understanding-json-schema)
     * for documentation about the format
     */
    body_parameters?: Webhook.BodyParameters;

    /**
     * The headers to be sent to the external tool.
     */
    headers?: Array<Webhook.Header>;

    /**
     * Filler messages spoken while a synchronous webhook request is in progress.
     * `request_start` messages are spoken immediately when the request begins.
     * `request_response_delayed` messages are spoken after `timing_ms` has elapsed
     * only if the webhook response is still pending. Filler messages are not used for
     * asynchronous webhooks.
     */
    messages?: Array<
      Webhook.WebhookToolRequestStartMessage | Webhook.WebhookToolRequestResponseDelayedMessage
    >;

    /**
     * The HTTP method to be used when calling the external tool.
     */
    method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';

    /**
     * The path parameters the webhook tool accepts, described as a JSON Schema object.
     * These parameters will be passed to the webhook as the path of the request if the
     * URL contains a placeholder for a value. See the
     * [JSON Schema reference](https://json-schema.org/understanding-json-schema) for
     * documentation about the format
     */
    path_parameters?: Webhook.PathParameters;

    /**
     * Body fields supplied by the assistant configuration rather than by the model.
     * They are never advertised in the tool definition, so the LLM can neither see nor
     * set them, and they take precedence over a `body_parameters` value of the same
     * name. Values support mustache templating, so they can hold dynamic variables
     * (`{{customer_id}}`) and integration secrets
     * (`{{#integration_secret}}my-secret{{/integration_secret}}`). Not sent on `GET`
     * requests, which carry no body.
     */
    preset_body_fields?: { [key: string]: unknown };

    /**
     * Query string parameters supplied by the assistant configuration rather than by
     * the model. They are never advertised in the tool definition, so the LLM can
     * neither see nor set them, and they take precedence over a `query_parameters`
     * value of the same name. Values support mustache templating, so they can hold
     * dynamic variables (`{{telnyx_end_user_target}}`) and integration secrets
     * (`{{#integration_secret}}my-secret{{/integration_secret}}`). Unlike values
     * templated directly into the `url`, these are percent-encoded, so a value such as
     * `+15551234567` survives the round trip.
     */
    preset_query_params?: { [key: string]: unknown };

    /**
     * The query parameters the webhook tool accepts, described as a JSON Schema
     * object. These parameters will be passed to the webhook as the query of the
     * request. See the
     * [JSON Schema reference](https://json-schema.org/understanding-json-schema) for
     * documentation about the format
     */
    query_parameters?: Webhook.QueryParameters;

    /**
     * A list of mappings that extract values from the webhook response and store them
     * as dynamic variables. Each mapping specifies a dynamic variable name and a
     * dot-notation path to the value in the response body.
     */
    store_fields_as_variables?: Array<Webhook.StoreFieldsAsVariable>;
  }

  export namespace Webhook {
    /**
     * The body parameters the webhook tool accepts, described as a JSON Schema object.
     * These parameters will be passed to the webhook as the body of the request. See
     * the [JSON Schema reference](https://json-schema.org/understanding-json-schema)
     * for documentation about the format
     */
    export interface BodyParameters {
      /**
       * The properties of the body parameters.
       */
      properties?: { [key: string]: unknown };

      /**
       * The required properties of the body parameters.
       */
      required?: Array<string>;

      type?: 'object';
    }

    export interface Header {
      name?: string;

      /**
       * The value of the header. Note that we support mustache templating for the value.
       * For example you can use
       * `Bearer {{#integration_secret}}test-secret{{/integration_secret}}` to pass the
       * value of the integration secret as the bearer token.
       * [Telnyx signature headers](https://developers.telnyx.com/docs/voice/programmable-voice/voice-api-webhooks)
       * will be automatically added to the request.
       */
      value?: string;
    }

    export interface WebhookToolRequestStartMessage {
      /**
       * The text the assistant speaks.
       */
      content: string;

      /**
       * Speak the filler message immediately when the webhook request begins.
       */
      type: 'request_start';

      /**
       * An optional delay value. This value is ignored for `request_start` messages.
       */
      timing_ms?: number;
    }

    export interface WebhookToolRequestResponseDelayedMessage {
      /**
       * The text the assistant speaks.
       */
      content: string;

      /**
       * The delay in milliseconds from the start of the webhook request.
       */
      timing_ms: number;

      /**
       * Speak the filler message after the configured delay if the webhook response is
       * still pending.
       */
      type: 'request_response_delayed';
    }

    /**
     * The path parameters the webhook tool accepts, described as a JSON Schema object.
     * These parameters will be passed to the webhook as the path of the request if the
     * URL contains a placeholder for a value. See the
     * [JSON Schema reference](https://json-schema.org/understanding-json-schema) for
     * documentation about the format
     */
    export interface PathParameters {
      /**
       * The properties of the path parameters.
       */
      properties?: { [key: string]: unknown };

      /**
       * The required properties of the path parameters.
       */
      required?: Array<string>;

      type?: 'object';
    }

    /**
     * The query parameters the webhook tool accepts, described as a JSON Schema
     * object. These parameters will be passed to the webhook as the query of the
     * request. See the
     * [JSON Schema reference](https://json-schema.org/understanding-json-schema) for
     * documentation about the format
     */
    export interface QueryParameters {
      /**
       * The properties of the query parameters.
       */
      properties?: { [key: string]: unknown };

      /**
       * The required properties of the query parameters.
       */
      required?: Array<string>;

      type?: 'object';
    }

    export interface StoreFieldsAsVariable {
      /**
       * The name of the dynamic variable to store the extracted value in.
       */
      name: string;

      /**
       * A dot-notation path to the value in the webhook response body (e.g.
       * 'customer.name' or 'id').
       */
      value_path: string;
    }
  }
}

export interface InsightSettings {
  /**
   * Reference to an Insight Group. Insights in this group will be run automatically
   * for all the assistant's conversations.
   */
  insight_group_id?: string;

  /**
   * The model that generates the assistant's insights when a conversation ends. It
   * runs every insight in the group, Telnyx-managed insights included. Must be
   * `zai-org/GLM-5.3-Flash` or `meta-llama/Llama-3.3-70B-Instruct`; any other model
   * returns `422`. When omitted on create, it defaults to `zai-org/GLM-5.3-Flash`;
   * when omitted on update, the current model is kept. `null` uses Telnyx's default
   * insight models, which assistants created before this setting have. Insights of
   * messaging conversations, and insights regenerated later, always use Telnyx's
   * default insight models.
   */
  model?: string | null;
}

export interface MessagingSettings {
  /**
   * If more than this many minutes have passed since the last message, the assistant
   * will start a new conversation instead of continuing the existing one.
   */
  conversation_inactivity_minutes?: number;

  /**
   * Default Messaging Profile used for messaging exchanges with your assistant. This
   * will be created automatically on assistant creation.
   */
  default_messaging_profile_id?: string;

  /**
   * The URL where webhooks related to delivery statused for assistant messages will
   * be sent.
   */
  delivery_status_webhook_url?: string;
}

/**
 * 2D coordinates for a node, used by authoring UIs to lay out the graph.
 *
 * Purely a presentation aid. The runtime ignores `position`; it round-trips
 * through the API so frontends can persist the graph layout customers arrange in
 * the editor.
 */
export interface NodePosition {
  /**
   * Horizontal coordinate in the authoring canvas.
   */
  x: number;

  /**
   * Vertical coordinate in the authoring canvas.
   */
  y: number;
}

export interface Observability {
  host?: string;

  prompt_label?: string;

  prompt_name?: string;

  /**
   * Whether to auto-publish the assistant's instructions as a Langfuse prompt.
   *
   * When ENABLED + prompt_name set, every assistant create/update pushes
   * `instructions` to Langfuse via create_prompt and stores the returned version in
   * prompt_version.
   */
  prompt_sync?: PromptSyncStatus;

  prompt_version?: number;

  public_key_ref?: string;

  secret_key_ref?: string;

  status?: ObservabilityStatus;
}

export interface ObservabilityReq {
  host?: string;

  prompt_label?: string;

  prompt_name?: string;

  /**
   * Whether to auto-publish the assistant's instructions as a Langfuse prompt.
   *
   * When ENABLED + prompt_name set, every assistant create/update pushes
   * `instructions` to Langfuse via create_prompt and stores the returned version in
   * prompt_version.
   */
  prompt_sync?: PromptSyncStatus;

  prompt_version?: number;

  public_key_ref?: string;

  secret_key_ref?: string;

  status?: ObservabilityStatus;
}

export type ObservabilityStatus = 'enabled' | 'disabled';

/**
 * Configuration for post-conversation processing. When enabled, the assistant
 * receives one additional LLM turn after the conversation ends, allowing it to
 * execute final tool calls such as sending a summary or updating a record via
 * webhook or function tools. Integration and MCP server tools are not available
 * post-conversation; call-control tools (e.g. hangup, transfer) are also
 * unavailable.
 */
export interface PostConversationSettings {
  /**
   * Whether post-conversation processing is enabled. When true, the assistant will
   * be invoked after the conversation ends to perform any final tool calls. Defaults
   * to false.
   */
  enabled?: boolean;
}

/**
 * Configuration for post-conversation processing. When enabled, the assistant
 * receives one additional LLM turn after the conversation ends, allowing it to
 * execute final tool calls such as sending a summary or updating a record via
 * webhook or function tools. Integration and MCP server tools are not available
 * post-conversation; call-control tools (e.g. hangup, transfer) are also
 * unavailable.
 */
export interface PostConversationSettingsReq {
  /**
   * Whether post-conversation processing is enabled. When true, the assistant will
   * be invoked after the conversation ends to perform any final tool calls. Defaults
   * to false.
   */
  enabled?: boolean;
}

export interface PrivacySettings {
  /**
   * If true, conversation history and insights will be stored. If false, they will
   * not be stored. This in‑tool toggle governs solely the retention of conversation
   * history and insights via the AI assistant. It has no effect on any separate
   * recording, transcription, or storage configuration that you have set at the
   * account, number, or application level. All such external settings remain in
   * force regardless of your selection here.
   */
  data_retention?: boolean;

  /**
   * Requires this assistant's conversations to be processed inside your
   * organization's data-locality region, rather than only stored there, on every
   * channel: for web chat, every model call of a turn; for voice, the call's model
   * calls and the Telnyx-hosted speech services it uses; for SMS and WhatsApp, the
   * model calls of each turn (how messages travel through carriers is not covered).
   * Covered processing that cannot be handled in region fails rather than being
   * served elsewhere. Enabling it requires a data-locality region with in-region
   * inference (USA, EU, AUS, UAE; see
   * [Inference regions](https://developers.telnyx.com/docs/inference/models/regions)),
   * models for the assistant, its fallback, and any conversation-flow node that
   * overrides the model that are either Telnyx-hosted or a customer-provided
   * `external_llm` endpoint (third-party model providers are refused), and, when
   * `insight_settings.model` is set, an insight model available in that region; the
   * request is rejected otherwise. A voice call fails when it starts if its STT
   * model or TTS voice is not self-hosted by Telnyx, if the assistant uses a
   * speech-to-speech model, or if the call's media is anchored outside the region.
   * URLs Telnyx is configured to call — an `external_llm` endpoint, webhook tools,
   * Voice API callbacks, or a recording storage destination — are followed as-is:
   * Telnyx cannot verify where a customer-supplied URL processes requests, and
   * keeping those steps in your region is your responsibility. Once enabled, send
   * web chat requests and WebSocket or WebRTC conversations to your region's API
   * hostname: one entering the platform in another region is refused rather than
   * forwarded, because forwarding it would already have moved the content across the
   * border. See
   * [Data residency](https://developers.telnyx.com/docs/inference/data-residency#in-region-processing-for-ai-assistants).
   * Defaults to false.
   */
  in_transit_data_locality?: boolean;

  /**
   * Controls redaction of personally identifiable information (PII) from the
   * conversation history that is stored for this assistant. `disabled` (default)
   * stores content as-is. `redact` replaces detected PII with `<PII:type/>`
   * placeholders (e.g. `<PII:name/>`, `<PII:phone/>`) as the stored copies are
   * written: message content (user, assistant, and tool-result messages) and
   * tool-call arguments are redacted when written to conversation history, so the
   * stored transcript, its read-back via the history API, and any insights generated
   * from the stored messages contain the placeholders instead of the PII; response
   * bodies returned by webhook tools are redacted too, as stored in the webhook logs
   * — a per-conversation record separate from the transcript. In the Mission Control
   * Portal this field appears as a "PII Redaction" on/off toggle, where Enabled
   * corresponds to `redact`. Redaction runs when the stored copy is written, after
   * the LLM has generated its reply: the live conversation is not redacted, the
   * assistant's tools keep receiving the full (unredacted) values during the call,
   * and the LLM still sees full content in its context window. Call recordings
   * (including any recording layout configured under telephony settings) and the
   * payloads of messages/webhooks delivered during the call are never redacted by
   * this setting. To redact call recordings, use
   * `telephony_settings.recording_settings.redaction`. The set of detected PII types
   * (names, street addresses, phone numbers, email addresses, government identifiers
   * like SSN and driver's license numbers, credit card and bank account numbers, IP
   * addresses, dates of birth, and other identifiers unique to a person) is fixed by
   * Telnyx and cannot be configured or extended per assistant. Redaction applies to
   * voice conversations only. Web chat and SMS/WhatsApp turns build the model's
   * context from the stored history, so they are not redacted: web chat turns (the
   * chat widget's `text-only` mode and the Assistant Chat endpoint) are stored as-is
   * even when this is `redact`, and the insights generated from them keep the
   * original values; assistants with `redact` cannot be used for SMS/WhatsApp
   * messaging (that combination is rejected with a 400 error). Redaction runs only
   * when a message is stored, so enabling it does not redact conversations stored
   * earlier.
   */
  pii_redaction?: 'disabled' | 'redact';
}

/**
 * Whether to auto-publish the assistant's instructions as a Langfuse prompt.
 *
 * When ENABLED + prompt_name set, every assistant create/update pushes
 * `instructions` to Langfuse via create_prompt and stores the returned version in
 * prompt_version.
 */
export type PromptSyncStatus = 'enabled' | 'disabled';

export interface RetrievalTool {
  retrieval: ChatAPI.BucketIDs;

  type: 'retrieval';

  /**
   * Whether this tool comes from the shared Tools Library. Responses merge shared
   * tools into `tools` with `shared: true`; inline tools carry `shared: false`.
   * Read-only: set by the server, not accepted in requests. When updating an
   * assistant, omit `shared: true` tools from the request `tools` array and manage
   * them through `tool_ids` instead — re-sending their definitions creates an inline
   * duplicate (rejected with error code 10015 when the type allows only one instance
   * per assistant).
   */
  shared?: boolean;
}

/**
 * A standalone scripted-message step in a flow, as returned by the API.
 */
export interface SpeakNode {
  /**
   * Caller-supplied unique identifier for this node within the flow.
   */
  id: string;

  /**
   * Message delivered to the user verbatim when the flow reaches this node. No LLM
   * turn — the text is spoken/sent exactly as written. `{{variable}}` placeholders
   * are interpolated from the conversation's dynamic variables; an unresolved
   * placeholder renders as an empty string. After delivering, the flow routes via
   * the node's outgoing `llm` / `expression` edges (commonly a single unconditional
   * edge).
   */
  message: string;

  /**
   * Optional human-readable label, displayed in authoring UIs.
   */
  name?: string;

  /**
   * Optional canvas coordinates used by authoring UIs to lay out the graph. Ignored
   * by the runtime; round-trips so frontends can persist graph layout across
   * reloads.
   */
  position?: NodePosition;

  /**
   * Node kind discriminator. Always `speak` for a speak node.
   */
  type?: 'speak';
}

/**
 * A standalone scripted-message step in a flow, as supplied by clients.
 *
 * Unlike a prompt node, a speak node has no instructions or model — it isn't an
 * LLM turn. Reaching it delivers `message` to the user verbatim (with
 * `{{variable}}` interpolation), then routes via outgoing `llm` / `expression`
 * edges.
 */
export interface SpeakNodeReq {
  /**
   * Caller-supplied unique identifier for this node within the flow.
   */
  id: string;

  /**
   * Message delivered to the user verbatim when the flow reaches this node. No LLM
   * turn — the text is spoken/sent exactly as written. `{{variable}}` placeholders
   * are interpolated from the conversation's dynamic variables; an unresolved
   * placeholder renders as an empty string. After delivering, the flow routes via
   * the node's outgoing `llm` / `expression` edges (commonly a single unconditional
   * edge).
   */
  message: string;

  /**
   * Optional human-readable label, displayed in authoring UIs.
   */
  name?: string;

  /**
   * Optional canvas coordinates used by authoring UIs to lay out the graph. Ignored
   * by the runtime; round-trips so frontends can persist graph layout across
   * reloads.
   */
  position?: NodePosition;

  /**
   * Node kind discriminator. Always `speak` for a speak node.
   */
  type?: 'speak';
}

/**
 * Controls when the assistant starts speaking after the user stops. These
 * thresholds primarily apply to non turn-taking transcription models. For
 * turn-taking models like `deepgram/flux`, end-of-turn detection is driven by the
 * transcription end-of-turn settings under `transcription.settings` instead.
 *
 * Sending any `start_speaking_plan` object — an empty `{}` included (the stored
 * config fills in field defaults) — engages per-turn transcript matching: on each
 * turn the transcript tail is evaluated against the configured
 * `transcription_endpointing_plan` tiers, and the wait is set to the matching
 * tier's seconds. When the transcript ends without terminal punctuation or a
 * number and `transcription_endpointing_plan` is set, its
 * `on_no_punctuation_seconds` tier applies. Only when no tier matches
 * (`transcription_endpointing_plan` unset or null) does the wait stay on
 * `wait_seconds`. Setting `start_speaking_plan` to `null` (or omitting it) turns
 * per-turn matching off entirely, and the assistant starts speaking as soon as
 * silence is detected.
 */
export interface StartSpeakingPlan {
  /**
   * Endpointing thresholds used to decide when the user has finished speaking.
   * Applies to non turn-taking transcription models. For `deepgram/flux`, use
   * `transcription.settings.eot_threshold` / `eot_timeout_ms` /
   * `eager_eot_threshold`. Evaluated per turn, on each caller transcript, only while
   * `start_speaking_plan` is present: the tier whose suffix matches the transcript
   * tail is applied (a transcript with no terminal punctuation or number falls
   * through to `on_no_punctuation_seconds`); with no tiers configured (or a null
   * nested plan), the per-turn wait stays on `start_speaking_plan.wait_seconds`.
   */
  transcription_endpointing_plan?: TranscriptionEndpointingPlan | null;

  /**
   * Wait used when per-turn endpointing does not select a tier. While the plan is
   * present this applies on every turn without a matching tier (including when
   * `transcription_endpointing_plan` is unset); a matching tier replaces it for that
   * turn, and a tier may be shorter or longer than this value.
   */
  wait_seconds?: number;
}

export interface TelephonySettings {
  /**
   * When enabled, the `messages` array of the `call.conversation.ended` webhook
   * contains the full conversation history in order: user and assistant turns,
   * assistant tool calls (`tool_calls`), tool results (`role: tool` with
   * `tool_call_id`), and informational `system` and `developer` entries. The
   * assistant's instructions are never included. When disabled, `messages` contains
   * only user and assistant text turns.
   */
  conversation_ended_full_history?: boolean;

  /**
   * Default Texml App used for voice calls with your assistant. This will be created
   * automatically on assistant creation.
   */
  default_texml_app_id?: string;

  /**
   * Disable inbound DTMF for the entire call. Must be set to true if a 'pay' tool is
   * configured anywhere on the assistant — on the main tool array or on any workflow
   * node — enforced at write time.
   */
  disable_dtmf?: boolean;

  /**
   * Destination number or SIP URI to transfer the caller to when the AI conversation
   * ends abnormally, for example because of an assistant-side error, so the caller
   * is not left in dead air. This only fires for abnormal ends: it does not fire
   * when the conversation ends on purpose (the caller hung up, the assistant
   * completed normally, the caller hung up after a relay handoff, or voicemail was
   * detected), and it does not fire when the assistant already transferred or
   * bridged the call.
   */
  fallback_destination?: string;

  /**
   * Milliseconds to wait after an inbound call is answered before the assistant
   * starts and speaks its greeting. Increase it if the beginning of the greeting is
   * cut off on some connections (for example, WebRTC calls). When unset (`null`),
   * the platform default of 250 ms is used. Set to `0` to start without a delay.
   * Maximum 2000.
   */
  greeting_delay_ms?: number | null;

  /**
   * The noise suppression engine to use. 'aicoustics' is STT-optimized and
   * recommended for AI assistants (configure through noise_suppression_config). Use
   * 'disabled' to turn off noise suppression.
   */
  noise_suppression?: 'aicoustics' | 'krisp' | 'deepfilternet' | 'disabled';

  /**
   * Configuration for noise suppression. Applicable fields depend on the engine:
   * 'attenuation_limit' and 'mode' only when noise_suppression is 'deepfilternet';
   * 'family', 'size' and 'enhancement_level' only when noise_suppression is
   * 'aicoustics'.
   */
  noise_suppression_config?: TelephonySettings.NoiseSuppressionConfig;

  /**
   * Configuration for call recording format and channel settings.
   */
  recording_settings?: TelephonySettings.RecordingSettings;

  /**
   * Whether the assistant sends a
   * [`call.conversation.messages_added`](/api-reference/callbacks/call-conversation-messages-added)
   * webhook carrying only the messages added since the previous one, once per
   * conversation turn. A lighter alternative to `send_message_history_updates`,
   * which sends the full history each time. On TeXML the event is delivered as a
   * callback with `CallStatus=conversation_messages_added` to the
   * `conversationMessagesCallback` URL of `<AIAssistant>`, otherwise to the call's
   * `StatusCallback` and every `StatusCallbacks` URL. Only sent when the assistant's
   * data retention is enabled: the messages are reported as they are stored.
   */
  send_conversation_message_events?: boolean;

  /**
   * Whether the assistant sends a `call.ai_gather.message_history_updated` webhook
   * with the full message history every time the conversation history changes. Leave
   * unset to inherit the `send_message_history_updates` value from the
   * `ai_assistant_start` or `gather_using_ai` command that started the conversation.
   * Setting it here is authoritative: `true` turns the webhooks on even when the
   * start command did not request them, and `false` turns them off even when it did.
   * Messages exchanged during a private warm transfer acceptance phase are never
   * included. On TeXML the update is delivered as a callback with
   * `CallStatus=message_history_updated` and the history in `MessageHistory`, to the
   * `conversationMessagesCallback` URL of `<AIAssistant>`, otherwise to the call's
   * `StatusCallback` and every `StatusCallbacks` URL.
   */
  send_message_history_updates?: boolean;

  /**
   * When enabled, allows users to interact with your AI assistant directly from your
   * website without requiring authentication. This is required for FE widgets that
   * work with assistants that have telephony enabled.
   */
  supports_unauthenticated_web_calls?: boolean;

  /**
   * Maximum duration in seconds for the AI assistant to participate on the call.
   * When this limit is reached the assistant will be stopped. Stopping the assistant
   * does not itself hang up the call, and what happens next depends on how the
   * assistant is running. On Call Control (ai_assistant_start) the call leg stays
   * connected and continues to be billed until it is hung up (for example with the
   * Hangup call command) or until the call ends for another reason. On TeXML, the
   * assistant's `<Connect><AIAssistant>` instruction ends; in the default TeXML
   * setup for assistants no instructions follow it, so the call is hung up. Your
   * application receives a call.conversation.ended webhook when the assistant stops.
   * This limit does not apply to portions of a call without an active assistant (for
   * instance, a call transferred to a human representative).
   */
  time_limit_secs?: number;

  /**
   * Duration in seconds of end user silence before the assistant checks in on the
   * user. When this limit is reached the assistant will prompt the user to respond.
   * This is distinct from user_idle_timeout_secs which stops the assistant entirely.
   */
  user_idle_reply_secs?: number;

  /**
   * Maximum duration in seconds of end user silence on the call. When this limit is
   * reached the assistant will be stopped. Stopping the assistant does not itself
   * hang up the call, and what happens next depends on how the assistant is running.
   * On Call Control (ai_assistant_start) the call leg stays connected and continues
   * to be billed until it is hung up (for example with the Hangup call command) or
   * until the call ends for another reason. On TeXML, the assistant's
   * `<Connect><AIAssistant>` instruction ends; in the default TeXML setup for
   * assistants no instructions follow it, so the call is hung up. Your application
   * receives a call.conversation.ended webhook when the assistant stops. This limit
   * does not apply to portions of a call without an active assistant (for instance,
   * a call transferred to a human representative).
   */
  user_idle_timeout_secs?: number;

  /**
   * Configuration for voicemail detection (AMD - Answering Machine Detection) on
   * outgoing calls. These settings only apply if AMD is enabled on the Dial command.
   * See
   * [TeXML Dial documentation](https://developers.telnyx.com/api-reference/texml-rest-commands/initiate-an-outbound-call)
   * for enabling AMD. Recommended settings: MachineDetection=Enable, AsyncAmd=true,
   * DetectionMode=Premium.
   */
  voicemail_detection?: TelephonySettings.VoicemailDetection;
}

export namespace TelephonySettings {
  /**
   * Configuration for noise suppression. Applicable fields depend on the engine:
   * 'attenuation_limit' and 'mode' only when noise_suppression is 'deepfilternet';
   * 'family', 'size' and 'enhancement_level' only when noise_suppression is
   * 'aicoustics'.
   */
  export interface NoiseSuppressionConfig {
    /**
     * Attenuation limit for noise suppression. Range: 0-100. Only applicable when
     * noise_suppression is 'deepfilternet'.
     */
    attenuation_limit?: number;

    /**
     * AiCoustics enhancement intensity. Range: 0-1. Only applicable when
     * noise_suppression is 'aicoustics'.
     */
    enhancement_level?: number;

    /**
     * AiCoustics model family optimized for Voice AI and STT. Only applicable when
     * noise_suppression is 'aicoustics'.
     */
    family?: 'quail';

    /**
     * Mode for noise suppression configuration. Only applicable when noise_suppression
     * is 'deepfilternet'.
     */
    mode?: 'advanced';

    /**
     * AiCoustics model size. 'vf' tracks the latest model release; 'vf_2_0_l' is
     * pinned to version 2.0 for consistent, predictable behavior. Only applicable when
     * noise_suppression is 'aicoustics'.
     */
    size?: 'vf' | 'vf_2_0_l';
  }

  /**
   * Configuration for call recording format and channel settings.
   */
  export interface RecordingSettings {
    /**
     * The number of channels for the recording. 'single' for mono, 'dual' for stereo.
     */
    channels?: 'single' | 'dual';

    /**
     * Whether call recording is enabled. When set to false, calls will not be recorded
     * regardless of other recording configuration.
     */
    enabled?: boolean;

    /**
     * The format of the recording file.
     */
    format?: 'wav' | 'mp3';

    /**
     * Silences spoken details of the given kinds in the call recording: `pci` (card
     * number, expiry date, security code), `pii` (personal details such as names,
     * phone numbers, addresses and other identifying numbers) and `phi` (health
     * details such as medications, doses and conditions). An empty list (the default)
     * records without redaction. Redaction works on English speech only.
     */
    redaction?: Array<'pci' | 'pii' | 'phi'>;

    /**
     * When enabled, the call recording will stop when the conversation ends (for
     * example, when the assistant hangs up or the call is transferred). When disabled,
     * recording continues until the call itself ends.
     */
    stop_on_conversation_end?: boolean;
  }

  /**
   * Configuration for voicemail detection (AMD - Answering Machine Detection) on
   * outgoing calls. These settings only apply if AMD is enabled on the Dial command.
   * See
   * [TeXML Dial documentation](https://developers.telnyx.com/api-reference/texml-rest-commands/initiate-an-outbound-call)
   * for enabling AMD. Recommended settings: MachineDetection=Enable, AsyncAmd=true,
   * DetectionMode=Premium.
   */
  export interface VoicemailDetection {
    /**
     * Action to take when voicemail is detected.
     */
    on_voicemail_detected?: VoicemailDetection.OnVoicemailDetected;
  }

  export namespace VoicemailDetection {
    /**
     * Action to take when voicemail is detected.
     */
    export interface OnVoicemailDetected {
      /**
       * The action to take when voicemail is detected.
       */
      action?: 'stop_assistant' | 'leave_message_and_stop_assistant' | 'continue_assistant';

      /**
       * Configuration for the voicemail message to leave. Only applicable when action is
       * 'leave_message_and_stop_assistant'.
       */
      voicemail_message?: OnVoicemailDetected.VoicemailMessage;
    }

    export namespace OnVoicemailDetected {
      /**
       * Configuration for the voicemail message to leave. Only applicable when action is
       * 'leave_message_and_stop_assistant'.
       */
      export interface VoicemailMessage {
        /**
         * The specific message to leave as voicemail. Only applicable when type is
         * 'message'.
         */
        message?: string;

        /**
         * The prompt to use for generating the voicemail message. Only applicable when
         * type is 'prompt'.
         */
        prompt?: string;

        /**
         * The type of voicemail message. Use 'prompt' to have the assistant generate a
         * message based on a prompt, or 'message' to leave a specific message.
         */
        type?: 'prompt' | 'message';
      }
    }
  }
}

/**
 * Configuration for the Telnyx open-source avatar provider. Use a stock avatar or
 * an organization-owned custom avatar returned by the Avatars API. Discover the
 * available stock catalog with GET /v2/ai/avatars and filter[avatar_type]=stock;
 * follow meta.total_pages to load every page. Set exactly one non-null background
 * selector: `background_id` for a preset, or `background_color` for a solid color.
 * Omit the unused selector or set it to null. Both set, neither set, or an invalid
 * color returns HTTP 400. Saved configurations return only the selected background
 * field. The selected background is composited behind the avatar across the full
 * video frame before video encoding; it applies when a new avatar session starts.
 * Updating the saved configuration does not change an active session.
 */
export interface TelnyxAvatarSettings {
  /**
   * The Telnyx stock avatar or organization-owned custom avatar to render.
   */
  avatar_id: AvatarsAPI.AvatarID;

  /**
   * Required avatar model identifier, separate from `avatar_id`. The supported value
   * is `foxtrot-1`. Omission, null, and unsupported model identifiers are rejected.
   */
  model: 'foxtrot-1';

  /**
   * Selects the Telnyx open-source avatar provider.
   */
  provider: 'telnyx';

  /**
   * Solid background color to render behind the avatar, as an opaque sRGB value in
   * `#RRGGBB` format such as `#1F1F1F`. Set either `background_color` or
   * `background_id`, never both: use this field for a solid color, or
   * `background_id` for a preset scene. Required when `background_id` is omitted or
   * null. Omit this field or set it to null when `background_id` is set. Accepts
   * uppercase or lowercase hexadecimal digits and returns the saved value in
   * uppercase. Shorthand hex, alpha channels, color names, CSS functions,
   * whitespace, and empty strings are not accepted.
   */
  background_color?: string | null;

  /**
   * Preset background scene to render behind the avatar. Set either `background_id`
   * or `background_color`, never both: use this field for a preset scene, or
   * `background_color` for a solid color. Required when `background_color` is
   * omitted or null. Omit this field or set it to null when `background_color` is
   * set.
   */
  background_id?: 'office' | 'studio' | 'reception' | 'illustrated_workspace' | null;
}

/**
 * A standalone tool step in a conversation flow, as returned by the API.
 */
export interface ToolNode {
  /**
   * Caller-supplied unique identifier for this node within the flow.
   */
  id: string;

  /**
   * ID of the single shared (org-level) tool this node executes. When the flow
   * reaches this node the tool runs as a deliberate step (no LLM turn); its outgoing
   * `llm` / `expression` edges route the flow on the tool's outcome. Arguments are
   * filled from the conversation's dynamic variables by name — a dynamic variable
   * whose name matches one of the tool's parameters supplies that argument.
   * Cross-validated against the org's shared tools on write.
   */
  shared_tool_id: string;

  /**
   * Optional message delivered to the user verbatim immediately before the tool
   * executes — an announcement such as 'One moment while I look that up.' No LLM
   * turn and no customer turn: the message is spoken/sent, then the tool runs, in
   * the same deterministic step. `{{variable}}` placeholders are interpolated from
   * the conversation's dynamic variables (unresolved → empty string); the tool's own
   * result is not yet available when the message is rendered. Omit for a silent tool
   * step.
   */
  message?: string;

  /**
   * Optional human-readable label, displayed in authoring UIs.
   */
  name?: string;

  /**
   * Optional canvas coordinates used by authoring UIs to lay out the graph. Ignored
   * by the runtime; round-trips so frontends can persist graph layout across
   * reloads.
   */
  position?: NodePosition;

  /**
   * Full tool definition resolved from `shared_tool_id` server-side. Populated on
   * responses so clients can render the node without a follow-up fetch. Ignored on
   * input — set `shared_tool_id`.
   */
  tool?: Array<AssistantTool>;

  /**
   * Node kind discriminator. Always `tool` for a tool node.
   */
  type?: 'tool';
}

/**
 * A standalone tool step in a conversation flow, as supplied by clients.
 *
 * Unlike a prompt node, a tool node has no instructions or model — it isn't an LLM
 * turn. Reaching it deterministically runs one shared tool (arguments filled from
 * matching dynamic variables by name), then routes via outgoing `llm` /
 * `expression` edges, with exactly one `default` fallback edge required when the
 * node has any outgoing edges (the tool's outcome is readable as
 * `telnyx_last_tool_status_code` in `expression` conditions).
 */
export interface ToolNodeReq {
  /**
   * Caller-supplied unique identifier for this node within the flow.
   */
  id: string;

  /**
   * ID of the single shared (org-level) tool this node executes. When the flow
   * reaches this node the tool runs as a deliberate step (no LLM turn); its outgoing
   * `llm` / `expression` edges route the flow on the tool's outcome. Arguments are
   * filled from the conversation's dynamic variables by name — a dynamic variable
   * whose name matches one of the tool's parameters supplies that argument.
   * Cross-validated against the org's shared tools on write.
   */
  shared_tool_id: string;

  /**
   * Optional message delivered to the user verbatim immediately before the tool
   * executes — an announcement such as 'One moment while I look that up.' No LLM
   * turn and no customer turn: the message is spoken/sent, then the tool runs, in
   * the same deterministic step. `{{variable}}` placeholders are interpolated from
   * the conversation's dynamic variables (unresolved → empty string); the tool's own
   * result is not yet available when the message is rendered. Omit for a silent tool
   * step.
   */
  message?: string;

  /**
   * Optional human-readable label, displayed in authoring UIs.
   */
  name?: string;

  /**
   * Optional canvas coordinates used by authoring UIs to lay out the graph. Ignored
   * by the runtime; round-trips so frontends can persist graph layout across
   * reloads.
   */
  position?: NodePosition;

  /**
   * Node kind discriminator. Always `tool` for a tool node.
   */
  type?: 'tool';
}

/**
 * A second speech-to-text model that transcribes alongside `transcription.model`,
 * and the rule that decides which transcript the assistant uses.
 */
export interface TranscriptionChallenger {
  /**
   * The language booster's model. It must be the same kind of model as
   * `transcription.model`: both streaming (`deepgram/flux`, `deepgram/nova-3`,
   * `deepgram/nova-2`, `assemblyai/stt-3-7-realtime-agent` or its legacy aliases
   * `assemblyai/universal-3-6-pro`, `assemblyai/universal-3-5-pro`, and
   * `assemblyai/universal-streaming`, `xai/grok-stt`, `soniox/stt-rt-v4`,
   * `soniox/stt-rt-v5`, `soniox/stt-rt-v6`, `humain/realtime`, `reson8/turns`,
   * `fish/transcribe-stream-2`) or both non-streaming (`azure/fast`,
   * `nvidia/parakeet-v3`, `omi-health/omi-med-stt-v1`, `cohere/ar-stt`,
   * `distil-whisper/distil-large-v2`, `openai/whisper-large-v3-turbo`,
   * `telnyx/basira`). It can be the same model as `transcription.model` on a
   * different `language`.
   */
  model:
    | 'deepgram/flux'
    | 'deepgram/nova-3'
    | 'deepgram/nova-2'
    | 'azure/fast'
    | 'assemblyai/stt-3-7-realtime-agent'
    | 'assemblyai/universal-3-6-pro'
    | 'assemblyai/universal-3-5-pro'
    | 'assemblyai/universal-streaming'
    | 'xai/grok-stt'
    | 'soniox/stt-rt-v4'
    | 'soniox/stt-rt-v5'
    | 'soniox/stt-rt-v6'
    | 'nvidia/parakeet-v3'
    | 'omi-health/omi-med-stt-v1'
    | 'humain/realtime'
    | 'reson8/turns'
    | 'fish/transcribe-stream-2'
    | 'cohere/ar-stt'
    | 'telnyx/basira'
    | 'distil-whisper/distil-large-v2'
    | 'openai/whisper-large-v3-turbo';

  /**
   * The language this model transcribes. Omit it or set it to `null` to use the
   * language of `transcription.model`. The request is rejected when this model
   * doesn't support the language it would run. It is also rejected when it would run
   * the same model on the same language as `transcription.model`.
   */
  language?: string | null;

  /**
   * How the assistant picks the transcript it uses. The models are compared on how
   * complete and confident their transcripts are, not on language, so the rules work
   * best when both models understand the callers' language.
   *
   * - `best_turn` (default): both models transcribe the whole call. Each turn uses
   *   the language booster's transcript only when it scores higher than the
   *   transcript of `transcription.model` (clearly higher with non-streaming
   *   models). With streaming models, `transcription.model` also decides when each
   *   turn ends. Available for every pair.
   * - `best_engine`: both models transcribe the first turns, then the call continues
   *   alone on the model whose transcripts scored higher. If neither clearly leads,
   *   `transcription.model` continues. Streaming models only.
   * - `merge_words`: both models transcribe each utterance and their words are
   *   merged, keeping Arabic and English spoken in the same sentence. Available only
   *   for `telnyx/basira` with `cohere/ar-stt`, in either order. The pair runs on
   *   the language that applies to `telnyx/basira` (its own, or that of
   *   `transcription.model`), which must be Arabic (`ar` or an `ar-` locale),
   *   `multi`, or `auto`.
   */
  rule?: 'best_turn' | 'best_engine' | 'merge_words';

  /**
   * Settings for the language booster, with the same fields and limits as
   * `transcription.settings`. Fields that don't apply to this model's provider are
   * dropped, and the provider's defaults fill in the rest. Omit it or set it to
   * `null` to use the settings of `transcription.model` where they apply to this
   * model.
   */
  settings?: TranscriptionSettingsConfig | null;
}

/**
 * Endpointing thresholds used to decide when the user has finished speaking.
 * Applies to non turn-taking transcription models. For `deepgram/flux`, use
 * `transcription.settings.eot_threshold` / `eot_timeout_ms` /
 * `eager_eot_threshold`. Evaluated per turn, on each caller transcript, only while
 * `start_speaking_plan` is present: the tier whose suffix matches the transcript
 * tail is applied (a transcript with no terminal punctuation or number falls
 * through to `on_no_punctuation_seconds`); with no tiers configured (or a null
 * nested plan), the per-turn wait stays on `start_speaking_plan.wait_seconds`.
 */
export interface TranscriptionEndpointingPlan {
  /**
   * Seconds to wait after the transcript ends without punctuation.
   */
  on_no_punctuation_seconds?: number;

  /**
   * Seconds to wait after the transcript ends with a number.
   */
  on_number_seconds?: number;

  /**
   * Seconds to wait after the transcript ends with punctuation.
   */
  on_punctuation_seconds?: number;
}

/**
 * A streaming speech-to-text model that takes over transcription when the model in
 * use fails.
 */
export interface TranscriptionFallbackModel {
  /**
   * The fallback model. It must be a streaming model other than
   * `transcription.model` and the other fallbacks: `deepgram/flux`,
   * `deepgram/nova-3`, `deepgram/nova-2`, `assemblyai/stt-3-7-realtime-agent` (or
   * its legacy aliases `assemblyai/universal-3-6-pro`,
   * `assemblyai/universal-3-5-pro`, and `assemblyai/universal-streaming`),
   * `xai/grok-stt`, `soniox/stt-rt-v4`, `soniox/stt-rt-v5`, `soniox/stt-rt-v6`,
   * `humain/realtime`, `reson8/turns`, or `fish/transcribe-stream-2`.
   */
  model:
    | 'deepgram/flux'
    | 'deepgram/nova-3'
    | 'deepgram/nova-2'
    | 'assemblyai/stt-3-7-realtime-agent'
    | 'assemblyai/universal-3-6-pro'
    | 'assemblyai/universal-3-5-pro'
    | 'assemblyai/universal-streaming'
    | 'xai/grok-stt'
    | 'soniox/stt-rt-v4'
    | 'soniox/stt-rt-v5'
    | 'soniox/stt-rt-v6'
    | 'humain/realtime'
    | 'reson8/turns'
    | 'fish/transcribe-stream-2';

  /**
   * The language the fallback transcribes. Omit it or set it to `null` to use the
   * language of `transcription.model`. The request is rejected when the fallback
   * model doesn't support the language it would run.
   */
  language?: string | null;

  /**
   * Settings for the fallback, with the same fields and limits as
   * `transcription.settings`. Fields that don't apply to this model's provider are
   * dropped, and the provider's defaults fill in the rest. Omit it or set it to
   * `null` to use the settings of `transcription.model` where they apply to this
   * model.
   */
  settings?: TranscriptionSettingsConfig | null;
}

export interface TranscriptionSettings {
  /**
   * Integration secret identifier for the key the transcription provider is called
   * with. Required with a community STT engine, whose key belongs to that engine
   * (switching engines needs the new engine's key). Also used for Azure
   * transcription regions that require a customer-provided API key.
   */
  api_key_ref?: string;

  /**
   * A second speech-to-text model that transcribes alongside `transcription.model`,
   * and the rule that decides which transcript the assistant uses.
   */
  challenger?: TranscriptionChallenger | null;

  /**
   * Up to 3 streaming models that take over transcription, in this order, when the
   * model in use fails, at the start of a call or mid-call. `model` must be a
   * streaming model too, and must support `language` alongside other models. On
   * update, a list replaces the stored one: omit the field to keep the stored list,
   * or send `null` or `[]` to remove it. When an update changes `model` or
   * `language`, stored fallbacks that no longer fit are removed without an error.
   * Can't be combined with `challenger`, the language booster; to replace a stored
   * language booster, send `challenger: null` in the same request.
   */
  fallback_models?: Array<TranscriptionFallbackModel> | null;

  /**
   * The language of the audio to be transcribed. If not set, or if set to `auto`,
   * supported models will automatically detect the language. For `deepgram/flux`,
   * supported values are: `auto` (Telnyx language detection controls the language
   * hint), `multi` (no language hint), and language-specific hints `en`, `es`, `fr`,
   * `de`, `hi`, `ru`, `pt`, `ja`, `it`, and `nl`. For `soniox/stt-rt-v4`,
   * `soniox/stt-rt-v5`, and `soniox/stt-rt-v6`, `auto` omits the language hint and
   * lets Soniox auto-detect; ISO 639-1 codes (e.g. `en`, `es`) bias detection toward
   * that language; `settings.language_hints` can pin multiple languages at once
   * instead. For `humain/realtime`, supported values are `ar`, `en`, `codeswitch`
   * (Arabic/English code-switching), and `auto` (resolves server-side to
   * code-switching). Unlike other models, `humain/realtime` does not fall back to
   * `auto` when `language` is omitted — omitting it applies `en` instead. For
   * `reson8/turns`, supported values are `auto` (or unset) for automatic language
   * detection, and the language codes `nl`, `en`, `fr`, `fy`, `de`, `it`, `pl`,
   * `pt`, `es`, and `sv` to fix the transcription language. For `cohere/ar-stt`,
   * supported values are `ar` and `en`; unlike other models, this model does not
   * auto-detect and defaults to `ar` when `language` is omitted. For
   * `speechmatics/linden-1`, there is no auto-detect; set a code from Speechmatics'
   * Realtime language list (67 language codes, including `es-bilingual-en` for
   * Spanish and English bilingual, and the spelling and script variants `en-US`,
   * `en-GB`, `en-AU`, `cmn-Hans`, and `cmn-Hant`; `en` alone uses the default
   * spelling); unset defaults to `en`, while an explicit `auto`, `auto_beta`, or
   * `multi` is rejected with a 400. For `fish/transcribe-stream-2`, supported values
   * are `auto` (the default) and `ar`, `cs`, `da`, `de`, `el`, `en`, `es`, `fa`,
   * `fi`, `fr`, `hi`, `hu`, `id`, `it`, `ja`, `ko`, `mk`, `ms`, `nl`, `pl`, `pt`,
   * `ro`, `ru`, `sv`, `th`, `tl`, `tr`, `vi`, `zh`; Fish Audio detects the language
   * of each turn, so a code is validated but does not change recognition.
   */
  language?: string;

  /**
   * The speech to text model to be used by the voice assistant. All Deepgram models
   * are run on-premise.
   *
   * - `deepgram/flux` is optimized for turn-taking with multilingual language hints.
   * - `deepgram/nova-3` is multilingual with automatic language detection.
   * - `deepgram/nova-2` is Deepgram's previous-generation multilingual model.
   * - `speechmatics/standard` is a Speechmatics model self-hosted by Telnyx; it
   *   supports a fixed set of language packs (including bilingual packs such as
   *   `ar_en`) and defaults to `en`.
   * - `speechmatics/linden-1` (preview) is a vendor-hosted streaming model with no
   *   auto-detect; set `language` from Speechmatics' Realtime language list
   *   (defaults to `en`).
   * - `azure/fast` is a multilingual Azure transcription model.
   * - `assemblyai/stt-3-7-realtime-agent` (AssemblyAI STT-3.7 Realtime Agent) is a
   *   multilingual streaming model with configurable turn detection. The legacy
   *   aliases `assemblyai/universal-3-6-pro`, `assemblyai/universal-3-5-pro`, and
   *   `assemblyai/universal-streaming` are still accepted and run the same model.
   * - `xai/grok-stt` is a multilingual Grok STT model.
   * - `soniox/stt-rt-v4`, `soniox/stt-rt-v5`, and `soniox/stt-rt-v6` are
   *   multilingual streaming models with automatic language detection, configurable
   *   endpointing, term biasing (`context`), and `language_hints`.
   * - `nvidia/parakeet-v3` is a multilingual transcription model with automatic
   *   language detection.
   * - `omi-health/omi-med-stt-v1` is an English-only medical transcription model
   *   (Parakeet-based).
   * - `humain/realtime` is a streaming model with native Arabic and Arabic/English
   *   code-switching support.
   * - `reson8/turns` is a turn-based streaming model covering 10 European languages
   *   with automatic language detection.
   * - `fish/transcribe-stream-2` is a vendor-hosted turn-based streaming model that
   *   detects the language of each turn across 29 languages.
   * - `cohere/ar-stt` is a non-streaming Arabic and English transcription model.
   * - `telnyx/basira` is a non-streaming Arabic transcription model.
   * - Any other `model` is the name of a community STT engine published by another
   *   organization or registered by you (its default model is used), or
   *   `<engine>/<model>` for one of that engine's own models, called with your own
   *   key (`api_key_ref`, required). See
   *   [Community STT engines](/docs/voice/stt/community-engines) and the
   *   [Community STT Engines API](/api-reference/community-stt-engines/register-a-community-stt-engine).
   */
  model?:
    | 'deepgram/flux'
    | 'deepgram/nova-3'
    | 'deepgram/nova-2'
    | 'speechmatics/standard'
    | 'speechmatics/linden-1'
    | 'azure/fast'
    | 'assemblyai/stt-3-7-realtime-agent'
    | 'assemblyai/universal-3-6-pro'
    | 'assemblyai/universal-3-5-pro'
    | 'assemblyai/universal-streaming'
    | 'xai/grok-stt'
    | 'soniox/stt-rt-v4'
    | 'soniox/stt-rt-v5'
    | 'soniox/stt-rt-v6'
    | 'nvidia/parakeet-v3'
    | 'omi-health/omi-med-stt-v1'
    | 'humain/realtime'
    | 'reson8/turns'
    | 'fish/transcribe-stream-2'
    | 'cohere/ar-stt'
    | 'telnyx/basira'
    | 'distil-whisper/distil-large-v2'
    | 'openai/whisper-large-v3-turbo'
    | (string & {});

  /**
   * Region on third party cloud providers (currently Azure) if using one of their
   * models. Some regions require `api_key_ref`.
   */
  region?: string;

  settings?: TranscriptionSettingsConfig;
}

export interface TranscriptionSettingsConfig {
  /**
   * Available only for soniox/stt-rt-v4, soniox/stt-rt-v5, and soniox/stt-rt-v6. A
   * comma-separated list of terms to boost for recognition during transcription, for
   * staff names, building names, or other domain-specific vocabulary. This field may
   * be templated with
   * [dynamic variables](https://developers.telnyx.com/docs/inference/ai-assistants/dynamic-variables)
   * using mustache syntax (e.g. `Telnyx,{{customer_name}},VoIP`). Variables are
   * resolved at call time before the value is sent to Soniox.
   */
  context?: string;

  /**
   * Available only for deepgram/flux. Confidence threshold for eager end of turn
   * detection. Must be lower than or equal to eot_threshold. Setting this equal to
   * eot_threshold effectively disables eager end of turn.
   */
  eager_eot_threshold?: number;

  /**
   * Available only for soniox/stt-rt-v4, soniox/stt-rt-v5, and soniox/stt-rt-v6.
   * When true, Soniox emits end-of-utterance events at the cadence configured by
   * `max_endpoint_delay_ms`.
   */
  enable_endpoint_detection?: boolean;

  /**
   * @deprecated Ignored. Configure AssemblyAI turn detection with min_turn_silence
   * and max_turn_silence instead.
   */
  end_of_turn_confidence_threshold?: number;

  /**
   * Available only for deepgram/flux. Confidence required to trigger an end of turn.
   * Higher values = more reliable turn detection but slightly increased latency.
   */
  eot_threshold?: number;

  /**
   * Available only for deepgram/flux. Maximum milliseconds of silence before forcing
   * an end of turn, regardless of confidence. Telnyx passes this value to Deepgram
   * Flux, which applies it only after it has detected the start of a turn: it caps
   * the silence that follows speech inside that turn. It does not bound silence when
   * no turn was detected, for example when the caller has not spoken.
   */
  eot_timeout_ms?: number;

  /**
   * Available only for soniox/stt-rt-v4, soniox/stt-rt-v5, and soniox/stt-rt-v6.
   * When true, Soniox streams interim (non-final) results in addition to finalized
   * transcripts.
   */
  interim_results?: boolean;

  /**
   * A comma-separated list of key terms to boost for recognition during
   * transcription, used by Deepgram, Reson8, Speechmatics Linden 1, AssemblyAI and
   * Fish Audio fish/transcribe-stream-2 models. Helps improve accuracy for
   * domain-specific terminology, proper nouns, or uncommon words. At most 1000
   * characters in total. For assemblyai/stt-3-7-realtime-agent (and its legacy
   * aliases assemblyai/universal-3-6-pro, assemblyai/universal-3-5-pro, and
   * assemblyai/universal-streaming), also at most 100 terms of up to 50 characters
   * each. For fish/transcribe-stream-2, the first 100 distinct terms are used, each
   * shortened to 32 characters. This field may be templated with
   * [dynamic variables](https://developers.telnyx.com/docs/inference/ai-assistants/dynamic-variables)
   * using mustache syntax (e.g. `Telnyx,{{customer_name}},VoIP`). Variables are
   * resolved at call time before the value is sent to the speech-to-text engine.
   */
  keyterm?: string;

  /**
   * Available only for soniox/stt-rt-v4, soniox/stt-rt-v5, and soniox/stt-rt-v6. A
   * list of ISO 639-1 language codes (e.g. `["nl", "fr"]`) to pin recognition to
   * multiple languages at once, overriding the single hint derived from `language`.
   */
  language_hints?: Array<string>;

  /**
   * Available only for soniox/stt-rt-v4, soniox/stt-rt-v5, and soniox/stt-rt-v6.
   * Maximum silence (in milliseconds) before Soniox emits an end-of-utterance event.
   * Only honored when `enable_endpoint_detection` is true.
   */
  max_endpoint_delay_ms?: number;

  /**
   * Available only for assemblyai/stt-3-7-realtime-agent (and its legacy aliases
   * assemblyai/universal-3-6-pro, assemblyai/universal-3-5-pro, and
   * assemblyai/universal-streaming). Maximum duration of silence in milliseconds
   * before forcing an end of turn.
   */
  max_turn_silence?: number;

  /**
   * Available only for assemblyai/stt-3-7-realtime-agent (and its legacy aliases
   * assemblyai/universal-3-6-pro, assemblyai/universal-3-5-pro, and
   * assemblyai/universal-streaming). Minimum duration of silence in milliseconds
   * before a turn can end. Must be less than or equal to max_turn_silence.
   */
  min_turn_silence?: number;

  numerals?: boolean;

  /**
   * Available only for assemblyai/stt-3-7-realtime-agent (and its legacy aliases
   * assemblyai/universal-3-6-pro, assemblyai/universal-3-5-pro, and
   * assemblyai/universal-streaming). Context about the conversation (domain, names,
   * terms) to improve transcription; describe the content, do not give instructions.
   * Leave empty unless needed. At most 1750 characters.
   */
  prompt?: string;

  /**
   * Available only for speechmatics/linden-1. When true, filler words such as "um"
   * and "uh" are removed from the transcript. Disfluency removal is supported only
   * for `ar`, `cmn`, `da`, `de`, `el`, `en`, `es`, `fr`, `he`, `hi`, `hu`, `it`,
   * `ja`, `nl`, `pl`, `pt`, and `ru`, determined by the base language (so `en-US`,
   * `en-GB`, `en-AU`, `cmn-Hans`, and `cmn-Hant` are supported); for other
   * languages, filler words remain in the transcript.
   */
  remove_disfluencies?: boolean;

  smart_format?: boolean;
}

export interface TransferTool {
  transfer: TransferTool.Transfer;

  type: 'transfer';
}

export namespace TransferTool {
  export interface Transfer {
    /**
     * Number or SIP URI placing the call.
     */
    from: string;

    /**
     * The different possible targets of the transfer. The assistant will be able to
     * choose one of the targets to transfer the call to. This can also be a dynamic
     * variable string like `{{ targets }}` where `targets` is returned by the dynamic
     * variables webhook and resolves to an array of target objects at runtime.
     */
    targets: Array<Transfer.TargetsList> | string;
  }

  export namespace Transfer {
    export interface TargetsList {
      /**
       * The destination number or SIP URI of the call.
       */
      to: string;

      /**
       * The name of the target.
       */
      name?: string;
    }
  }
}

export interface VoiceSettings {
  /**
   * The voice to be used by the voice assistant. Check the full list of
   * [available voices](https://developers.telnyx.com/docs/tts-stt/tts-available-voices)
   * via our voices API. To use ElevenLabs, you must reference your ElevenLabs API
   * key as an integration secret under the `api_key_ref` field. See
   * [integration secrets documentation](https://developers.telnyx.com/api-reference/integration-secrets/create-a-secret)
   * for details. For Telnyx voices, use `Telnyx.<model_id>.<voice_id>` (e.g.
   * Telnyx.KokoroTTS.af_heart). The voice portion of the identifier supports
   * [dynamic variables](https://developers.telnyx.com/docs/inference/ai-assistants/dynamic-variables)
   * using mustache syntax (e.g. `Telnyx.Ultra.{{voice_id}}`). The variable is
   * resolved at call time from your dynamic variables webhook, allowing you to
   * select the voice dynamically per call.
   */
  voice: string;

  /**
   * The `identifier` for an integration secret
   * [/v2/integration_secrets](https://developers.telnyx.com/api-reference/integration-secrets/create-a-secret)
   * that refers to your ElevenLabs API key. Warning: Free plans are unlikely to work
   * with this integration.
   */
  api_key_ref?: string;

  /**
   * Optional background audio to play on the call. Use a predefined media bed, or
   * supply a looped MP3 URL. If a media URL is chosen in the portal, customers can
   * preview it before saving.
   */
  background_audio?: VoiceSettings.PredefinedMedia | VoiceSettings.MediaURL | VoiceSettings.MediaName;

  /**
   * Enables emotionally expressive speech using SSML emotion tags. When enabled, the
   * assistant uses audio tags like angry, excited, content, and sad to add emotional
   * nuance. Only supported for Telnyx Ultra voices.
   */
  expressive_mode?: boolean;

  /**
   * Enhances recognition for specific languages and dialects during MiniMax TTS
   * synthesis. Default is null (no boost). Set to 'auto' for automatic language
   * detection. Only applicable when using MiniMax voices.
   */
  language_boost?:
    | 'auto'
    | 'Chinese'
    | 'Chinese,Yue'
    | 'English'
    | 'Arabic'
    | 'Russian'
    | 'Spanish'
    | 'French'
    | 'Portuguese'
    | 'German'
    | 'Turkish'
    | 'Dutch'
    | 'Ukrainian'
    | 'Vietnamese'
    | 'Indonesian'
    | 'Japanese'
    | 'Italian'
    | 'Korean'
    | 'Thai'
    | 'Polish'
    | 'Romanian'
    | 'Greek'
    | 'Czech'
    | 'Finnish'
    | 'Hindi'
    | 'Bulgarian'
    | 'Danish'
    | 'Hebrew'
    | 'Malay'
    | 'Persian'
    | 'Slovak'
    | 'Swedish'
    | 'Croatian'
    | 'Filipino'
    | 'Hungarian'
    | 'Norwegian'
    | 'Slovenian'
    | 'Catalan'
    | 'Nynorsk'
    | 'Tamil'
    | 'Afrikaans'
    | null;

  /**
   * Determines how closely the AI should adhere to the original voice when
   * attempting to replicate it. Only applicable when using ElevenLabs.
   */
  similarity_boost?: number;

  /**
   * Adjusts speech velocity. 1.0 is default speed; values less than 1.0 slow speech;
   * values greater than 1.0 accelerate it. Only applicable when using ElevenLabs.
   */
  speed?: number;

  /**
   * Determines the style exaggeration of the voice. Amplifies speaker style but
   * consumes additional resources when set above 0. Only applicable when using
   * ElevenLabs.
   */
  style?: number;

  /**
   * Determines how stable the voice is and the randomness between each generation.
   * Lower values create a broader emotional range; higher values produce more
   * consistent, monotonous output. Only applicable when using ElevenLabs.
   */
  temperature?: number;

  /**
   * Amplifies similarity to the original speaker voice. Increases computational load
   * and latency slightly. Only applicable when using ElevenLabs.
   */
  use_speaker_boost?: boolean;

  /**
   * The speed of the voice in the range [0.6, 1.5]. 1.0 is the default speed. Larger
   * numbers make the voice faster, smaller numbers make it slower. Applies to Telnyx
   * `Ultra` voices; values outside this range are rejected by the synthesis engine.
   */
  voice_speed?: number;
}

export namespace VoiceSettings {
  export interface PredefinedMedia {
    /**
     * Select from predefined media options.
     */
    type: 'predefined_media';

    /**
     * The predefined media to use. `silence` disables background audio.
     */
    value: 'silence' | 'office';

    /**
     * Volume level for the predefined background audio. Supports values from 0.1 to
     * 1.0 in 0.1 increments.
     */
    volume?: number;
  }

  export interface MediaURL {
    /**
     * Provide a direct URL to an MP3 file. The audio will loop during the call.
     */
    type: 'media_url';

    /**
     * HTTPS URL to an MP3 file.
     */
    value: string;
  }

  export interface MediaName {
    /**
     * Reference a previously uploaded media by its name from Telnyx Media Storage.
     */
    type: 'media_name';

    /**
     * The `name` of a media asset created via
     * [Media Storage API](https://developers.telnyx.com/api/media-storage/create-media-storage).
     * The audio will loop during the call.
     */
    value: string;
  }
}

export interface WebhookTool {
  type: 'webhook';

  webhook: WebhookTool.Webhook;

  /**
   * The maximum number of milliseconds to wait for the webhook to respond before the
   * tool call is aborted. Set this at the tool level, as a sibling of `type` — a
   * `timeout_ms` nested inside the `webhook` object is not applied, and the tool
   * runs at this default instead.
   */
  timeout_ms?: number;
}

export namespace WebhookTool {
  export interface Webhook {
    /**
     * The description of the tool.
     */
    description: string;

    /**
     * The name of the tool.
     */
    name: string;

    /**
     * The URL of the external tool to be called. This URL is going to be used by the
     * assistant. The URL can be templated like: `https://example.com/api/v1/{id}`,
     * where `{id}` is a placeholder for a value that will be provided by the assistant
     * if `path_parameters` are provided with the `id` attribute.
     */
    url: string;

    /**
     * The body parameters the webhook tool accepts, described as a JSON Schema object.
     * These parameters will be passed to the webhook as the body of the request. See
     * the [JSON Schema reference](https://json-schema.org/understanding-json-schema)
     * for documentation about the format
     */
    body_parameters?: Webhook.BodyParameters;

    /**
     * The headers to be sent to the external tool.
     */
    headers?: Array<Webhook.Header>;

    /**
     * The HTTP method to be used when calling the external tool.
     */
    method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';

    /**
     * The path parameters the webhook tool accepts, described as a JSON Schema object.
     * These parameters will be passed to the webhook as the path of the request if the
     * URL contains a placeholder for a value. See the
     * [JSON Schema reference](https://json-schema.org/understanding-json-schema) for
     * documentation about the format
     */
    path_parameters?: Webhook.PathParameters;

    /**
     * The query parameters the webhook tool accepts, described as a JSON Schema
     * object. These parameters will be passed to the webhook as the query of the
     * request. See the
     * [JSON Schema reference](https://json-schema.org/understanding-json-schema) for
     * documentation about the format
     */
    query_parameters?: Webhook.QueryParameters;
  }

  export namespace Webhook {
    /**
     * The body parameters the webhook tool accepts, described as a JSON Schema object.
     * These parameters will be passed to the webhook as the body of the request. See
     * the [JSON Schema reference](https://json-schema.org/understanding-json-schema)
     * for documentation about the format
     */
    export interface BodyParameters {
      /**
       * The properties of the body parameters.
       */
      properties?: { [key: string]: unknown };

      /**
       * The required properties of the body parameters.
       */
      required?: Array<string>;

      type?: 'object';
    }

    export interface Header {
      name?: string;

      /**
       * The value of the header. Note that we support mustache templating for the value.
       * For example you can use
       * `Bearer {{#integration_secret}}test-secret{{/integration_secret}}` to pass the
       * value of the integration secret as the bearer token.
       */
      value?: string;
    }

    /**
     * The path parameters the webhook tool accepts, described as a JSON Schema object.
     * These parameters will be passed to the webhook as the path of the request if the
     * URL contains a placeholder for a value. See the
     * [JSON Schema reference](https://json-schema.org/understanding-json-schema) for
     * documentation about the format
     */
    export interface PathParameters {
      /**
       * The properties of the path parameters.
       */
      properties?: { [key: string]: unknown };

      /**
       * The required properties of the path parameters.
       */
      required?: Array<string>;

      type?: 'object';
    }

    /**
     * The query parameters the webhook tool accepts, described as a JSON Schema
     * object. These parameters will be passed to the webhook as the query of the
     * request. See the
     * [JSON Schema reference](https://json-schema.org/understanding-json-schema) for
     * documentation about the format
     */
    export interface QueryParameters {
      /**
       * The properties of the query parameters.
       */
      properties?: { [key: string]: unknown };

      /**
       * The required properties of the query parameters.
       */
      required?: Array<string>;

      type?: 'object';
    }
  }
}

/**
 * Streams conversation and telephony events to a WebSocket server you host, and
 * accepts messages injected back into the conversation. Telnyx opens the
 * connection as a client, once per conversation. Delivery is best effort
 * throughout: while the connection is down events are dropped rather than queued,
 * and no socket failure is ever allowed to affect the call.
 */
export interface WebsocketSettings {
  /**
   * Integration secret identifier whose value Telnyx sends as an
   * `Authorization: Bearer <value>` header on the upgrade request. Resolved on every
   * connection attempt, so a rotated secret is picked up by the next reconnect.
   */
  auth_ref?: string;

  /**
   * Whether Telnyx opens a WebSocket to `url` for each of this assistant's
   * conversations. Defaults to `false`.
   */
  enabled?: boolean;

  /**
   * The `ws://` or `wss://` endpoint Telnyx connects to. Required when `enabled` is
   * `true`. Must be externally reachable — localhost, private IP ranges and `.local`
   * domains are rejected.
   */
  url?: string;
}

/**
 * Configuration settings for the assistant's web widget.
 */
export interface WidgetSettings {
  /**
   * Text displayed while the agent is processing.
   */
  agent_thinking_text?: string;

  audio_visualizer_config?: AudioVisualizerConfig;

  /**
   * The default state of the widget.
   */
  default_state?: 'expanded' | 'collapsed';

  /**
   * URL for users to give feedback.
   */
  give_feedback_url?: string | null;

  /**
   * URL to a custom logo icon for the widget.
   */
  logo_icon_url?: string | null;

  /**
   * The positioning style for the widget.
   */
  position?: 'fixed' | 'static';

  /**
   * URL for users to report issues.
   */
  report_issue_url?: string | null;

  /**
   * Text prompting users to speak to interrupt.
   */
  speak_to_interrupt_text?: string;

  /**
   * Custom text displayed on the start call button.
   */
  start_call_text?: string;

  /**
   * The visual theme for the widget.
   */
  theme?: 'light' | 'dark';

  /**
   * URL to view conversation history.
   */
  view_history_url?: string | null;
}

/**
 * Aligns with the OpenAI API:
 * https://platform.openai.com/docs/api-reference/assistants/deleteAssistant
 */
export interface AssistantDeleteResponse {
  id: string;

  deleted: boolean;

  object: string;
}

export interface AssistantChatResponse {
  /**
   * The assistant's generated response based on the input message and context.
   */
  content: string;
}

export type AssistantGetTexmlResponse = string;

export interface AssistantSendSMSResponse {
  conversation_id?: string;
}

export interface AssistantWhatsappResponse {
  /**
   * ID of the conversation created for this WhatsApp chat.
   */
  conversation_id: string;

  /**
   * ID of the WhatsApp template message that was sent.
   */
  message_id: string;
}

export interface AssistantCreateParams {
  /**
   * Body param: System instructions for the assistant. These may be templated with
   * [dynamic variables](https://developers.telnyx.com/docs/inference/ai-assistants/dynamic-variables)
   */
  instructions: string;

  /**
   * Body param
   */
  name: string;

  /**
   * Body param: A2A agents this assistant can delegate to. Tools are not stored
   * here: at the start of every conversation each agent's card is fetched and one
   * tool is derived per skill the card advertises, named `a2a_<name>_<skill_id>`.
   * The following limits are not enforced when the assistant is saved, and anything
   * past them is dropped when the conversation starts: 64 agents per assistant, 64
   * skills per card, 128 derived tools per assistant, and a 6 second budget for all
   * card fetches combined. An agent whose card cannot be fetched costs the assistant
   * that capability for the conversation; it does not fail the call.
   */
  a2a_agents?: Array<AssistantA2AAgent>;

  /**
   * Body param: Configuration for the Telnyx open-source avatar provider. Use a
   * stock avatar or an organization-owned custom avatar returned by the Avatars API.
   * Discover the available stock catalog with GET /v2/ai/avatars and
   * filter[avatar_type]=stock; follow meta.total_pages to load every page. Set
   * exactly one non-null background selector: `background_id` for a preset, or
   * `background_color` for a solid color. Omit the unused selector or set it to
   * null. Both set, neither set, or an invalid color returns HTTP 400. Saved
   * configurations return only the selected background field. The selected
   * background is composited behind the avatar across the full video frame before
   * video encoding; it applies when a new avatar session starts. Updating the saved
   * configuration does not change an active session.
   */
  avatar_settings?: AvatarSettingsRequest | null;

  /**
   * Body param: Conversation flow as supplied by API clients (create / update).
   *
   * A directed graph of `FlowNodeReq` connected by `FlowEdge`s. Validation enforces
   * unique node/edge IDs, that `start_node_id` references a real node, and that
   * every edge's endpoints reference real nodes.
   */
  conversation_flow?: ConversationFlowReq;

  /**
   * Body param: Splits the conversation between a frontend model that talks to the
   * caller and a backend model that does the work. On the GPT-Live route the
   * frontend model cannot call tools at all — when it needs something done it raises
   * a delegation and waits. On the chat completion route the frontend keeps a single
   * `delegate` tool that returns immediately, so the conversation carries on while
   * the backend works. Either way the backend's answer is spoken as commentary or
   * kept as silent context, depending on `speak_results`.
   */
  delegation_settings?: DelegationSettings;

  /**
   * Body param
   */
  description?: string;

  /**
   * Body param: Map of dynamic variables and their default values
   */
  dynamic_variables?: { [key: string]: unknown };

  /**
   * Body param: Timeout in milliseconds for the dynamic variables webhook. Must be
   * between 1 and 10000 ms. If the webhook does not respond within this timeout, the
   * call proceeds with default values. See the
   * [dynamic variables guide](https://developers.telnyx.com/docs/inference/ai-assistants/dynamic-variables).
   */
  dynamic_variables_webhook_timeout_ms?: number;

  /**
   * Body param: If `dynamic_variables_webhook_url` is set, Telnyx sends a POST
   * request to this URL at the start of the conversation to resolve dynamic
   * variables. **Gotcha:** the webhook response must wrap variables under a
   * top-level `dynamic_variables` object, e.g.
   * `{"dynamic_variables": {"customer_name": "Jane"}}`. Returning a flat object will
   * be ignored and variables will fall back to their defaults. See the
   * [dynamic variables guide](https://developers.telnyx.com/docs/inference/ai-assistants/dynamic-variables)
   * for the full request/response format and timeout behavior.
   */
  dynamic_variables_webhook_url?: string;

  /**
   * Body param
   */
  enabled_features?: Array<EnabledFeatures>;

  /**
   * Body param
   */
  external_llm?: ExternalLlmReq;

  /**
   * Body param
   */
  fallback_config?: FallbackConfigReq;

  /**
   * Body param: Text that the assistant will use to start the conversation. This may
   * be templated with
   * [dynamic variables](https://developers.telnyx.com/docs/inference/ai-assistants/dynamic-variables).
   * Use an empty string to have the assistant wait for the user to speak first. Use
   * the special value `<assistant-speaks-first-with-model-generated-message>` to
   * have the assistant generate the greeting based on the system instructions.
   */
  greeting?: string;

  /**
   * Body param
   */
  insight_settings?: InsightSettings;

  /**
   * Body param: Connected integrations attached to the assistant. The catalog of
   * available integrations is at `/ai/integrations`; the user's connected
   * integrations are at `/ai/integrations/connections`. Each item references a
   * catalog integration by `integration_id`.
   */
  integrations?: Array<AssistantIntegration>;

  /**
   * Body param: Settings for interruptions and how the assistant decides the user
   * has finished speaking. These timings are most relevant when using non
   * turn-taking transcription models. For turn-taking models like `deepgram/flux`,
   * end-of-turn behavior is controlled by the transcription end-of-turn settings
   * under `transcription.settings` (`eot_threshold`, `eot_timeout_ms`,
   * `eager_eot_threshold`).
   */
  interruption_settings?: InferenceEmbeddingInterruptionSettings;

  /**
   * Body param: This is only needed when using third-party inference providers
   * selected by `model`. The `identifier` for an integration secret
   * [/v2/integration_secrets](https://developers.telnyx.com/api-reference/integration-secrets/create-a-secret)
   * that refers to your LLM provider's API key. For bring-your-own endpoint
   * authentication, use `external_llm.llm_api_key_ref` instead. Warning: Free plans
   * are unlikely to work with this integration.
   */
  llm_api_key_ref?: string;

  /**
   * Body param: MCP servers attached to the assistant. Create MCP servers with
   * `/ai/mcp_servers`, then reference them by `id` here.
   */
  mcp_servers?: Array<AssistantMcpServer>;

  /**
   * Body param
   */
  messaging_settings?: MessagingSettings;

  /**
   * Body param: ID of the model to use when `external_llm` is not set. You can use
   * the
   * [Get models API](https://developers.telnyx.com/api-reference/openai-chat/get-available-models-openai-compatible)
   * to see available models. If `external_llm` is provided, the assistant uses
   * `external_llm` instead of this field. If neither `model` nor `external_llm` is
   * provided, Telnyx applies the default model.
   */
  model?: string;

  /**
   * Body param
   */
  observability_settings?: ObservabilityReq;

  /**
   * Body param: Configuration for post-conversation processing. When enabled, the
   * assistant receives one additional LLM turn after the conversation ends, allowing
   * it to execute final tool calls such as sending a summary or updating a record
   * via webhook or function tools. Integration and MCP server tools are not
   * available post-conversation; call-control tools (e.g. hangup, transfer) are also
   * unavailable.
   */
  post_conversation_settings?: PostConversationSettingsReq;

  /**
   * Body param
   */
  privacy_settings?: PrivacySettings;

  /**
   * Body param: Tags associated with the assistant. Tags can also be managed with
   * the assistant tag endpoints.
   */
  tags?: Array<string>;

  /**
   * Body param
   */
  telephony_settings?: TelephonySettings;

  /**
   * Body param: IDs of shared tools to attach to the assistant. New integrations
   * should prefer `tool_ids` over inline `tools`. Single-instance tool types are
   * counted across inline `tools` and `tool_ids` combined, so attaching a shared
   * tool of such a type when an instance already exists returns HTTP 400 with error
   * code 10015.
   */
  tool_ids?: Array<string>;

  /**
   * Body param: Deprecated for new integrations. Inline tool definitions available
   * to the assistant. Prefer `tool_ids` to attach shared tools created with the AI
   * Tools endpoints. Each tool type except `function`, `webhook`, and
   * `client_side_tool` allows at most one instance per assistant, counted across
   * inline `tools` and shared `tool_ids` combined — sending a duplicate of such a
   * type returns HTTP 400 with error code 10015.
   */
  tools?: Array<AssistantTool>;

  /**
   * Body param
   */
  transcription?: TranscriptionSettings;

  /**
   * Body param
   */
  voice_settings?: InferenceEmbeddingVoiceSettings;

  /**
   * Body param: Streams conversation and telephony events to a WebSocket server you
   * host, and accepts messages injected back into the conversation. Telnyx opens the
   * connection as a client, once per conversation. Delivery is best effort
   * throughout: while the connection is down events are dropped rather than queued,
   * and no socket failure is ever allowed to affect the call.
   */
  websocket_settings?: WebsocketSettings;

  /**
   * Body param: Configuration settings for the assistant's web widget.
   */
  widget_settings?: WidgetSettings;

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

export interface AssistantImportsParams {
  /**
   * Body param: Integration secret pointer that refers to the API key for the
   * external provider. This should be an identifier for an integration secret
   * created via /v2/integration_secrets.
   */
  api_key_ref: string;

  /**
   * Body param: The external provider to import assistants from.
   */
  provider: 'elevenlabs' | 'vapi' | 'retell';

  /**
   * Body param: Optional list of assistant IDs to import from the external provider.
   * If not provided, all assistants will be imported.
   */
  import_ids?: Array<string>;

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

export interface AssistantDeleteParams {
  /**
   * Permanently delete the assistant immediately instead of soft-deleting it to the
   * Recently Deleted list, where it stays restorable for 30 days.
   */
  hard_delete?: boolean;
}

export interface AssistantRetrieveParams {
  /**
   * Filter results by call control id.
   */
  call_control_id?: string;

  /**
   * Whether to fetch dynamic variables from the configured webhook.
   */
  fetch_dynamic_variables_from_webhook?: boolean;

  /**
   * Start of the filter range.
   */
  from?: string;

  /**
   * End of the filter range.
   */
  to?: string;
}

export interface AssistantUpdateParams {
  /**
   * A2A agents this assistant can delegate to. Tools are not stored here: at the
   * start of every conversation each agent's card is fetched and one tool is derived
   * per skill the card advertises, named `a2a_<name>_<skill_id>`. The following
   * limits are not enforced when the assistant is saved, and anything past them is
   * dropped when the conversation starts: 64 agents per assistant, 64 skills per
   * card, 128 derived tools per assistant, and a 6 second budget for all card
   * fetches combined. An agent whose card cannot be fetched costs the assistant that
   * capability for the conversation; it does not fail the call. Omit this field to
   * leave the assistant's agents unchanged; send an empty array to remove them all.
   */
  a2a_agents?: Array<AssistantA2AAgent>;

  /**
   * Configuration for the Telnyx open-source avatar provider. Use a stock avatar or
   * an organization-owned custom avatar returned by the Avatars API. Discover the
   * available stock catalog with GET /v2/ai/avatars and filter[avatar_type]=stock;
   * follow meta.total_pages to load every page. Set exactly one non-null background
   * selector: `background_id` for a preset, or `background_color` for a solid color.
   * Omit the unused selector or set it to null. Both set, neither set, or an invalid
   * color returns HTTP 400. Saved configurations return only the selected background
   * field. The selected background is composited behind the avatar across the full
   * video frame before video encoding; it applies when a new avatar session starts.
   * Updating the saved configuration does not change an active session.
   */
  avatar_settings?: AvatarSettingsRequest | null;

  /**
   * Conversation flow as supplied by API clients (create / update).
   *
   * A directed graph of `FlowNodeReq` connected by `FlowEdge`s. Validation enforces
   * unique node/edge IDs, that `start_node_id` references a real node, and that
   * every edge's endpoints reference real nodes.
   */
  conversation_flow?: ConversationFlowReq;

  /**
   * Splits the conversation between a frontend model that talks to the caller and a
   * backend model that does the work. On the GPT-Live route the frontend model
   * cannot call tools at all — when it needs something done it raises a delegation
   * and waits. On the chat completion route the frontend keeps a single `delegate`
   * tool that returns immediately, so the conversation carries on while the backend
   * works. Either way the backend's answer is spoken as commentary or kept as silent
   * context, depending on `speak_results`.
   */
  delegation_settings?: DelegationSettings;

  description?: string;

  /**
   * Map of dynamic variables and their default values
   */
  dynamic_variables?: { [key: string]: unknown };

  /**
   * Timeout in milliseconds for the dynamic variables webhook. Must be between 1 and
   * 10000 ms. If the webhook does not respond within this timeout, the call proceeds
   * with default values. See the
   * [dynamic variables guide](https://developers.telnyx.com/docs/inference/ai-assistants/dynamic-variables).
   */
  dynamic_variables_webhook_timeout_ms?: number;

  /**
   * If `dynamic_variables_webhook_url` is set, Telnyx sends a POST request to this
   * URL at the start of the conversation to resolve dynamic variables. **Gotcha:**
   * the webhook response must wrap variables under a top-level `dynamic_variables`
   * object, e.g. `{"dynamic_variables": {"customer_name": "Jane"}}`. Returning a
   * flat object will be ignored and variables will fall back to their defaults. See
   * the
   * [dynamic variables guide](https://developers.telnyx.com/docs/inference/ai-assistants/dynamic-variables)
   * for the full request/response format and timeout behavior.
   */
  dynamic_variables_webhook_url?: string;

  enabled_features?: Array<EnabledFeatures>;

  external_llm?: ExternalLlmReq;

  fallback_config?: FallbackConfigReq;

  /**
   * Text that the assistant will use to start the conversation. This may be
   * templated with
   * [dynamic variables](https://developers.telnyx.com/docs/inference/ai-assistants/dynamic-variables).
   * Use an empty string to have the assistant wait for the user to speak first. Use
   * the special value `<assistant-speaks-first-with-model-generated-message>` to
   * have the assistant generate the greeting based on the system instructions.
   */
  greeting?: string;

  insight_settings?: InsightSettings;

  /**
   * System instructions for the assistant. These may be templated with
   * [dynamic variables](https://developers.telnyx.com/docs/inference/ai-assistants/dynamic-variables)
   */
  instructions?: string;

  /**
   * Connected integrations attached to the assistant. The catalog of available
   * integrations is at `/ai/integrations`; the user's connected integrations are at
   * `/ai/integrations/connections`. Each item references a catalog integration by
   * `integration_id`.
   */
  integrations?: Array<AssistantIntegration>;

  /**
   * Settings for interruptions and how the assistant decides the user has finished
   * speaking. These timings are most relevant when using non turn-taking
   * transcription models. For turn-taking models like `deepgram/flux`, end-of-turn
   * behavior is controlled by the transcription end-of-turn settings under
   * `transcription.settings` (`eot_threshold`, `eot_timeout_ms`,
   * `eager_eot_threshold`).
   */
  interruption_settings?: InferenceEmbeddingInterruptionSettings;

  /**
   * This is only needed when using third-party inference providers selected by
   * `model`. The `identifier` for an integration secret
   * [/v2/integration_secrets](https://developers.telnyx.com/api-reference/integration-secrets/create-a-secret)
   * that refers to your LLM provider's API key. For bring-your-own endpoint
   * authentication, use `external_llm.llm_api_key_ref` instead. Warning: Free plans
   * are unlikely to work with this integration.
   */
  llm_api_key_ref?: string;

  /**
   * MCP servers attached to the assistant. Create MCP servers with
   * `/ai/mcp_servers`, then reference them by `id` here.
   */
  mcp_servers?: Array<AssistantMcpServer>;

  messaging_settings?: MessagingSettings;

  /**
   * ID of the model to use when `external_llm` is not set. You can use the
   * [Get models API](https://developers.telnyx.com/api-reference/openai-chat/get-available-models-openai-compatible)
   * to see available models. If `external_llm` is provided, the assistant uses
   * `external_llm` instead of this field. If neither `model` nor `external_llm` is
   * provided, Telnyx applies the default model.
   */
  model?: string;

  name?: string;

  observability_settings?: ObservabilityReq;

  /**
   * Configuration for post-conversation processing. When enabled, the assistant
   * receives one additional LLM turn after the conversation ends, allowing it to
   * execute final tool calls such as sending a summary or updating a record via
   * webhook or function tools. Integration and MCP server tools are not available
   * post-conversation; call-control tools (e.g. hangup, transfer) are also
   * unavailable.
   */
  post_conversation_settings?: PostConversationSettingsReq;

  privacy_settings?: PrivacySettings;

  /**
   * Indicates whether the assistant should be promoted to the main version. Defaults
   * to true.
   */
  promote_to_main?: boolean;

  /**
   * Tags associated with the assistant. Tags can also be managed with the assistant
   * tag endpoints.
   */
  tags?: Array<string>;

  telephony_settings?: TelephonySettings;

  /**
   * IDs of shared tools to attach to the assistant. New integrations should prefer
   * `tool_ids` over inline `tools`. On update, a sent `tool_ids` array fully
   * replaces the assistant's attached shared tools; omit the field to leave them
   * unchanged. Single-instance tool types are counted across inline `tools` and
   * `tool_ids` combined, so attaching a shared tool of such a type when an instance
   * already exists returns HTTP 400 with error code 10015.
   */
  tool_ids?: Array<string>;

  /**
   * Deprecated for new integrations. Inline tool definitions available to the
   * assistant. Prefer `tool_ids` to attach shared tools created with the AI Tools
   * endpoints. On update, a sent `tools` array fully replaces the assistant's inline
   * tools; omit the field to leave the inline tools unchanged. Each tool type except
   * `function`, `webhook`, and `client_side_tool` allows at most one instance per
   * assistant, counted across inline `tools` and shared `tool_ids` combined —
   * sending a duplicate of such a type returns HTTP 400 with error code 10015.
   * Responses merge shared tools into `tools` with `shared: true`; when updating,
   * omit those tools from the `tools` array and manage them through `tool_ids`
   * instead.
   */
  tools?: Array<AssistantTool>;

  transcription?: TranscriptionSettings;

  /**
   * Human-readable name for the assistant version.
   */
  version_name?: string;

  voice_settings?: InferenceEmbeddingVoiceSettings;

  /**
   * Streams conversation and telephony events to a WebSocket server you host, and
   * accepts messages injected back into the conversation. Telnyx opens the
   * connection as a client, once per conversation. Delivery is best effort
   * throughout: while the connection is down events are dropped rather than queued,
   * and no socket failure is ever allowed to affect the call.
   */
  websocket_settings?: WebsocketSettings;

  /**
   * Configuration settings for the assistant's web widget.
   */
  widget_settings?: WidgetSettings;
}

export interface AssistantChatParams {
  /**
   * The message content sent by the client to the assistant
   */
  content: string;

  /**
   * A unique identifier for the conversation thread, used to maintain context
   */
  conversation_id: string;

  /**
   * The optional display name of the user sending the message
   */
  name?: string;

  /**
   * When true, the response is streamed as Server-Sent Events (`text/event-stream`):
   * `delta` events carry content fragments as they are generated, a final `done`
   * event carries the full content plus `whatsapp_template`, and a terminal `error`
   * event reports failures that happen after streaming started. When false
   * (default), the response is a single JSON object.
   */
  stream?: boolean;
}

export interface AssistantCloneParams {
  /**
   * Optional opaque, unquoted key for safely retrying the same logical request. Keys
   * must contain 1 to 255 letters, numbers, hyphens, or underscores. Generate a
   * unique UUID v4 for each operation and reuse it only when retrying that operation
   * with the same request. Invalid headers—including duplicate, empty, malformed, or
   * overlong values—return 400 with error code 10015. A request already in progress
   * with the same key returns 409; reusing the key with a different request
   * returns 422. Only successful responses are replayed, for up to 24 hours. Do not
   * include sensitive data in the key.
   */
  'Idempotency-Key'?: string;
}

export interface AssistantSendSMSParams {
  /**
   * Body param
   */
  from: string;

  /**
   * Body param
   */
  to: string;

  /**
   * Body param
   */
  conversation_metadata?: { [key: string]: string | number | boolean };

  /**
   * Body param
   */
  should_create_conversation?: boolean;

  /**
   * Body param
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

export interface AssistantWhatsappParams {
  /**
   * Body param: Instruction for the assistant, including the values for the template
   * variables, e.g. `Send the login verification code 482913 to the customer.`
   */
  content: string;

  /**
   * Body param: WhatsApp number on your account to send from, in E.164 format. Its
   * messaging profile must have this assistant configured.
   */
  from: string;

  /**
   * Body param: Customer to message, as an E.164 phone number or a WhatsApp
   * business-scoped user ID (BSUID).
   */
  to: string;

  /**
   * Body param: Metadata stored on the conversation. Keys starting with `telnyx_`
   * and the `assistant_id` key are reserved.
   */
  conversation_metadata?: { [key: string]: string | number | boolean };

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

Assistants.Tests = Tests;
Assistants.CanaryDeploys = CanaryDeploys;
Assistants.ScheduledEvents = ScheduledEvents;
Assistants.Tools = Tools;
Assistants.Versions = Versions;
Assistants.Tags = Tags;
Assistants.Instructions = Instructions;
Assistants.Deleted = Deleted;

export declare namespace Assistants {
  export {
    type ArithmeticExpression as ArithmeticExpression,
    type Assistant as Assistant,
    type AssistantA2AAgent as AssistantA2AAgent,
    type AssistantIntegration as AssistantIntegration,
    type AssistantMcpServer as AssistantMcpServer,
    type AssistantTool as AssistantTool,
    type AssistantsList as AssistantsList,
    type AudioVisualizerConfig as AudioVisualizerConfig,
    type AuthenticationMethod as AuthenticationMethod,
    type AvatarSettingsRequest as AvatarSettingsRequest,
    type BooleanOpExpression as BooleanOpExpression,
    type ComparisonExpression as ComparisonExpression,
    type ConversationFlow as ConversationFlow,
    type ConversationFlowReq as ConversationFlowReq,
    type DelegationSettings as DelegationSettings,
    type EnabledFeatures as EnabledFeatures,
    type Expression as Expression,
    type ExternalLlm as ExternalLlm,
    type ExternalLlmReq as ExternalLlmReq,
    type FallbackConfig as FallbackConfig,
    type FallbackConfigReq as FallbackConfigReq,
    type FlowEdge as FlowEdge,
    type FlowNode as FlowNode,
    type FlowNodeReq as FlowNodeReq,
    type HangupTool as HangupTool,
    type HangupToolParams as HangupToolParams,
    type ImportMetadata as ImportMetadata,
    type InferenceEmbedding as InferenceEmbedding,
    type InferenceEmbeddingInterruptionSettings as InferenceEmbeddingInterruptionSettings,
    type InferenceEmbeddingVoiceSettings as InferenceEmbeddingVoiceSettings,
    type InferenceEmbeddingWebhookToolParams as InferenceEmbeddingWebhookToolParams,
    type InsightSettings as InsightSettings,
    type MessagingSettings as MessagingSettings,
    type NodePosition as NodePosition,
    type Observability as Observability,
    type ObservabilityReq as ObservabilityReq,
    type ObservabilityStatus as ObservabilityStatus,
    type PostConversationSettings as PostConversationSettings,
    type PostConversationSettingsReq as PostConversationSettingsReq,
    type PrivacySettings as PrivacySettings,
    type PromptSyncStatus as PromptSyncStatus,
    type RetrievalTool as RetrievalTool,
    type SpeakNode as SpeakNode,
    type SpeakNodeReq as SpeakNodeReq,
    type StartSpeakingPlan as StartSpeakingPlan,
    type TelephonySettings as TelephonySettings,
    type TelnyxAvatarSettings as TelnyxAvatarSettings,
    type ToolNode as ToolNode,
    type ToolNodeReq as ToolNodeReq,
    type TranscriptionChallenger as TranscriptionChallenger,
    type TranscriptionEndpointingPlan as TranscriptionEndpointingPlan,
    type TranscriptionFallbackModel as TranscriptionFallbackModel,
    type TranscriptionSettings as TranscriptionSettings,
    type TranscriptionSettingsConfig as TranscriptionSettingsConfig,
    type TransferTool as TransferTool,
    type VoiceSettings as VoiceSettings,
    type WebhookTool as WebhookTool,
    type WebsocketSettings as WebsocketSettings,
    type WidgetSettings as WidgetSettings,
    type AssistantDeleteResponse as AssistantDeleteResponse,
    type AssistantChatResponse as AssistantChatResponse,
    type AssistantGetTexmlResponse as AssistantGetTexmlResponse,
    type AssistantSendSMSResponse as AssistantSendSMSResponse,
    type AssistantWhatsappResponse as AssistantWhatsappResponse,
    type AssistantCreateParams as AssistantCreateParams,
    type AssistantImportsParams as AssistantImportsParams,
    type AssistantDeleteParams as AssistantDeleteParams,
    type AssistantRetrieveParams as AssistantRetrieveParams,
    type AssistantUpdateParams as AssistantUpdateParams,
    type AssistantChatParams as AssistantChatParams,
    type AssistantCloneParams as AssistantCloneParams,
    type AssistantSendSMSParams as AssistantSendSMSParams,
    type AssistantWhatsappParams as AssistantWhatsappParams,
  };

  export {
    Tests as Tests,
    type AssistantTest as AssistantTest,
    type TelnyxConversationChannel as TelnyxConversationChannel,
    type AssistantTestsDefaultFlatPagination as AssistantTestsDefaultFlatPagination,
    type TestListParams as TestListParams,
    type TestCreateParams as TestCreateParams,
    type TestUpdateParams as TestUpdateParams,
  };

  export {
    CanaryDeploys as CanaryDeploys,
    type CanaryDeploy as CanaryDeploy,
    type CanaryDeployResponse as CanaryDeployResponse,
    type Clause as Clause,
    type RolloutSlot as RolloutSlot,
    type RuleInput as RuleInput,
    type RuleOutput as RuleOutput,
    type Serve as Serve,
    type CanaryDeployCreateParams as CanaryDeployCreateParams,
    type CanaryDeployUpdateParams as CanaryDeployUpdateParams,
  };

  export {
    ScheduledEvents as ScheduledEvents,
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

  export {
    Tools as Tools,
    type ToolAddResponse as ToolAddResponse,
    type ToolRemoveResponse as ToolRemoveResponse,
    type ToolTestResponse as ToolTestResponse,
    type ToolTestParams as ToolTestParams,
    type ToolRemoveParams as ToolRemoveParams,
    type ToolAddParams as ToolAddParams,
  };

  export {
    Versions as Versions,
    type UpdateAssistant as UpdateAssistant,
    type VersionDeleteParams as VersionDeleteParams,
    type VersionRetrieveParams as VersionRetrieveParams,
    type VersionUpdateParams as VersionUpdateParams,
    type VersionPromoteParams as VersionPromoteParams,
  };

  export {
    Tags as Tags,
    type TagsResponse as TagsResponse,
    type TagAddParams as TagAddParams,
    type TagRemoveParams as TagRemoveParams,
  };

  export {
    Instructions as Instructions,
    type InstructionEnhanceResponse as InstructionEnhanceResponse,
    type InstructionEnhanceParams as InstructionEnhanceParams,
  };

  export {
    Deleted as Deleted,
    type DeletedAssistant as DeletedAssistant,
    type InferenceEmbeddingMeta as InferenceEmbeddingMeta,
    type DeletedAssistantsDefaultFlatPagination as DeletedAssistantsDefaultFlatPagination,
    type DeletedListParams as DeletedListParams,
  };
}
