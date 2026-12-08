// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as SpeechToTextAPI from './speech-to-text';
import { APIPromise } from '../../core/api-promise';
import { type Uploadable } from '../../core/uploads';
import { buildHeaders } from '../../internal/headers';
import { RequestOptions } from '../../internal/request-options';

export class SpeechToText extends APIResource {
  /**
   * Retrieve the canonical list of supported speech-to-text providers, models,
   * accepted language codes, and the service types each model supports.
   *
   * Service types:
   *
   * - `streaming` — standalone WebSocket transcription via
   *   `/speech-to-text/transcription`.
   * - `file_based` — file-based transcription via `/ai/audio/transcriptions`.
   * - `in_call` — live call transcription via Call Control `transcription_start`.
   * - `ai_assistant` — STT configured on a Call Control AI Assistant via
   *   voice-assistant `TranscriptionConfig` (covers both live-streaming and
   *   non-streaming/batch models).
   *
   * Use this endpoint to discover which (provider, model) combinations are available
   * for the surface you need, and which language codes each accepts. `auto` in a
   * `languages` array indicates the provider performs language detection.
   *
   * The list also includes the
   * [community STT engines](/docs/voice/stt/community-engines) your organization can
   * use: your own engines, including drafts, and every engine another organization
   * has published. They are marked `community: true`, with one entry per model:
   * `provider` is the engine's name and `model` is `<engine>/<model>`. Community
   * engines are offered on `streaming`, `in_call` and `ai_assistant`, not
   * `file_based`.
   */
  listProviders(
    query: SpeechToTextListProvidersParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<SpeechToTextListProvidersResponse> {
    return this._client.get('/speech-to-text/providers', {
      query,
      defaultBaseURL: 'https://api.telnyx.com/v2',
      ...options,
    });
  }

  /**
   * Open a WebSocket connection to stream audio and receive transcriptions in
   * real-time. Authentication is provided via the standard
   * `Authorization: Bearer <API_KEY>` header.
   *
   * Supported engines: `Azure`, `Deepgram`, `Google`, `Telnyx`, `xAI`,
   * `Speechmatics`, `Soniox`, `Parakeet`, `Humain`, `Reson8`, `Cohere`, `FishAudio`.
   *
   * **Connection flow:**
   *
   * 1. Open WebSocket with query parameters specifying engine, input format, and
   *    language.
   * 2. Send binary audio frames (mp3, wav, linear16, linear32, mulaw, or alaw
   *    format, per `input_format`).
   * 3. Receive JSON transcript frames with `transcript`, `is_final`, and
   *    `confidence` fields.
   * 4. Close connection when done.
   */
  retrieveTranscription(
    query: SpeechToTextRetrieveTranscriptionParams,
    options?: RequestOptions,
  ): APIPromise<void> {
    return this._client.get('/speech-to-text/transcription', {
      query,
      defaultBaseURL: 'wss://api.telnyx.com/v2',
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }
}

/**
 * Service surface a model is available on. `ai_assistant` is the STT surface
 * configured via Call Control voice-assistant transcription; it covers both
 * live-streaming and non-streaming/batch models (matching the
 * `TranscriptionConfig.model` enum on `call-control` voice assistants).
 */
export type SttServiceType = 'streaming' | 'file_based' | 'in_call' | 'ai_assistant';

/**
 * Binary audio data in mp3, wav, linear16, linear32, mulaw, or alaw format, per
 * `input_format`.
 */
export type TranscribeClientEvent = Uploadable;

/**
 * Union of all server-to-client WebSocket events for STT streaming.
 */
export type TranscribeServerEvent =
  | TranscribeServerEvent.TranscriptFrame
  | TranscribeServerEvent.SttErrorFrame;

export namespace TranscribeServerEvent {
  /**
   * Server-to-client frame containing a transcription result.
   */
  export interface TranscriptFrame {
    /**
     * The transcribed text from the audio.
     */
    transcript: string;

    /**
     * Frame type identifier.
     */
    type: 'transcript';

    /**
     * Confidence score of the transcription, ranging from 0 to 1. `cohere/ar-stt`
     * frames return `null` here rather than omitting the field.
     */
    confidence?: number | null;

    /**
     * Whether this is a final transcription result. When `false`, this is an interim
     * result that may be refined.
     */
    is_final?: boolean;
  }

  /**
   * Server-to-client frame indicating an error during transcription. The connection
   * may be closed shortly after.
   */
  export interface SttErrorFrame {
    /**
     * Error message describing what went wrong.
     */
    error: string;

    /**
     * Frame type identifier.
     */
    type: 'error';
  }
}

/**
 * List of supported STT providers and models.
 */
export interface SpeechToTextListProvidersResponse {
  data: Array<SpeechToTextListProvidersResponse.Data>;

  meta: SpeechToTextListProvidersResponse.Meta;
}

export namespace SpeechToTextListProvidersResponse {
  /**
   * A (provider, model) tuple along with the service surfaces it supports. Each
   * entry in `service_types` describes one surface and the languages accepted on it.
   */
  export interface Data {
    /**
     * Whether this entry is a community STT engine (`true`), registered by a Telnyx
     * customer, rather than a built-in provider (`false`). Your organization's own
     * engines are listed in every status they can be used in, drafts included.
     */
    community: boolean;

    /**
     * Whether this model runs on Telnyx-hosted infrastructure (`true`) or is provided
     * by a third-party vendor or a community engine (`false`).
     */
    hosted: boolean;

    /**
     * Provider-scoped model name, `<provider>/<model>`. For a community engine,
     * `<engine>/<model>`.
     */
    model: string;

    /**
     * STT provider name: a built-in provider, or a community engine's registered name.
     */
    provider: string;

    /**
     * Service surfaces this (provider, model) supports. When the request filters by
     * `service_type`, only the matching nested entry is returned for each matching
     * model.
     */
    service_types: Array<Data.ServiceType>;
  }

  export namespace Data {
    /**
     * A supported service surface for a given (provider, model), along with the
     * language codes accepted on that surface. Language support can differ per surface
     * — for example, a model may accept a narrower language set for streaming than for
     * file transcription.
     */
    export interface ServiceType {
      /**
       * Languages accepted on this service surface, in the provider's native code
       * format. `auto` indicates the provider performs language detection. For a
       * community engine's model that lists no languages, the array is empty: the engine
       * accepts any language code.
       */
      languages: Array<string>;

      /**
       * Service surface a model is available on. `ai_assistant` is the STT surface
       * configured via Call Control voice-assistant transcription; it covers both
       * live-streaming and non-streaming/batch models (matching the
       * `TranscriptionConfig.model` enum on `call-control` voice assistants).
       */
      type: SpeechToTextAPI.SttServiceType;
    }
  }

  export interface Meta {
    /**
     * Total number of entries returned.
     */
    total: number;
  }
}

export interface SpeechToTextListProvidersParams {
  /**
   * Filter to entries for a specific STT provider: a built-in provider, or the name
   * of a community STT engine your organization can use. The built-in values mirror
   * the providers advertised across the speech-to-text spec (including `google` and
   * `telnyx`, which are accepted as WebSocket transcription engines). A provider
   * that has no models currently registered for any service type, or a name that
   * matches no engine you can use, returns an empty `data` array rather than an
   * error.
   */
  provider?:
    | 'deepgram'
    | 'speechmatics'
    | 'assemblyai'
    | 'xai'
    | 'soniox'
    | 'parakeet'
    | 'humain'
    | 'reson8'
    | 'fish'
    | 'cohere'
    | 'azure'
    | 'openai'
    | 'google'
    | 'telnyx'
    | (string & {});

  /**
   * Filter to entries that support the given service type. For backward
   * compatibility with the values that briefly shipped before the product-aligned
   * rename, the legacy aliases `file_transcription`, `in_call_transcription`, and
   * `ai_assistant_transcription` are silently accepted and normalized to
   * `file_based`, `in_call`, and `ai_assistant` respectively. The response always
   * emits the canonical (post-rename) values.
   */
  service_type?: SttServiceType;
}

export interface SpeechToTextRetrieveTranscriptionParams {
  /**
   * The format of input audio stream. Supported formats vary by engine and model;
   * `mulaw` and `alaw` are raw telephony encodings and need `sample_rate`. See
   * [Audio formats](https://developers.telnyx.com/docs/voice/stt/websocket-streaming/parameters/audio-formats).
   */
  input_format: 'mp3' | 'wav' | 'linear16' | 'linear32' | 'mulaw' | 'alaw';

  /**
   * The transcription engine to use for processing the audio stream.
   */
  transcription_engine:
    | 'Azure'
    | 'Deepgram'
    | 'Google'
    | 'Telnyx'
    | 'xAI'
    | 'Speechmatics'
    | 'Soniox'
    | 'Parakeet'
    | 'Humain'
    | 'Reson8'
    | 'Cohere'
    | 'FishAudio';

  /**
   * Silence duration (in milliseconds) that triggers end-of-speech detection. When
   * set, the engine uses this value to determine when a speaker has stopped talking.
   * Supported by `xAI`, `Deepgram`, `Google`, `Speechmatics`
   * (`speechmatics/standard` only; `speechmatics/linden-1` uses fixed service-side
   * voice activity detection and ignores it), and `Soniox`. `Soniox` accepts values
   * between 500 and 3000. Other engines may not support this parameter.
   */
  endpointing?: number;

  /**
   * Whether to receive interim transcription results.
   */
  interim_results?: boolean;

  /**
   * A key term to boost in the transcription. The engine will be more likely to
   * recognize this term. Can be specified multiple times for multiple terms.
   */
  keyterm?: string;

  /**
   * Comma-separated list of keywords to boost in the transcription. The engine will
   * prioritize recognition of these words.
   */
  keywords?: string;

  /**
   * The language spoken in the audio stream. For `cohere/ar-stt`, this must be `ar`
   * or `en` — unlike other engines, Cohere does not auto-detect the language, and
   * rejects unsupported values including `auto`; omitting it defaults to `ar`. For
   * `speechmatics/linden-1`, omitting it defaults to `en`; `auto`, `auto_beta`,
   * `multi`, or a language outside its supported list is rejected when the
   * connection is established. `speechmatics/linden-1` also accepts `en-US`,
   * `en-GB`, `en-AU`, `cmn-Hans`, and `cmn-Hant`, which select the spelling or
   * script variant (`en` alone uses the default spelling).
   */
  language?: string;

  /**
   * The specific model to use within the selected transcription engine.
   */
  model?:
    | 'fast'
    | 'deepgram/nova-2'
    | 'deepgram/nova-3'
    | 'latest_long'
    | 'latest_short'
    | 'command_and_search'
    | 'phone_call'
    | 'video'
    | 'default'
    | 'medical_conversation'
    | 'medical_dictation'
    | 'openai/whisper-tiny'
    | 'openai/whisper-large-v3-turbo'
    | 'xai/grok-stt'
    | 'speechmatics/standard'
    | 'speechmatics/linden-1'
    | 'soniox/stt-rt-v4'
    | 'soniox/stt-rt-v6'
    | 'nvidia/parakeet-v3'
    | 'omi-health/omi-med-stt-v1'
    | 'humain/realtime'
    | 'reson8/turns'
    | 'fish/transcribe-stream-2'
    | 'cohere/ar-stt';

  /**
   * Enable redaction of sensitive information (e.g., PCI data, SSN) from
   * transcription results. Supported values depend on the transcription engine.
   */
  redact?: string;

  /**
   * Audio sample rate in Hz. Required when `input_format` is a raw encoding
   * (`linear16`, `linear32`) — those formats carry no header metadata. Ignored for
   * container formats (`mp3`, `wav`), which self-describe their rate.
   * `speechmatics/linden-1` accepts only `16000`.
   */
  sample_rate?: number;
}

export declare namespace SpeechToText {
  export {
    type SttServiceType as SttServiceType,
    type TranscribeClientEvent as TranscribeClientEvent,
    type TranscribeServerEvent as TranscribeServerEvent,
    type SpeechToTextListProvidersResponse as SpeechToTextListProvidersResponse,
    type SpeechToTextListProvidersParams as SpeechToTextListProvidersParams,
    type SpeechToTextRetrieveTranscriptionParams as SpeechToTextRetrieveTranscriptionParams,
  };
}
