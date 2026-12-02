// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import * as OpenAIChatAPI from './chat';
import * as ChatAPI from '../chat';
import { APIPromise } from '../../../core/api-promise';
import { RequestOptions } from '../../../internal/request-options';

export class Chat extends APIResource {
  /**
   * Chat with a language model. This endpoint is consistent with the
   * [OpenAI Chat Completions API](https://platform.openai.com/docs/api-reference/chat)
   * and may be used with the OpenAI JS or Python SDK by setting the base URL to
   * `https://api.telnyx.com/v2/ai/openai`.
   *
   * @example
   * ```ts
   * const response =
   *   await client.ai.openai.chat.createCompletion({
   *     messages: [
   *       {
   *         role: 'system',
   *         content: 'You are a friendly chatbot.',
   *       },
   *       { role: 'user', content: 'Hello, world!' },
   *     ],
   *   });
   * ```
   */
  createCompletion(
    body: ChatCreateCompletionParams,
    options?: RequestOptions,
  ): APIPromise<ChatCreateCompletionResponse> {
    return this._client.post('/ai/openai/chat/completions', { body, ...options });
  }
}

export interface FunctionDefinition {
  name: string;

  description?: string;

  parameters?: { [key: string]: unknown };
}

export type ChatCreateCompletionResponse = { [key: string]: unknown };

export interface ChatCreateCompletionParams {
  /**
   * A list of the previous chat messages for context.
   */
  messages: Array<ChatCreateCompletionParams.Message>;

  /**
   * If you are using an external inference provider like xAI or OpenAI, this field
   * allows you to pass along a reference to your API key. After creating an
   * [integration secret](https://developers.telnyx.com/api-reference/integration-secrets/create-a-secret)
   * for you API key, pass the secret's `identifier` in this field.
   */
  api_key_ref?: string;

  /**
   * This is used with `use_beam_search` to determine how many candidate beams to
   * explore.
   */
  best_of?: number;

  /**
   * This is used with `use_beam_search`. If `true`, generation stops as soon as
   * there are `best_of` complete candidates; if `false`, a heuristic is applied and
   * the generation stops when is it very unlikely to find better candidates.
   */
  early_stopping?: boolean;

  /**
   * Whether to enable the thinking/reasoning phase for models that support it (e.g.,
   * QwQ, Qwen3). When set to false, the model will skip the internal reasoning step
   * and respond directly, which can reduce latency. Defaults to true.
   */
  enable_thinking?: boolean;

  /**
   * Higher values will penalize the model from repeating the same output tokens.
   */
  frequency_penalty?: number;

  /**
   * This is used with `use_beam_search` to prefer shorter or longer completions.
   */
  length_penalty?: number;

  /**
   * Whether to return log probabilities of the output tokens or not. If true,
   * returns the log probabilities of each output token returned in the `content` of
   * `message`.
   */
  logprobs?: boolean;

  /**
   * Maximum number of completion (output) tokens, including reasoning and answer
   * tokens combined. An omitted or null limit defaults to 8192 unless the model is
   * excluded from that default; excluded models leave the limit to the serving
   * engine. Explicit values and applied defaults are clamped to the model's
   * max_completion_tokens metadata when that ceiling is set (see GET
   * /v2/ai/openai/models). An omitted limit on an excluded model remains unset even
   * when metadata declares a ceiling. Input and output together must fit the model's
   * context window. Set an explicit limit when a bounded generation budget is
   * required. For example, omitted or null limits default to 8192 for
   * `zai-org/GLM-5.3` and `zai-org/GLM-5.3-Flash`. Hosted exclusions include
   * `moonshotai/Kimi-K3`, `moonshotai/Kimi-K2.6`, `moonshotai/Kimi-K2.5`,
   * `zai-org/GLM-5.2`, `zai-org/GLM-5.1-FP8`, `MiniMaxAI/MiniMax-M3-MXFP8`,
   * `MiniMaxAI/MiniMax-M2.7`, `Qwen/Qwen3.8-27B`, `Qwen/Qwen3-235B-A22B`,
   * `meta-llama/Llama-3.3-70B-Instruct`, `meta-llama/Meta-Llama-3.1-70B-Instruct`,
   * `meta-llama/Meta-Llama-3.1-8B-Instruct` and `google/gemma-2b-it`. Legacy
   * external and fine-tuned model IDs can also bypass the default; model discovery
   * reports completion ceilings, not whether this default applies. Set an explicit
   * limit for predictable behavior across models.
   */
  max_tokens?: number | null;

  /**
   * This is an alternative to `top_p` that
   * [many prefer](https://github.com/huggingface/transformers/issues/27670). Must be
   * in [0, 1].
   */
  min_p?: number;

  /**
   * How strictly `region` is applied. `preferred` (the default when `region` is set)
   * tries that region first and falls back to another when the model cannot be
   * served there, so a request that would have succeeded still succeeds. `strict`
   * pins the request: it is served from that region or it fails with a 422, never
   * redirected to another region. Requires `region`.
   */
  mode?: 'preferred' | 'strict';

  /**
   * The language model to chat with.
   */
  model?: string;

  /**
   * This will return multiple choices for you instead of a single chat completion.
   */
  n?: number;

  /**
   * Higher values will penalize the model from repeating the same output tokens.
   */
  presence_penalty?: number;

  /**
   * Controls the reasoning effort for models that support it. When set, the model
   * spends more or less compute on internal reasoning before generating its
   * response. Supported values: none, minimal, low, medium, high, xhigh, max. Not
   * all models support all values; each model's accepted set is returned as
   * `supported_reasoning_efforts` in the model list. An unsupported value is
   * rejected with a 400 error naming the value and the supported set. When omitted,
   * reasoning models use their default effort level. On the Responses API the same
   * control is `reasoning.effort`.
   */
  reasoning_effort?: 'none' | 'minimal' | 'low' | 'medium' | 'high' | 'xhigh' | 'max';

  /**
   * Optional data-residency region the request should be served from, using the same
   * vocabulary as your account's Data Locality setting. Behavior depends on `mode`.
   * Supported for Telnyx-hosted models only: a request routed to an external
   * provider never passes through Telnyx model routing, so a region cannot be
   * enforced for it. Omit for today's latency-based routing.
   */
  region?: 'USA' | 'EU' | 'AUS' | 'UAE';

  /**
   * Controls the format of the model output. `json_object` guarantees valid JSON
   * output without defining a schema; `json_schema` constrains the output to the
   * JSON schema you supply via the `json_schema` property and is the supported way
   * to get guaranteed structured output on Telnyx-hosted models.
   */
  response_format?:
    | ChatCreateCompletionParams.ResponseFormatText
    | ChatCreateCompletionParams.ResponseFormatJsonObject
    | ChatCreateCompletionParams.ResponseFormatJsonSchemaParam;

  /**
   * If specified, the system will make a best effort to sample deterministically,
   * such that repeated requests with the same `seed` and parameters should return
   * the same result.
   */
  seed?: number;

  /**
   * The service tier to use for this request. Supported values vary by model; use
   * `GET /v2/ai/openai/models` and inspect the model's `service_tiers` field. If
   * omitted, Telnyx-hosted models use `default`.
   */
  service_tier?: string;

  /**
   * Up to 4 sequences where the API will stop generating further tokens. The
   * returned text will not contain the stop sequence.
   */
  stop?: string | Array<string>;

  /**
   * Whether or not to stream data-only server-sent events as they become available.
   */
  stream?: boolean;

  /**
   * Adjusts the "creativity" of the model. Lower values make the model more
   * deterministic and repetitive, while higher values make the model more random and
   * creative.
   */
  temperature?: number;

  tool_choice?: 'none' | 'auto' | 'required';

  /**
   * The `function` tool type follows the same schema as the
   * [OpenAI Chat Completions API](https://platform.openai.com/docs/api-reference/chat).
   * The `retrieval` tool type is unique to Telnyx. You may pass a list of
   * [embedded storage buckets](https://developers.telnyx.com/api-reference/embeddings/embed-documents)
   * for retrieval-augmented generation.
   */
  tools?: Array<ChatCreateCompletionParams.Function | ChatCreateCompletionParams.Retrieval>;

  /**
   * This is used with `logprobs`. An integer between 0 and 20 specifying the number
   * of most likely tokens to return at each token position, each with an associated
   * log probability.
   */
  top_logprobs?: number;

  /**
   * An alternative or complement to `temperature`. This adjusts how many of the top
   * possibilities to consider.
   */
  top_p?: number;

  /**
   * Setting this to `true` will allow the model to
   * [explore more completion options](https://huggingface.co/blog/how-to-generate#beam-search).
   * This is not supported by OpenAI.
   */
  use_beam_search?: boolean;
}

export namespace ChatCreateCompletionParams {
  export interface Message {
    content: string | Array<Message.TextAndImageArray>;

    role: 'system' | 'user' | 'assistant' | 'tool';
  }

  export namespace Message {
    export interface TextAndImageArray {
      type: 'text' | 'image_url';

      image_url?: string;

      text?: string;
    }
  }

  /**
   * Plain text output.
   */
  export interface ResponseFormatText {
    type: 'text';
  }

  /**
   * JSON mode: the model output is valid JSON, without a schema.
   */
  export interface ResponseFormatJsonObject {
    type: 'json_object';
  }

  /**
   * Structured output: the model output is constrained to the JSON schema supplied
   * in `json_schema`.
   */
  export interface ResponseFormatJsonSchemaParam {
    /**
     * The JSON schema configuration, required when `type` is `json_schema`. Matches
     * the
     * [OpenAI structured outputs](https://platform.openai.com/docs/guides/structured-outputs)
     * `json_schema` response format.
     */
    json_schema: ResponseFormatJsonSchemaParam.JsonSchema;

    type: 'json_schema';
  }

  export namespace ResponseFormatJsonSchemaParam {
    /**
     * The JSON schema configuration, required when `type` is `json_schema`. Matches
     * the
     * [OpenAI structured outputs](https://platform.openai.com/docs/guides/structured-outputs)
     * `json_schema` response format.
     */
    export interface JsonSchema {
      /**
       * The name of the response format. Used for clarity only.
       */
      name: string;

      /**
       * A description of what the response format is for, typically used to guide the
       * model.
       */
      description?: string;

      /**
       * The JSON schema the model output must conform to. A valid
       * [JSON Schema](https://json-schema.org) object, e.g. a Pydantic
       * `model_json_schema()` export.
       */
      schema?: { [key: string]: unknown };

      /**
       * Enables strict schema adherence when supported by the model. If the generated
       * output does not match the provided schema, the request fails instead of
       * returning non-conformant output.
       */
      strict?: boolean;
    }
  }

  export interface Function {
    function: OpenAIChatAPI.FunctionDefinition;

    type: 'function';
  }

  export interface Retrieval {
    retrieval: ChatAPI.BucketIDs;

    type: 'retrieval';
  }
}

export declare namespace Chat {
  export {
    type FunctionDefinition as FunctionDefinition,
    type ChatCreateCompletionResponse as ChatCreateCompletionResponse,
    type ChatCreateCompletionParams as ChatCreateCompletionParams,
  };
}
