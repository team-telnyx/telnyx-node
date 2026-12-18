// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as AIAPI from './ai';
import * as AudioAPI from './audio';
import {
  Audio,
  AudioTranscribeParams,
  AudioTranscribeResponse,
  AudioTranscriptionResponseWord,
} from './audio';
import * as AvatarsAPI from './avatars';
import {
  Avatar,
  AvatarCreateParams,
  AvatarID,
  AvatarListParams,
  AvatarResponse,
  AvatarType,
  AvatarUpdateParams,
  Avatars,
  AvatarsDefaultFlatPagination,
} from './avatars';
import * as ChatAPI from './chat';
import { BucketIDs, Chat, ChatCompletionRequest } from './chat';
import * as ClustersAPI from './clusters';
import {
  ClusterComputeParams,
  ClusterComputeResponse,
  ClusterFetchGraphParams,
  ClusterListParams,
  ClusterListResponse,
  ClusterListResponsesDefaultFlatPagination,
  ClusterRetrieveParams,
  ClusterRetrieveResponse,
  Clusters,
  RecursiveCluster,
} from './clusters';
import * as McpServersAPI from './mcp-servers';
import {
  McpServer,
  McpServerCreateParams,
  McpServerListParams,
  McpServerUpdateParams,
  McpServers,
  McpServersDefaultFlatPaginationTopLevelArray,
  McpStoreFieldMapping,
} from './mcp-servers';
import * as ToolsAPI from './tools';
import {
  PayToolParams,
  SharedToolResponse,
  SharedToolResponsesDefaultFlatPagination,
  ToolCreateParams,
  ToolListParams,
  ToolUpdateParams,
  Tools,
  UpdateDynamicVariablesToolParams,
  VisionToolParams,
} from './tools';
import * as AnthropicAPI from './anthropic/anthropic';
import { Anthropic } from './anthropic/anthropic';
import * as AssistantsAPI from './assistants/assistants';
import {
  ArithmeticExpression,
  Assistant,
  AssistantA2AAgent,
  AssistantChatParams,
  AssistantChatResponse,
  AssistantCloneParams,
  AssistantCreateParams,
  AssistantDeleteParams,
  AssistantDeleteResponse,
  AssistantGetTexmlResponse,
  AssistantImportsParams,
  AssistantIntegration,
  AssistantMcpServer,
  AssistantRetrieveParams,
  AssistantSendSMSParams,
  AssistantSendSMSResponse,
  AssistantTool,
  AssistantUpdateParams,
  AssistantWhatsappParams,
  AssistantWhatsappResponse,
  Assistants,
  AssistantsList,
  AudioVisualizerConfig,
  AuthenticationMethod,
  AvatarSettingsRequest,
  BooleanOpExpression,
  ComparisonExpression,
  ConversationFlow,
  ConversationFlowReq,
  DelegationSettings,
  EnabledFeatures,
  Expression,
  ExternalLlm,
  ExternalLlmReq,
  FallbackConfig,
  FallbackConfigReq,
  FlowEdge,
  FlowNode,
  FlowNodeReq,
  HangupTool,
  HangupToolParams,
  ImportMetadata,
  InferenceEmbedding,
  InferenceEmbeddingInterruptionSettings,
  InferenceEmbeddingVoiceSettings,
  InferenceEmbeddingWebhookToolParams,
  InsightSettings,
  MessagingSettings,
  NodePosition,
  Observability,
  ObservabilityReq,
  ObservabilityStatus,
  PostConversationSettings,
  PostConversationSettingsReq,
  PrivacySettings,
  PromptSyncStatus,
  RetrievalTool,
  SpeakNode,
  SpeakNodeReq,
  StartSpeakingPlan,
  TelephonySettings,
  TelnyxAvatarSettings,
  ToolNode,
  ToolNodeReq,
  TranscriptionChallenger,
  TranscriptionEndpointingPlan,
  TranscriptionFallbackModel,
  TranscriptionSettings,
  TranscriptionSettingsConfig,
  TransferTool,
  VoiceSettings,
  WebhookTool,
  WebsocketSettings,
  WidgetSettings,
} from './assistants/assistants';
import * as CollectionsAPI from './collections/collections';
import {
  Collection,
  CollectionCreateParams,
  CollectionEnvelope,
  CollectionListParams,
  CollectionUpdateParams,
  Collections,
  CollectionsDefaultFlatPagination,
} from './collections/collections';
import * as ConversationsAPI from './conversations/conversations';
import {
  Conversation,
  ConversationAddMessageParams,
  ConversationCreateParams,
  ConversationDeleteDeleteParams,
  ConversationListParams,
  ConversationListResponse,
  ConversationRetrieveConversationsInsightsResponse,
  ConversationRetrieveResponse,
  ConversationUpdateParams,
  ConversationUpdateResponse,
  Conversations,
} from './conversations/conversations';
import * as EmbeddingsAPI from './embeddings/embeddings';
import {
  BackgroundTaskStatus,
  EmbeddingCreateParams,
  EmbeddingListParams,
  EmbeddingListResponse,
  EmbeddingResponse,
  EmbeddingRetrieveResponse,
  EmbeddingSimilaritySearchParams,
  EmbeddingSimilaritySearchResponse,
  EmbeddingURLParams,
  Embeddings,
} from './embeddings/embeddings';
import * as IntegrationsAPI from './integrations/integrations';
import { Integration, IntegrationListResponse, Integrations } from './integrations/integrations';
import * as KnowledgeAPI from './knowledge/knowledge';
import { Knowledge } from './knowledge/knowledge';
import * as MemoryAPI from './memory/memory';
import { Memory } from './memory/memory';
import * as MissionsAPI from './missions/missions';
import {
  EventsListResponse,
  ExecutionMode,
  InferenceMissionsMeta,
  MissionCloneMissionResponse,
  MissionCreateParams,
  MissionData,
  MissionDataDefaultFlatPagination,
  MissionListEventsParams,
  MissionListParams,
  MissionResponse,
  MissionUpdateMissionParams,
  Missions,
} from './missions/missions';
import * as OpenAIAPI from './openai/openai';
import { OpenAI, OpenAICreateResponseParams, OpenAICreateResponseResponse } from './openai/openai';
import * as SandboxesAPI from './sandboxes/sandboxes';
import {
  GPUSpec,
  ImageSpec,
  LogStream,
  ReadinessProbe,
  Sandbox,
  SandboxCreateParams,
  SandboxListParams,
  SandboxRespData,
  SandboxRetrieveLogsParams,
  SandboxRetrieveLogsResponse,
  SandboxRetrieveMetricsParams,
  SandboxRetrieveMetricsResponse,
  SandboxRetrieveWaitParams,
  SandboxState,
  SandboxTerminateParams,
  SandboxUpdateParams,
  Sandboxes,
  SandboxesDefaultFlatPagination,
} from './sandboxes/sandboxes';
import * as TestsAPI from './tests/tests';
import { Tests } from './tests/tests';
import * as TypesafeAPI from './typesafe/typesafe';
import { Typesafe } from './typesafe/typesafe';
import { APIPromise } from '../../core/api-promise';
import { DefaultFlatPagination, type DefaultFlatPaginationParams, PagePromise } from '../../core/pagination';
import { buildHeaders } from '../../internal/headers';
import { RequestOptions } from '../../internal/request-options';

export class AI extends APIResource {
  assistants: AssistantsAPI.Assistants = new AssistantsAPI.Assistants(this._client);
  audio: AudioAPI.Audio = new AudioAPI.Audio(this._client);
  chat: ChatAPI.Chat = new ChatAPI.Chat(this._client);
  clusters: ClustersAPI.Clusters = new ClustersAPI.Clusters(this._client);
  collections: CollectionsAPI.Collections = new CollectionsAPI.Collections(this._client);
  conversations: ConversationsAPI.Conversations = new ConversationsAPI.Conversations(this._client);
  embeddings: EmbeddingsAPI.Embeddings = new EmbeddingsAPI.Embeddings(this._client);
  integrations: IntegrationsAPI.Integrations = new IntegrationsAPI.Integrations(this._client);
  mcpServers: McpServersAPI.McpServers = new McpServersAPI.McpServers(this._client);
  missions: MissionsAPI.Missions = new MissionsAPI.Missions(this._client);
  openai: OpenAIAPI.OpenAI = new OpenAIAPI.OpenAI(this._client);
  tools: ToolsAPI.Tools = new ToolsAPI.Tools(this._client);
  anthropic: AnthropicAPI.Anthropic = new AnthropicAPI.Anthropic(this._client);
  knowledge: KnowledgeAPI.Knowledge = new KnowledgeAPI.Knowledge(this._client);
  typesafe: TypesafeAPI.Typesafe = new TypesafeAPI.Typesafe(this._client);
  memory: MemoryAPI.Memory = new MemoryAPI.Memory(this._client);
  avatars: AvatarsAPI.Avatars = new AvatarsAPI.Avatars(this._client);
  tests: TestsAPI.Tests = new TestsAPI.Tests(this._client);
  sandboxes: SandboxesAPI.Sandboxes = new SandboxesAPI.Sandboxes(this._client);

  /**
   * Generate a summary of a file's contents.
   *
   * Supports the following text formats:
   *
   * - PDF, HTML, txt, json, csv
   *
   * Supports the following media formats (billed for both the transcription and
   * summary):
   *
   * - flac, mp3, mp4, mpeg, mpga, m4a, ogg, wav, or webm
   * - Up to 100 MB
   *
   * @example
   * ```ts
   * const response = await client.ai.summarize({
   *   bucket: 'string',
   *   filename: 'string',
   *   system_prompt: 'string',
   * });
   * ```
   */
  summarize(params: AISummarizeParams, options?: RequestOptions): APIPromise<AISummarizeResponse> {
    const { 'Idempotency-Key': idempotencyKey, ...body } = params;
    return this._client.post('/ai/summarize', {
      body,
      ...options,
      headers: buildHeaders([
        { ...(idempotencyKey != null ? { 'Idempotency-Key': idempotencyKey } : undefined) },
        options?.headers,
      ]),
    });
  }

  /**
   * Performs semantic vector search across conversation history records.
   *
   * **How it works:**
   *
   * 1. The query text is embedded into a 1024-dimensional vector using the
   *    multilingual-e5-large model.
   * 2. The vector is compared against indexed record chunks using semantic
   *    similarity search.
   * 3. When no region is specified, all regions are queried in parallel (fan-out)
   *    and results are merged by score.
   * 4. Results are ranked by similarity score (descending) and paginated via
   *    `page[number]` / `page[size]`.
   *
   * **Authentication:** Requires a Telnyx API key via `Authorization: Bearer <key>`.
   * Results are automatically scoped to the caller's organization —
   * `organization_id` is injected from the auth token and cannot be overridden.
   *
   * **Chunking:** Records are split into chunks of up to 480 tokens with 64-token
   * overlap at ingestion time. Each search result represents a single chunk, with
   * `chunk_index` and `chunk_total` indicating its position within the original
   * record.
   *
   * **Filtering:** Use `filter[field][operator]=value` query parameters to narrow
   * results before vector search.
   *
   * Top-level filterable fields: `user_id`, `region`, `record_id`,
   * `record_created_at`, `ingested_at`, `retention`
   *
   * Note: `retention` is filter-only — it can be used to narrow results but is not
   * returned in the response body.
   *
   * Metadata fields: any field not in the list above is resolved to
   * `data.metadata.<field>` (e.g., `filter[language]=en` →
   * `data.metadata.language`).
   *
   * Supported filter operators:
   *
   * - `eq` — exact match (default when no operator specified)
   * - `in` — match any of comma-separated values
   * - `gte`, `gt`, `lte`, `lt` — range comparisons (useful for date filtering)
   * - `contains` — wildcard substring match
   *
   * **Examples:**
   *
   * - `GET /v2/ai/conversation_histories?q=billing+issue&page[size]=10`
   * - `GET /v2/ai/conversation_histories?q=setup+guide&region=USA&min_score=0.5`
   * - `GET /v2/ai/conversation_histories?q=refund&filter[record_created_at][gte]=2026-01-01T00:00:00Z`
   * - `GET /v2/ai/conversation_histories?q=outage&filter[region][in]=USA,DEU`
   * - `GET /v2/ai/conversation_histories?q=hold+time&filter[language]=en`
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const aiRetrieveConversationHistoriesResponse of client.ai.retrieveConversationHistories(
   *   { q: 'customer called about billing issue' },
   * )) {
   *   // ...
   * }
   * ```
   */
  retrieveConversationHistories(
    query: AIRetrieveConversationHistoriesParams,
    options?: RequestOptions,
  ): PagePromise<
    AIRetrieveConversationHistoriesResponsesDefaultFlatPagination,
    AIRetrieveConversationHistoriesResponse
  > {
    return this._client.getAPIList(
      '/ai/conversation_histories',
      DefaultFlatPagination<AIRetrieveConversationHistoriesResponse>,
      { query, ...options },
    );
  }

  /**
   * Tells you whether Sandboxes is enabled for your organization. During the
   * invite-only preview, only enabled organizations can use the other Sandboxes
   * endpoints; for any other organization they answer
   * `403 sandboxes_not_whitelisted`. This endpoint answers `200` either way.
   *
   * `whitelisted: true` doesn't override the other checks: account verification,
   * quotas, and `sandboxes_disabled` or `sandbox_creation_paused` still apply.
   *
   * @example
   * ```ts
   * const response = await client.ai.retrieveSandboxAccess();
   * ```
   */
  retrieveSandboxAccess(options?: RequestOptions): APIPromise<AIRetrieveSandboxAccessResponse> {
    return this._client.get('/ai/sandbox-access', options);
  }

  /**
   * Lists the GPU types you can rent: each with the GPU counts it can be rented
   * with, the CPU, memory and disk a sandbox of that type gets per GPU, and your
   * organization's current price for it (`prices`). Types are priced per GPU per
   * minute and billed per second while a sandbox runs.
   *
   * A sandbox's `gpu.count` must be one of the type's `allowed_counts`. The largest
   * is the number of GPUs on a node of the type, so it rents the whole node; a
   * smaller count, such as `1`, rents that many of the node's GPUs. Read the count
   * from this list rather than hard-coding it. A sandbox's CPU, memory and disk are
   * the type's per-GPU defaults × its GPU count. Requesting a type or count that
   * isn't listed fails with `resources_not_allowed`.
   *
   * @example
   * ```ts
   * const response = await client.ai.retrieveSandboxGPUTypes();
   * ```
   */
  retrieveSandboxGPUTypes(
    query: AIRetrieveSandboxGPUTypesParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<AIRetrieveSandboxGPUTypesResponse> {
    return this._client.get('/ai/sandbox-gpu-types', { query, ...options });
  }
}

export type AIRetrieveConversationHistoriesResponsesDefaultFlatPagination =
  DefaultFlatPagination<AIRetrieveConversationHistoriesResponse>;

/**
 * A whole-number resource per GPU.
 */
export interface IntRange {
  /**
   * Per GPU: what a sandbox of this type gets, multiplied by its GPU count.
   */
  default: number;

  /**
   * Equal to `default`.
   */
  max: number;
}

/**
 * Metadata for a model available on Telnyx Inference. Returned by
 * `GET /v2/ai/openai/models` (and the deprecated `GET /v2/ai/models`). Open-source
 * models live under their Hugging Face organization (e.g. `moonshotai/Kimi-K2.6`,
 * `zai-org/GLM-5.1-FP8`, `MiniMaxAI/MiniMax-M2.7`); fine-tuned models are owned by
 * the Telnyx organization that trained them.
 */
export interface ModelMetadata {
  /**
   * Model identifier. For open-source models, follows the
   * `{organization}/{model_name}` convention from Hugging Face (e.g.
   * `moonshotai/Kimi-K2.6`).
   */
  id: string;

  /**
   * Maximum total tokens (prompt + completion) supported by the model in a single
   * request.
   */
  context_length: number;

  /**
   * Timestamp at which the model was registered on Telnyx Inference (ISO 8601).
   */
  created: string;

  /**
   * ISO language codes the model supports (e.g. `en`, `es`).
   */
  languages: Array<string>;

  /**
   * License the model is distributed under, e.g. `Apache 2.0`, `MIT`,
   * `Llama 3 Community License`.
   */
  license: string;

  /**
   * Organization that originally published the model, matching the prefix of `id`
   * for open-source models.
   */
  organization: string;

  /**
   * Owner of the model. `Telnyx` for Telnyx-hosted open-source models, the upstream
   * provider name for proxied models, or the Telnyx organization id for fine-tuned
   * models.
   */
  owned_by: string;

  /**
   * Total parameter count of the model.
   */
  parameters: number;

  /**
   * Billing tier the model belongs to. Used together with `pricing` to determine
   * cost per 1M tokens.
   */
  tier: 'small' | 'medium' | 'large' | 'unlisted';

  /**
   * Base model the fine-tuned model was trained from. Only set for fine-tuned
   * models.
   */
  base_model?: string | null;

  /**
   * Whether the model is in preview. New Telnyx-hosted models launch in preview; the
   * label is removed once the model is established.
   */
  beta?: boolean;

  /**
   * Short, human-readable summary of what the model is best suited for.
   */
  description?: string | null;

  /**
   * Whether the model can be used as a base for fine-tuning. Fine-tuning jobs are no
   * longer served by the Telnyx API.
   */
  is_fine_tunable?: boolean;

  /**
   * Whether the model accepts image inputs in chat completions (multimodal vision
   * support).
   */
  is_vision_supported?: boolean;

  /**
   * Model-specific completion-token ceiling. For Chat Completions, this value clamps
   * explicit output limits and the 8192 default when that default applies. Models
   * excluded from the default leave an omitted or null output limit unset for the
   * serving engine, even when this metadata declares a ceiling; see
   * `ChatCompletionRequest.max_tokens` for the hosted default and exclusion lists.
   * This field does not report the effective default. `null` means no separate
   * completion ceiling is declared; input and output together must still fit
   * `context_length`.
   */
  max_completion_tokens?: number | null;

  /**
   * Object type. Always `model`.
   */
  object?: string;

  /**
   * Human-readable parameter count, e.g. `1.0T`, `753.9B`, `8B`.
   */
  parameters_str?: string | null;

  /**
   * Mapping of token kind to price, as strings to preserve precision. Typical keys
   * are `prompt`, `cached_prompt`, and `completion`. When pricing is available the
   * block also includes `currency` (ISO 4217 code matching the account's configured
   * billing currency) and `unit` (the denomination the prices are quoted in,
   * currently always `1M_tokens` for token-priced models).
   */
  pricing?: { [key: string]: string };

  /**
   * Whether Telnyx currently recommends this model as the LLM powering a Telnyx AI
   * Assistant.
   */
  recommended_for_assistants?: boolean;

  /**
   * Public region names where the model is currently deployed (e.g. `us-central-1`,
   * `eu-central-1`).
   */
  regions?: Array<string>;

  /**
   * Service tiers supported by this Telnyx-hosted model. Use one of these values as
   * `service_tier` in Chat Completions or Responses requests. This field is omitted
   * for externally hosted models.
   */
  service_tiers?: Array<'default' | 'priority' | 'flex'>;

  /**
   * Reasoning-effort values this reasoning model accepts on Chat Completions and
   * Responses (`reasoning.effort`). Use one of these values as `reasoning_effort`;
   * any other value is rejected with a `400` error naming the value and the
   * supported set. This field is omitted for models that do not reason.
   */
  supported_reasoning_efforts?: Array<'none' | 'minimal' | 'low' | 'medium' | 'high' | 'xhigh' | 'max'>;

  /**
   * Primary task the model is intended for, e.g. `text-generation`,
   * `audio-text-to-text`, `feature-extraction` (embeddings).
   */
  task?: string;
}

export interface ModelsResponse {
  data: Array<ModelMetadata>;

  object?: string;
}

/**
 * Pagination metadata for page-number lists (`page[number]` / `page[size]`).
 */
export interface SandboxesMeta {
  /**
   * The page returned (1-based).
   */
  page_number: number;

  /**
   * Items per page.
   */
  page_size: number;

  /**
   * Number of pages.
   */
  total_pages: number;

  /**
   * Number of items across all pages.
   */
  total_results: number;
}

/**
 * A single search result representing one chunk of a conversation history record.
 * Records are split into chunks of up to 480 tokens with 64-token overlap at
 * ingestion time.
 */
export interface AIRetrieveConversationHistoriesResponse {
  /**
   * Unique chunk identifier.
   */
  id: string;

  /**
   * Zero-based index of this chunk within the parent record.
   */
  chunk_index: number;

  /**
   * Total number of chunks the parent record was split into.
   */
  chunk_total: number;

  /**
   * When the record was chunked, embedded, and indexed (ISO 8601).
   */
  ingested_at: string;

  /**
   * Identifier of the organization that owns this record.
   */
  organization_id: string;

  /**
   * When the original record was created (ISO 8601).
   */
  record_created_at: string;

  /**
   * Identifier of the parent record. Multiple chunks from the same record share this
   * ID.
   */
  record_id: string;

  /**
   * The region where this record is stored.
   */
  region: 'USA' | 'DEU' | 'AUS' | 'UAE';

  /**
   * Cosine similarity score between the query vector and this chunk's vector. Higher
   * values indicate greater semantic relevance.
   */
  score: number;

  /**
   * The text content of this chunk (up to 480 tokens).
   */
  text: string;

  /**
   * Identifier of the user who owns this record.
   */
  user_id: string;

  /**
   * Arbitrary metadata attached to the record at ingestion time. Filterable via
   * filter[field]=value query parameters.
   */
  metadata?: { [key: string]: unknown };
}

export interface AIRetrieveSandboxAccessResponse {
  /**
   * Whether Sandboxes is enabled for your organization.
   */
  data: AIRetrieveSandboxAccessResponse.Data;
}

export namespace AIRetrieveSandboxAccessResponse {
  /**
   * Whether Sandboxes is enabled for your organization.
   */
  export interface Data {
    /**
     * `true` when Sandboxes is enabled for your organization. Account verification,
     * quotas and disabling (`sandboxes_disabled`, `sandbox_creation_paused`) still
     * apply.
     */
    whitelisted: boolean;
  }
}

export interface AIRetrieveSandboxGPUTypesResponse {
  data: Array<AIRetrieveSandboxGPUTypesResponse.Data>;

  /**
   * Pagination metadata for page-number lists (`page[number]` / `page[size]`).
   */
  meta: SandboxesMeta;
}

export namespace AIRetrieveSandboxGPUTypesResponse {
  /**
   * A GPU type you can rent; only types you can rent now are listed.
   */
  export interface Data {
    /**
     * The GPU counts that can be requested as `gpu.count`, in ascending order. The
     * largest is the number of GPUs on a node of this type, so it rents the whole
     * node. Read `gpu.count` from this list rather than hard-coding it.
     */
    allowed_counts: Array<number>;

    /**
     * CPU cores per GPU: a sandbox of this type gets `default` × its GPU count.
     */
    cpu: Data.CPU;

    /**
     * Size in GiB of `/data`, the sandbox's own disk, per GPU: a sandbox of this type
     * gets `default` × its GPU count.
     */
    disk_gib: AIAPI.IntRange;

    /**
     * Memory in MiB per GPU: a sandbox of this type gets `default` × its GPU count.
     */
    memory_mib: AIAPI.IntRange;

    /**
     * Your organization's current price for this type, billed per second while a
     * sandbox runs. A sandbox costs `amount` × `gpu.count` per minute. Prices can
     * change, and a change applies to running sandboxes too. `null` when the price
     * isn't available right now; it doesn't mean the type is free.
     */
    prices: Array<Data.Price> | null;

    /**
     * Limit in GiB of the root filesystem: the image plus everything written outside
     * `/data`. It's for the whole sandbox, whatever its GPU count. Going past it ends
     * the sandbox with `disk_limit_exceeded`.
     */
    root_disk_gib: number;

    /**
     * GPU type, e.g. `B300`. Pass it as `gpu.type`.
     */
    type: string;
  }

  export namespace Data {
    /**
     * CPU cores per GPU: a sandbox of this type gets `default` × its GPU count.
     */
    export interface CPU {
      /**
       * Per GPU: what a sandbox of this type gets, multiplied by its GPU count.
       */
      default: number;

      /**
       * Equal to `default`.
       */
      max: number;
    }

    /**
     * What one unit of a type costs.
     */
    export interface Price {
      /**
       * Price per unit, as a decimal string.
       */
      amount: string;

      /**
       * ISO 4217 currency code, e.g. `USD`.
       */
      currency: string;

      /**
       * Billing code the type is charged under, e.g. `SANDBOXES-B300-USA`.
       */
      sku: string;

      /**
       * What `amount` pays for: `gpu-minute`, one GPU for one minute.
       */
      unit: string;
    }
  }
}

export interface AISummarizeResponse {
  data: AISummarizeResponse.Data;
}

export namespace AISummarizeResponse {
  export interface Data {
    summary: string;
  }
}

export interface AISummarizeParams {
  /**
   * Body param: The name of the bucket that contains the file to be summarized.
   */
  bucket: string;

  /**
   * Body param: The name of the file to be summarized.
   */
  filename: string;

  /**
   * Body param: A system prompt to guide the summary generation.
   */
  system_prompt?: string;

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

export interface AIRetrieveConversationHistoriesParams extends DefaultFlatPaginationParams {
  /**
   * Natural language search query. The text is embedded into a 1024-dimensional
   * vector and compared against indexed record chunks using semantic similarity.
   */
  q: string;

  /**
   * Only include records ingested (chunked, embedded, and indexed) on or after this
   * ISO 8601 timestamp.
   */
  'filter[ingested_at][gte]'?: string;

  /**
   * Only include records ingested (chunked, embedded, and indexed) on or before this
   * ISO 8601 timestamp.
   */
  'filter[ingested_at][lte]'?: string;

  /**
   * Only include records whose original creation time is on or after this ISO 8601
   * timestamp.
   */
  'filter[record_created_at][gte]'?: string;

  /**
   * Only include records whose original creation time is on or before this ISO 8601
   * timestamp.
   */
  'filter[record_created_at][lte]'?: string;

  /**
   * Filter to chunks belonging to a specific parent record (exact match).
   */
  'filter[record_id]'?: string;

  /**
   * Filter by the region stored on the record. Comma-separated to match multiple
   * regions (USA, DEU, AUS, UAE). Distinct from the `region` parameter, which
   * selects which cluster(s) are queried.
   */
  'filter[region][in]'?: string;

  /**
   * Filter by retention policy (exact match). Filter-only: not returned in the
   * response body.
   */
  'filter[retention]'?: string;

  /**
   * Filter to records owned by a specific user (exact match).
   */
  'filter[user_id]'?: string;

  /**
   * Minimum cosine similarity score threshold (0.0 to 1.0). Results below this
   * threshold are excluded.
   */
  min_score?: number;

  /**
   * Restrict search to a specific region. When omitted, all regions are queried in
   * parallel (fan-out) and results are merged by similarity score.
   */
  region?: 'USA' | 'DEU' | 'AUS' | 'UAE';
}

export interface AIRetrieveSandboxGPUTypesParams {
  /**
   * Page number (1-based).
   */
  'page[number]'?: number;

  /**
   * Number of items per page (max 100).
   */
  'page[size]'?: number;
}

AI.Assistants = Assistants;
AI.Audio = Audio;
AI.Chat = Chat;
AI.Clusters = Clusters;
AI.Collections = Collections;
AI.Conversations = Conversations;
AI.Embeddings = Embeddings;
AI.Integrations = Integrations;
AI.McpServers = McpServers;
AI.Missions = Missions;
AI.OpenAI = OpenAI;
AI.Tools = Tools;
AI.Anthropic = Anthropic;
AI.Knowledge = Knowledge;
AI.Typesafe = Typesafe;
AI.Memory = Memory;
AI.Avatars = Avatars;
AI.Tests = Tests;
AI.Sandboxes = Sandboxes;

export declare namespace AI {
  export {
    type IntRange as IntRange,
    type ModelMetadata as ModelMetadata,
    type ModelsResponse as ModelsResponse,
    type SandboxesMeta as SandboxesMeta,
    type AIRetrieveConversationHistoriesResponse as AIRetrieveConversationHistoriesResponse,
    type AIRetrieveSandboxAccessResponse as AIRetrieveSandboxAccessResponse,
    type AIRetrieveSandboxGPUTypesResponse as AIRetrieveSandboxGPUTypesResponse,
    type AISummarizeResponse as AISummarizeResponse,
    type AIRetrieveConversationHistoriesResponsesDefaultFlatPagination as AIRetrieveConversationHistoriesResponsesDefaultFlatPagination,
    type AISummarizeParams as AISummarizeParams,
    type AIRetrieveConversationHistoriesParams as AIRetrieveConversationHistoriesParams,
    type AIRetrieveSandboxGPUTypesParams as AIRetrieveSandboxGPUTypesParams,
  };

  export {
    Assistants as Assistants,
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
    Audio as Audio,
    type AudioTranscriptionResponseWord as AudioTranscriptionResponseWord,
    type AudioTranscribeResponse as AudioTranscribeResponse,
    type AudioTranscribeParams as AudioTranscribeParams,
  };

  export { Chat as Chat, type BucketIDs as BucketIDs, type ChatCompletionRequest as ChatCompletionRequest };

  export {
    Clusters as Clusters,
    type RecursiveCluster as RecursiveCluster,
    type ClusterRetrieveResponse as ClusterRetrieveResponse,
    type ClusterListResponse as ClusterListResponse,
    type ClusterComputeResponse as ClusterComputeResponse,
    type ClusterListResponsesDefaultFlatPagination as ClusterListResponsesDefaultFlatPagination,
    type ClusterListParams as ClusterListParams,
    type ClusterComputeParams as ClusterComputeParams,
    type ClusterRetrieveParams as ClusterRetrieveParams,
    type ClusterFetchGraphParams as ClusterFetchGraphParams,
  };

  export {
    Collections as Collections,
    type Collection as Collection,
    type CollectionEnvelope as CollectionEnvelope,
    type CollectionsDefaultFlatPagination as CollectionsDefaultFlatPagination,
    type CollectionListParams as CollectionListParams,
    type CollectionCreateParams as CollectionCreateParams,
    type CollectionUpdateParams as CollectionUpdateParams,
  };

  export {
    Conversations as Conversations,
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
    Embeddings as Embeddings,
    type BackgroundTaskStatus as BackgroundTaskStatus,
    type EmbeddingResponse as EmbeddingResponse,
    type EmbeddingRetrieveResponse as EmbeddingRetrieveResponse,
    type EmbeddingListResponse as EmbeddingListResponse,
    type EmbeddingSimilaritySearchResponse as EmbeddingSimilaritySearchResponse,
    type EmbeddingListParams as EmbeddingListParams,
    type EmbeddingCreateParams as EmbeddingCreateParams,
    type EmbeddingSimilaritySearchParams as EmbeddingSimilaritySearchParams,
    type EmbeddingURLParams as EmbeddingURLParams,
  };

  export {
    Integrations as Integrations,
    type Integration as Integration,
    type IntegrationListResponse as IntegrationListResponse,
  };

  export {
    McpServers as McpServers,
    type McpServer as McpServer,
    type McpStoreFieldMapping as McpStoreFieldMapping,
    type McpServersDefaultFlatPaginationTopLevelArray as McpServersDefaultFlatPaginationTopLevelArray,
    type McpServerListParams as McpServerListParams,
    type McpServerCreateParams as McpServerCreateParams,
    type McpServerUpdateParams as McpServerUpdateParams,
  };

  export {
    Missions as Missions,
    type EventsListResponse as EventsListResponse,
    type ExecutionMode as ExecutionMode,
    type InferenceMissionsMeta as InferenceMissionsMeta,
    type MissionData as MissionData,
    type MissionResponse as MissionResponse,
    type MissionCloneMissionResponse as MissionCloneMissionResponse,
    type MissionDataDefaultFlatPagination as MissionDataDefaultFlatPagination,
    type MissionListParams as MissionListParams,
    type MissionCreateParams as MissionCreateParams,
    type MissionListEventsParams as MissionListEventsParams,
    type MissionUpdateMissionParams as MissionUpdateMissionParams,
  };

  export {
    OpenAI as OpenAI,
    type OpenAICreateResponseResponse as OpenAICreateResponseResponse,
    type OpenAICreateResponseParams as OpenAICreateResponseParams,
  };

  export {
    Tools as Tools,
    type PayToolParams as PayToolParams,
    type SharedToolResponse as SharedToolResponse,
    type UpdateDynamicVariablesToolParams as UpdateDynamicVariablesToolParams,
    type VisionToolParams as VisionToolParams,
    type SharedToolResponsesDefaultFlatPagination as SharedToolResponsesDefaultFlatPagination,
    type ToolListParams as ToolListParams,
    type ToolCreateParams as ToolCreateParams,
    type ToolUpdateParams as ToolUpdateParams,
  };

  export { Anthropic as Anthropic };

  export { Knowledge as Knowledge };

  export { Typesafe as Typesafe };

  export { Memory as Memory };

  export {
    Avatars as Avatars,
    type Avatar as Avatar,
    type AvatarID as AvatarID,
    type AvatarResponse as AvatarResponse,
    type AvatarType as AvatarType,
    type AvatarsDefaultFlatPagination as AvatarsDefaultFlatPagination,
    type AvatarListParams as AvatarListParams,
    type AvatarCreateParams as AvatarCreateParams,
    type AvatarUpdateParams as AvatarUpdateParams,
  };

  export { Tests as Tests };

  export {
    Sandboxes as Sandboxes,
    type GPUSpec as GPUSpec,
    type ImageSpec as ImageSpec,
    type LogStream as LogStream,
    type ReadinessProbe as ReadinessProbe,
    type Sandbox as Sandbox,
    type SandboxRespData as SandboxRespData,
    type SandboxState as SandboxState,
    type SandboxRetrieveLogsResponse as SandboxRetrieveLogsResponse,
    type SandboxRetrieveMetricsResponse as SandboxRetrieveMetricsResponse,
    type SandboxesDefaultFlatPagination as SandboxesDefaultFlatPagination,
    type SandboxListParams as SandboxListParams,
    type SandboxCreateParams as SandboxCreateParams,
    type SandboxUpdateParams as SandboxUpdateParams,
    type SandboxRetrieveLogsParams as SandboxRetrieveLogsParams,
    type SandboxRetrieveMetricsParams as SandboxRetrieveMetricsParams,
    type SandboxTerminateParams as SandboxTerminateParams,
    type SandboxRetrieveWaitParams as SandboxRetrieveWaitParams,
  };
}
