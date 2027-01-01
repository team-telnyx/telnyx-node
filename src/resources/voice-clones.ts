// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { DefaultFlatPagination, type DefaultFlatPaginationParams, PagePromise } from '../core/pagination';
import { type Uploadable } from '../core/uploads';
import { buildHeaders } from '../internal/headers';
import { RequestOptions } from '../internal/request-options';
import { multipartFormRequestOptions } from '../internal/uploads';
import { path } from '../internal/utils/path';

/**
 * Capture and manage voice identities as clones for use in text-to-speech synthesis.
 */
export class VoiceClones extends APIResource {
  /**
   * Returns a paginated list of voice clones belonging to the authenticated account.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const voiceCloneData of client.voiceClones.list()) {
   *   // ...
   * }
   * ```
   */
  list(
    query: VoiceCloneListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<VoiceCloneDataDefaultFlatPagination, VoiceCloneData> {
    return this._client.getAPIList('/voice_clones', DefaultFlatPagination<VoiceCloneData>, {
      query,
      ...options,
    });
  }

  /**
   * Creates a new voice clone by capturing the voice identity of an existing voice
   * design. The clone can then be used for text-to-speech synthesis.
   *
   * @example
   * ```ts
   * const voiceCloneResponse = await client.voiceClones.create({
   *   voice_clone_request: {
   *     gender: 'male',
   *     language: 'en',
   *     name: 'clone-narrator',
   *     voice_design_id: '550e8400-e29b-41d4-a716-446655440000',
   *     provider: 'telnyx',
   *   },
   * });
   * ```
   */
  create(params: VoiceCloneCreateParams, options?: RequestOptions): APIPromise<VoiceCloneResponse> {
    const { voice_clone_request } = params;
    return this._client.post('/voice_clones', { body: voice_clone_request, ...options });
  }

  /**
   * Creates a new voice clone by uploading an audio file directly. Supported
   * formats: WAV, MP3, FLAC, OGG, M4A. Maximum file size: 20MB. Reference audio is
   * trimmed per model: Qwen3TTS, Bayan, and Resemble use the first 10 seconds, Ultra
   * uses up to 60 seconds, and Minimax accepts 10 seconds to 5 minutes. Ultra clones
   * return `202` with status `pending`; all other models return `201` with status
   * `active`. Bayan clones require `ref_text` (the exact transcript of the reference
   * audio) and support `ar` (default) and `en` only. Resemble clones
   * (`provider: resemble`) take `model_id` `Pro`, `Turbo`, or `Urdu`.
   *
   * @example
   * ```ts
   * const voiceCloneResponse =
   *   await client.voiceClones.createFromUpload({
   *     voice_clone_upload_request: {
   *       audio_file: fs.createReadStream('path/to/file'),
   *       gender: 'male',
   *       language: 'en',
   *       name: 'My cloned voice',
   *       provider: 'telnyx',
   *     },
   *   });
   * ```
   */
  createFromUpload(
    params: VoiceCloneCreateFromUploadParams,
    options?: RequestOptions,
  ): APIPromise<VoiceCloneResponse> {
    const { voice_clone_upload_request } = params;
    return this._client.post(
      '/voice_clones/from_upload',
      multipartFormRequestOptions({ body: voice_clone_upload_request, ...options }, this._client),
    );
  }

  /**
   * Permanently deletes a voice clone. This action cannot be undone.
   *
   * @example
   * ```ts
   * await client.voiceClones.delete(
   *   '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   * );
   * ```
   */
  delete(id: string, options?: RequestOptions): APIPromise<void> {
    return this._client.delete(path`/voice_clones/${id}`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Updates the name, language, or gender of a voice clone.
   *
   * @example
   * ```ts
   * const voiceCloneResponse = await client.voiceClones.update(
   *   '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *   { name: 'updated-clone' },
   * );
   * ```
   */
  update(id: string, body: VoiceCloneUpdateParams, options?: RequestOptions): APIPromise<VoiceCloneResponse> {
    return this._client.patch(path`/voice_clones/${id}`, { body, ...options });
  }

  /**
   * Downloads the WAV audio sample that was used to create the voice clone.
   *
   * @example
   * ```ts
   * const response = await client.voiceClones.downloadSample(
   *   '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   * );
   *
   * const content = await response.blob();
   * console.log(content);
   * ```
   */
  downloadSample(id: string, options?: RequestOptions): APIPromise<Response> {
    return this._client.get(path`/voice_clones/${id}/sample`, {
      ...options,
      headers: buildHeaders([{ Accept: 'audio/wav' }, options?.headers]),
      __binaryResponse: true,
    });
  }

  /**
   * Clones a stored voice sample with any provider and model. The sample is cut per
   * model: 10 seconds, cut at a pause for Qwen3TTS, Bayan, and Resemble; up to 60
   * seconds for Ultra; as is for Minimax. For models that use a transcript
   * (Qwen3TTS, Bayan), `ref_text` is transcribed from that exact cut unless given.
   * Automatic transcription is available only in US data locality; elsewhere, Bayan
   * clones require `ref_text`. Preview the cut and its transcript with
   * `GET /voice_samples/{id}/reference`. Ultra clones return `202` with status
   * `pending`; all other models return `201` with status `active`.
   *
   * @example
   * ```ts
   * const voiceCloneResponse =
   *   await client.voiceClones.fromSample({
   *     name: 'Narrator (Qwen3TTS)',
   *     voice_sample_id: '7a1c2e4b-5d6f-4a8b-9c0d-1e2f3a4b5c6d',
   *     gender: 'female',
   *     model_id: 'Qwen3TTS',
   *     provider: 'telnyx',
   *   });
   * ```
   */
  fromSample(body: VoiceCloneFromSampleParams, options?: RequestOptions): APIPromise<VoiceCloneResponse> {
    return this._client.post('/voice_clones/from_sample', { body, ...options });
  }
}

export type VoiceCloneDataDefaultFlatPagination = DefaultFlatPagination<VoiceCloneData>;

/**
 * A voice clone object.
 */
export interface VoiceCloneData {
  /**
   * Unique identifier for the voice clone.
   */
  id?: string;

  /**
   * Timestamp when the voice clone was created.
   */
  created_at?: string;

  /**
   * Gender of the voice clone.
   */
  gender?: 'male' | 'female' | 'neutral' | null;

  /**
   * Voice style description. If not explicitly set on upload, falls back to the
   * source design's prompt text.
   */
  label?: string | null;

  /**
   * Language code of the voice clone (ISO 639-1, or the Resemble catalogue code such
   * as `en-US`).
   */
  language?: string | null;

  /**
   * TTS model identifier for the voice clone.
   */
  model_id?: 'Qwen3TTS' | 'Ultra' | 'Bayan' | 'speech-2.8-turbo' | 'Pro' | 'Turbo' | 'Urdu';

  /**
   * Name of the voice clone.
   */
  name?: string;

  /**
   * Voice synthesis provider used for this clone.
   */
  provider?: 'telnyx' | 'minimax' | 'resemble';

  /**
   * List of TTS model identifiers supported by this clone's provider.
   */
  provider_supported_models?: Array<string>;

  /**
   * Provider-specific voice identifier used for TTS synthesis. May differ from the
   * clone UUID depending on the provider and model.
   */
  provider_voice_id?: string | null;

  /**
   * Identifies the resource type.
   */
  record_type?: 'voice_clone';

  /**
   * UUID of the source voice design. `null` for clones created from an upload or a
   * voice sample.
   */
  source_voice_design_id?: string | null;

  /**
   * Version of the source voice design used. `null` for clones created from an
   * upload or a voice sample.
   */
  source_voice_design_version?: number | null;

  /**
   * Clone status. pending for Ultra clones while on-prem import is in progress,
   * active once ready, failed if verification timed out, expired if not kept alive.
   */
  status?: 'active' | 'pending' | 'failed' | 'expired';

  /**
   * Timestamp when the voice clone was last updated.
   */
  updated_at?: string;

  /**
   * UUID of the voice sample this clone was created from or backs, if any. Becomes
   * `null` when that voice sample is deleted.
   */
  voice_sample_id?: string | null;
}

/**
 * Response envelope for a single voice clone.
 */
export interface VoiceCloneResponse {
  /**
   * A voice clone object.
   */
  data?: VoiceCloneData;
}

/**
 * Pagination metadata returned with list responses.
 */
export interface VoiceDesignsPaginationMeta {
  /**
   * Current page number (1-based).
   */
  page_number?: number;

  /**
   * Number of results per page.
   */
  page_size?: number;

  /**
   * Total number of pages.
   */
  total_pages?: number;

  /**
   * Total number of results across all pages.
   */
  total_results?: number;
}

export interface VoiceCloneListParams extends DefaultFlatPaginationParams {
  /**
   * When `true`, only voice clones that `POST /voice_samples/from_clone` accepts:
   * uploaded clones with their own stored audio that do not back a voice sample yet.
   */
  'filter[importable]'?: boolean;

  /**
   * Filter by TTS model. Case-insensitive.
   */
  'filter[model_id]'?: 'Qwen3TTS' | 'Ultra' | 'Bayan' | 'speech-2.8-turbo' | 'Pro' | 'Turbo' | 'Urdu';

  /**
   * Case-insensitive substring filter on the name field.
   */
  'filter[name]'?: string;

  /**
   * Filter by voice synthesis provider. Case-insensitive.
   */
  'filter[provider]'?: 'telnyx' | 'minimax' | 'resemble';

  /**
   * Only voice clones created from, or turned into, this voice sample. A malformed
   * ID returns an empty list.
   */
  'filter[voice_sample_id]'?: string;

  /**
   * Sort order. Prefix with `-` for descending. Defaults to `-created_at`.
   */
  sort?: 'name' | '-name' | 'created_at' | '-created_at';
}

export interface VoiceCloneCreateParams {
  /**
   * Request body for creating a voice clone from an existing voice design.
   */
  voice_clone_request: VoiceCloneCreateParams.TelnyxDesignClone | VoiceCloneCreateParams.MinimaxDesignClone;
}

export namespace VoiceCloneCreateParams {
  /**
   * Create a voice clone from a voice design using the Telnyx provider.
   */
  export interface TelnyxDesignClone {
    /**
     * Gender of the voice clone.
     */
    gender: 'male' | 'female' | 'neutral';

    /**
     * ISO 639-1 language code for the clone. Supports the combined Telnyx language
     * set.
     */
    language: string;

    /**
     * Name for the voice clone.
     */
    name: string;

    /**
     * UUID of the source voice design to clone.
     */
    voice_design_id: string;

    /**
     * Voice synthesis provider. Defaults to `telnyx`.
     */
    provider?: 'telnyx' | 'minimax';
  }

  /**
   * Create a voice clone from a voice design using the Minimax provider.
   */
  export interface MinimaxDesignClone {
    /**
     * Gender of the voice clone.
     */
    gender: 'male' | 'female' | 'neutral';

    /**
     * ISO 639-1 language code for the clone. Supports the Minimax language set.
     */
    language: string;

    /**
     * Name for the voice clone.
     */
    name: string;

    /**
     * Voice synthesis provider. Must be `minimax`.
     */
    provider: 'telnyx' | 'minimax';

    /**
     * UUID of the source voice design to clone.
     */
    voice_design_id: string;
  }
}

export interface VoiceCloneCreateFromUploadParams {
  /**
   * Multipart form data for creating a voice clone from a direct audio upload.
   * Maximum file size: 20MB.
   */
  voice_clone_upload_request:
    | VoiceCloneCreateFromUploadParams.TelnyxQwen3TtsClone
    | VoiceCloneCreateFromUploadParams.TelnyxUltraClone
    | VoiceCloneCreateFromUploadParams.TelnyxBayanClone
    | VoiceCloneCreateFromUploadParams.MinimaxClone
    | VoiceCloneCreateFromUploadParams.ResembleClone;
}

export namespace VoiceCloneCreateFromUploadParams {
  /**
   * Upload-based voice clone using the Telnyx Qwen3TTS model (default).
   */
  export interface TelnyxQwen3TtsClone {
    /**
     * Audio file to clone the voice from. Supported formats: WAV, MP3, FLAC, OGG, M4A.
     * For best quality, provide 5–10 seconds of clear, uninterrupted speech. Maximum
     * size: 20MB.
     */
    audio_file: Uploadable;

    /**
     * Gender of the voice clone.
     */
    gender: 'male' | 'female' | 'neutral';

    /**
     * ISO 639-1 language code from the Qwen language set.
     */
    language: string;

    /**
     * Name for the voice clone.
     */
    name: string;

    /**
     * Voice synthesis provider. Must be `telnyx`.
     */
    provider: 'telnyx' | 'minimax';

    /**
     * Optional custom label describing the voice style.
     */
    label?: string;

    /**
     * TTS model identifier. Nullable/omittable — defaults to Qwen3TTS.
     */
    model_id?: 'Qwen3TTS' | null;

    /**
     * Optional transcript of the audio file. Providing this improves clone quality.
     */
    ref_text?: string;
  }

  /**
   * Upload-based voice clone using the Telnyx Ultra model.
   */
  export interface TelnyxUltraClone {
    /**
     * Audio file to clone the voice from. Supported formats: WAV, MP3, FLAC, OGG, M4A.
     * For best quality, provide up to 60 seconds of clear, uninterrupted speech.
     * Maximum size: 20MB.
     */
    audio_file: Uploadable;

    /**
     * Gender of the voice clone.
     */
    gender: 'male' | 'female' | 'neutral';

    /**
     * ISO 639-1 language code from the Ultra language set (42 languages).
     */
    language: string;

    /**
     * TTS model identifier. Must be `Ultra`.
     */
    model_id: 'Ultra';

    /**
     * Name for the voice clone.
     */
    name: string;

    /**
     * Voice synthesis provider. Must be `telnyx`.
     */
    provider: 'telnyx' | 'minimax';

    /**
     * Optional custom label describing the voice style.
     */
    label?: string;

    /**
     * Optional transcript of the audio file. Providing this improves clone quality.
     */
    ref_text?: string;
  }

  /**
   * Upload-based voice clone using the Telnyx Bayan model (Arabic and English). The
   * clone is `active` on creation. Use it as voice `Telnyx.Bayan.<clone_id>`.
   */
  export interface TelnyxBayanClone {
    /**
     * Audio file to clone the voice from. Supported formats: WAV, MP3, FLAC, OGG, M4A.
     * Converted to 24 kHz mono WAV and trimmed to the first 10 seconds. For best
     * quality, provide about 10 seconds of clean, single-speaker speech. Maximum size:
     * 20MB.
     */
    audio_file: Uploadable;

    /**
     * Gender of the voice clone.
     */
    gender: 'male' | 'female' | 'neutral';

    /**
     * TTS model identifier. Must be `Bayan`.
     */
    model_id: 'Bayan';

    /**
     * Name for the voice clone.
     */
    name: string;

    /**
     * Exact transcript of the reference audio. Required for Bayan: a missing, empty,
     * or whitespace-only value returns `422` with `source.pointer` `/ref_text`. An
     * inaccurate transcript can make synthesis with the clone truncated or garbled.
     * Record a known script of about 10 seconds and pass it verbatim.
     */
    ref_text: string;

    /**
     * Optional custom label describing the voice style.
     */
    label?: string;

    /**
     * Language of the reference audio: `ar` (Arabic) or `en` (English). Defaults to
     * `ar`. Other values return `422`.
     */
    language?: 'ar' | 'en';

    /**
     * Voice synthesis provider. Defaults to `telnyx`.
     */
    provider?: 'telnyx';
  }

  /**
   * Upload-based voice clone using the Minimax provider.
   */
  export interface MinimaxClone {
    /**
     * Audio file to clone the voice from. Supported formats: WAV, MP3, FLAC, OGG, M4A.
     * For best quality, provide 5–10 seconds of clear, uninterrupted speech. Maximum
     * size: 20MB.
     */
    audio_file: Uploadable;

    /**
     * Gender of the voice clone.
     */
    gender: 'male' | 'female' | 'neutral';

    /**
     * ISO 639-1 language code from the Minimax language set.
     */
    language: string;

    /**
     * Name for the voice clone.
     */
    name: string;

    /**
     * Voice synthesis provider. Must be `minimax`.
     */
    provider: 'telnyx' | 'minimax';

    /**
     * Optional custom label describing the voice style.
     */
    label?: string;

    /**
     * TTS model identifier. Nullable — defaults to speech-2.8-turbo.
     */
    model_id?: 'speech-2.8-turbo' | null;

    /**
     * Optional transcript of the audio file. Providing this improves clone quality.
     */
    ref_text?: string;
  }

  /**
   * Upload-based voice clone using the Resemble provider. The clone is `active` on
   * creation. Use it as voice `Resemble.<model_id>.<clone_id>`.
   */
  export interface ResembleClone {
    /**
     * Audio file to clone the voice from. Supported formats: WAV, MP3, FLAC, OGG, M4A.
     * Converted to WAV and trimmed to the first 10 seconds. For best quality, provide
     * about 10 seconds of clean, single-speaker speech. Maximum size: 20MB.
     */
    audio_file: Uploadable;

    /**
     * Gender of the voice clone.
     */
    gender: 'male' | 'female' | 'neutral';

    /**
     * Resemble model: `Pro`, `Turbo` (English only), or `Urdu`. A clone works only
     * with this model.
     */
    model_id: 'Pro' | 'Turbo' | 'Urdu';

    /**
     * Name for the voice clone.
     */
    name: string;

    /**
     * Voice synthesis provider. Must be `resemble`.
     */
    provider: 'resemble';

    /**
     * Optional custom label describing the voice style.
     */
    label?: string;

    /**
     * Language of the reference audio, matched case-insensitively. Pro: required, one
     * of `ar`, `da`, `de`, `el`, `en-US`, `es`, `fi`, `fr-fr`, `he`, `hi`, `it`, `ja`,
     * `ko`, `ms`, `nl`, `no`, `pl`, `pt`, `ru`, `sv`, `sw`, `tr`, `zh`. Turbo: `en` or
     * `en-US` (default `en-US`). Urdu: `ur` (default). Other values return `422`.
     */
    language?:
      | 'ar'
      | 'da'
      | 'de'
      | 'el'
      | 'en'
      | 'en-US'
      | 'es'
      | 'fi'
      | 'fr-fr'
      | 'he'
      | 'hi'
      | 'it'
      | 'ja'
      | 'ko'
      | 'ms'
      | 'nl'
      | 'no'
      | 'pl'
      | 'pt'
      | 'ru'
      | 'sv'
      | 'sw'
      | 'tr'
      | 'ur'
      | 'zh';
  }
}

export interface VoiceCloneUpdateParams {
  /**
   * New name for the voice clone.
   */
  name: string;

  /**
   * Updated gender for the voice clone.
   */
  gender?: 'male' | 'female' | 'neutral';

  /**
   * Updated ISO 639-1 language code or `auto`.
   */
  language?: string;
}

export interface VoiceCloneFromSampleParams {
  /**
   * Name for the voice clone. Must not be blank and must be unique per organization
   * and provider.
   */
  name: string;

  /**
   * UUID of the voice sample to clone from.
   */
  voice_sample_id: string;

  /**
   * Gender of the voice clone.
   */
  gender?: 'male' | 'female' | 'neutral';

  /**
   * Optional custom label describing the voice style.
   */
  label?: string;

  /**
   * Clone language. Defaults to the voice sample's language, mapped to the model's
   * language code (for example `en` becomes `en-US` for Resemble `Pro`). A language
   * the model doesn't support returns `422`.
   */
  language?: string;

  /**
   * Model to clone with. Valid `provider` and `model_id` pairs: `telnyx` with
   * `Qwen3TTS`, `Ultra`, or `Bayan`; `minimax` with `speech-2.8-turbo`; `resemble`
   * with `Pro`, `Turbo`, or `Urdu`. Any other pair returns `422`. Defaults to
   * `Qwen3TTS` for `telnyx` or `speech-2.8-turbo` for `minimax`; required for
   * `resemble`.
   */
  model_id?: 'Qwen3TTS' | 'Ultra' | 'Bayan' | 'speech-2.8-turbo' | 'Pro' | 'Turbo' | 'Urdu';

  /**
   * Voice clone provider. Defaults to `telnyx`.
   */
  provider?: 'telnyx' | 'minimax' | 'resemble';

  /**
   * Exact transcript of this model's cut, overriding the automatic one. Preview the
   * cut and its transcript with `GET /voice_samples/{id}/reference`. When omitted,
   * the sample's own `ref_text` is used if the cut keeps the whole sample; otherwise
   * the cut is transcribed automatically, in US data locality only. Bayan needs a
   * transcript, so outside US data locality pass `ref_text` unless the sample's own
   * `ref_text` applies.
   */
  ref_text?: string;
}

export declare namespace VoiceClones {
  export {
    type VoiceCloneData as VoiceCloneData,
    type VoiceCloneResponse as VoiceCloneResponse,
    type VoiceDesignsPaginationMeta as VoiceDesignsPaginationMeta,
    type VoiceCloneDataDefaultFlatPagination as VoiceCloneDataDefaultFlatPagination,
    type VoiceCloneListParams as VoiceCloneListParams,
    type VoiceCloneCreateParams as VoiceCloneCreateParams,
    type VoiceCloneCreateFromUploadParams as VoiceCloneCreateFromUploadParams,
    type VoiceCloneUpdateParams as VoiceCloneUpdateParams,
    type VoiceCloneFromSampleParams as VoiceCloneFromSampleParams,
  };
}
