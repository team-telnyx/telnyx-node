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
 * Store reusable reference recordings and clone them with any voice clone provider and model.
 */
export class VoiceSamples extends APIResource {
  /**
   * Returns a paginated list of voice samples for the authenticated organization.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const voiceSampleData of client.voiceSamples.list()) {
   *   // ...
   * }
   * ```
   */
  list(
    query: VoiceSampleListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<VoiceSampleDataDefaultFlatPagination, VoiceSampleData> {
    return this._client.getAPIList('/voice_samples', DefaultFlatPagination<VoiceSampleData>, {
      query,
      ...options,
    });
  }

  /**
   * Stores a reference recording that can seed voice clones for any provider and
   * model. Supported formats: WAV, MP3, FLAC, OGG, M4A. Maximum file size: 20MB. The
   * audio is converted to 24 kHz mono WAV and trimmed to 60 seconds; each clone
   * derives its own cut from it.
   *
   * @example
   * ```ts
   * const voiceSampleResponse =
   *   await client.voiceSamples.create({
   *     audio_file: fs.createReadStream('path/to/file'),
   *     language: 'en',
   *     name: 'Narrator sample',
   *   });
   * ```
   */
  create(body: VoiceSampleCreateParams, options?: RequestOptions): APIPromise<VoiceSampleResponse> {
    return this._client.post(
      '/voice_samples',
      multipartFormRequestOptions({ body, ...options }, this._client),
    );
  }

  /**
   * Turns an existing uploaded voice clone's stored audio into a reusable voice
   * sample and links the clone to it. The audio is the clone's processed copy (often
   * 10 seconds), so the sample has `source: clone`.
   *
   * @example
   * ```ts
   * const voiceSampleResponse =
   *   await client.voiceSamples.fromClone({
   *     voice_clone_id: '660f9511-f3ac-52e5-b827-557766551111',
   *     language: 'en',
   *     name: 'Support agent sample',
   *   });
   * ```
   */
  fromClone(body: VoiceSampleFromCloneParams, options?: RequestOptions): APIPromise<VoiceSampleResponse> {
    return this._client.post('/voice_samples/from_clone', { body, ...options });
  }

  /**
   * Deletes the voice sample and its stored audio. Voice clones created from it keep
   * working; their `voice_sample_id` becomes `null`. If the audio cannot be deleted,
   * nothing is deleted and the request can be retried.
   *
   * @example
   * ```ts
   * await client.voiceSamples.delete(
   *   '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   * );
   * ```
   */
  delete(id: string, options?: RequestOptions): APIPromise<void> {
    return this._client.delete(path`/voice_samples/${id}`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Returns a single voice sample by ID.
   *
   * @example
   * ```ts
   * const voiceSampleResponse =
   *   await client.voiceSamples.retrieve(
   *     '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *   );
   * ```
   */
  retrieve(id: string, options?: RequestOptions): APIPromise<VoiceSampleResponse> {
    return this._client.get(path`/voice_samples/${id}`, options);
  }

  /**
   * Downloads the stored master recording (24 kHz mono WAV, at most 60 seconds).
   * With `model_id`, returns the exact cut a voice clone with that model would use
   * instead.
   *
   * @example
   * ```ts
   * const response = await client.voiceSamples.retrieveAudio(
   *   '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   * );
   *
   * const content = await response.blob();
   * console.log(content);
   * ```
   */
  retrieveAudio(
    id: string,
    query: VoiceSampleRetrieveAudioParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<Response> {
    return this._client.get(path`/voice_samples/${id}/audio`, {
      query,
      ...options,
      headers: buildHeaders([{ Accept: 'audio/wav' }, options?.headers]),
      __binaryResponse: true,
    });
  }

  /**
   * Returns the cut a voice clone with this model would use (listen to it with
   * `GET /voice_samples/{id}/audio`, passing the `provider` and `model_id` returned
   * here and the same `language`; without `model_id`, `/audio` returns the full
   * recording instead) and, for models that use a transcript (Qwen3TTS, Bayan), the
   * transcript of that cut. Listen, fix the text if needed, and pass it as
   * `ref_text` to `POST /voice_clones/from_sample`.
   *
   * @example
   * ```ts
   * const response =
   *   await client.voiceSamples.retrieveReference(
   *     '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *   );
   * ```
   */
  retrieveReference(
    id: string,
    query: VoiceSampleRetrieveReferenceParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<VoiceSampleRetrieveReferenceResponse> {
    return this._client.get(path`/voice_samples/${id}/reference`, { query, ...options });
  }
}

export type VoiceSampleDataDefaultFlatPagination = DefaultFlatPagination<VoiceSampleData>;

/**
 * A reusable reference recording for voice cloning.
 */
export interface VoiceSampleData {
  /**
   * Unique identifier for the voice sample.
   */
  id?: string;

  /**
   * Timestamp when the voice sample was created.
   */
  created_at?: string;

  /**
   * Duration of the stored audio in seconds (at most 60).
   */
  duration_s?: number;

  /**
   * ISO 639-1 language code of the voice sample.
   */
  language?: string;

  /**
   * Name of the voice sample.
   */
  name?: string;

  /**
   * Identifies the resource type.
   */
  record_type?: 'voice_sample';

  /**
   * User-supplied transcript of the full sample, if any.
   */
  ref_text?: string | null;

  /**
   * Stored audio size in bytes.
   */
  size?: number;

  /**
   * How the sample was created: `upload` for an uploaded recording, or `clone` when
   * rebuilt from a voice clone's stored copy (often only 10 seconds).
   */
  source?: 'upload' | 'clone';

  /**
   * Timestamp when the voice sample was last updated.
   */
  updated_at?: string;
}

/**
 * Response envelope for a single voice sample.
 */
export interface VoiceSampleResponse {
  /**
   * A reusable reference recording for voice cloning.
   */
  data?: VoiceSampleData;
}

/**
 * Response envelope for a voice sample reference preview.
 */
export interface VoiceSampleRetrieveReferenceResponse {
  /**
   * The exact reference audio and transcript a voice clone with this model would
   * use.
   */
  data?: VoiceSampleRetrieveReferenceResponse.Data;
}

export namespace VoiceSampleRetrieveReferenceResponse {
  /**
   * The exact reference audio and transcript a voice clone with this model would
   * use.
   */
  export interface Data {
    /**
     * Duration of the cut in seconds.
     */
    duration_s?: number;

    /**
     * Target model.
     */
    model_id?: string;

    /**
     * Provider of the target model.
     */
    provider?: string;

    /**
     * Identifies the resource type.
     */
    record_type?: 'voice_sample_reference';

    /**
     * Transcript the clone would use: the sample's own `ref_text` when the cut keeps
     * the whole sample, otherwise an automatic transcript of the cut. Empty for models
     * that do not use a transcript, or when automatic transcription is needed but
     * unavailable in this region.
     */
    ref_text?: string;

    /**
     * UUID of the voice sample.
     */
    voice_sample_id?: string;
  }
}

export interface VoiceSampleListParams extends DefaultFlatPaginationParams {
  /**
   * Case-insensitive substring filter on the name field.
   */
  'filter[name]'?: string;

  /**
   * Sort order. Prefix with `-` for descending. Defaults to `-created_at`.
   */
  sort?: 'name' | '-name' | 'created_at' | '-created_at';
}

export interface VoiceSampleCreateParams {
  /**
   * Reference audio file. Supported formats: WAV, MP3, FLAC, OGG, M4A. Maximum size:
   * 20MB. Trimmed to 60 seconds.
   */
  audio_file: Uploadable;

  /**
   * ISO 639-1 language spoken in the sample (for example `en` or `ar`). Must be
   * supported by at least one voice clone model. A regional code such as `en-US` is
   * stored as its base code (`en`); each voice clone maps it to its model's form.
   */
  language: string;

  /**
   * Name of the voice sample. Must not be blank and must be unique per organization.
   */
  name: string;

  /**
   * Optional exact transcript of the uploaded audio.
   */
  ref_text?: string;
}

export interface VoiceSampleFromCloneParams {
  /**
   * UUID of an uploaded voice clone of this organization.
   */
  voice_clone_id: string;

  /**
   * ISO 639-1 language of the audio. Defaults to the clone's language; required when
   * the clone's language is `auto` or unset.
   */
  language?: string;

  /**
   * Name of the voice sample. Must be unique per organization. Defaults to the
   * clone's name.
   */
  name?: string;

  /**
   * Optional exact transcript of the clone's stored audio.
   */
  ref_text?: string;
}

export interface VoiceSampleRetrieveAudioParams {
  /**
   * Clone language to check against the target model, as on
   * `POST /voice_clones/from_sample`. Defaults to the voice sample's language,
   * mapped to the model's language code. A language the model doesn't support
   * returns `422` with `source.pointer` `/language`. On `/audio`, ignored without
   * `model_id`.
   */
  language?: string;

  /**
   * Target voice clone model. Must match `provider`: `telnyx` with `Qwen3TTS`,
   * `Ultra`, or `Bayan`; `minimax` with `speech-2.8-turbo`; `resemble` with `Pro`,
   * `Turbo`, or `Urdu`. Any other pair returns `422`. On `/reference`, defaults to
   * `Qwen3TTS` for `telnyx` or `speech-2.8-turbo` for `minimax`. On `/audio`, omit
   * it to download the full stored recording.
   */
  model_id?: 'Qwen3TTS' | 'Ultra' | 'Bayan' | 'speech-2.8-turbo' | 'Pro' | 'Turbo' | 'Urdu';

  /**
   * Provider of the target model. Defaults to `telnyx`.
   */
  provider?: 'telnyx' | 'minimax' | 'resemble';
}

export interface VoiceSampleRetrieveReferenceParams {
  /**
   * Clone language to check against the target model, as on
   * `POST /voice_clones/from_sample`. Defaults to the voice sample's language,
   * mapped to the model's language code. A language the model doesn't support
   * returns `422` with `source.pointer` `/language`. On `/audio`, ignored without
   * `model_id`.
   */
  language?: string;

  /**
   * Target voice clone model. Must match `provider`: `telnyx` with `Qwen3TTS`,
   * `Ultra`, or `Bayan`; `minimax` with `speech-2.8-turbo`; `resemble` with `Pro`,
   * `Turbo`, or `Urdu`. Any other pair returns `422`. On `/reference`, defaults to
   * `Qwen3TTS` for `telnyx` or `speech-2.8-turbo` for `minimax`. On `/audio`, omit
   * it to download the full stored recording.
   */
  model_id?: 'Qwen3TTS' | 'Ultra' | 'Bayan' | 'speech-2.8-turbo' | 'Pro' | 'Turbo' | 'Urdu';

  /**
   * Provider of the target model. Defaults to `telnyx`.
   */
  provider?: 'telnyx' | 'minimax' | 'resemble';
}

export declare namespace VoiceSamples {
  export {
    type VoiceSampleData as VoiceSampleData,
    type VoiceSampleResponse as VoiceSampleResponse,
    type VoiceSampleRetrieveReferenceResponse as VoiceSampleRetrieveReferenceResponse,
    type VoiceSampleDataDefaultFlatPagination as VoiceSampleDataDefaultFlatPagination,
    type VoiceSampleListParams as VoiceSampleListParams,
    type VoiceSampleCreateParams as VoiceSampleCreateParams,
    type VoiceSampleFromCloneParams as VoiceSampleFromCloneParams,
    type VoiceSampleRetrieveAudioParams as VoiceSampleRetrieveAudioParams,
    type VoiceSampleRetrieveReferenceParams as VoiceSampleRetrieveReferenceParams,
  };
}
