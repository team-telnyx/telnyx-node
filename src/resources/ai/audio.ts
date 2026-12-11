// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as AudioAPI from './audio';
import { APIPromise } from '../../core/api-promise';
import { type Uploadable } from '../../core/uploads';
import { RequestOptions } from '../../internal/request-options';
import { multipartFormRequestOptions } from '../../internal/uploads';

export class Audio extends APIResource {
  /**
   * Transcribe speech to text. This endpoint is consistent with the
   * [OpenAI Transcription API](https://platform.openai.com/docs/api-reference/audio/createTranscription)
   * and may be used with the OpenAI JS or Python SDK.
   *
   * @example
   * ```ts
   * const response = await client.ai.audio.transcribe({
   *   model: 'distil-whisper/distil-large-v2',
   * });
   * ```
   */
  transcribe(body: AudioTranscribeParams, options?: RequestOptions): APIPromise<AudioTranscribeResponse> {
    return this._client.post(
      '/ai/audio/transcriptions',
      multipartFormRequestOptions({ body, ...options }, this._client),
    );
  }
}

/**
 * Word-level timing detail. Only present when using a `deepgram/*` model with
 * `model_config` options that enable word timestamps, `reson8/prerecorded`, or
 * `fish/transcribe-2-pro`.
 */
export interface AudioTranscriptionResponseWord {
  /**
   * End time of the word in seconds.
   */
  end: number;

  /**
   * Start time of the word in seconds.
   */
  start: number;

  /**
   * The transcribed word.
   */
  word: string;

  /**
   * Confidence score for the word (0.0 to 1.0).
   */
  confidence?: number;

  /**
   * The transcribed word with punctuation and capitalisation applied. Only present
   * when `punctuate` or `smart_format` is enabled via `model_config`.
   */
  punctuated_word?: string;

  /**
   * Speaker index. Only present when diarization is enabled via `model_config`.
   */
  speaker?: number;

  /**
   * Confidence score for the speaker assignment (0.0 to 1.0). Only present when
   * diarization is enabled via `model_config`.
   */
  speaker_confidence?: number;
}

/**
 * Response fields vary by model. `distil-whisper/distil-large-v2` returns `text`,
 * `duration`, and `segments` in `verbose_json` mode.
 * `openai/whisper-large-v3-turbo` returns `text` only. The `deepgram/*` models
 * return `text` and, depending on `model_config`, may include `words` with
 * per-word timestamps and speaker labels. The Parakeet models
 * (`nvidia/parakeet-v3`, `omi-health/omi-med-stt-v1`) return `text` only; with
 * `diarize`, in `verbose_json` mode, they also return `duration` and one segment
 * per speaker turn with `words` and speaker labels. `reson8/prerecorded` returns
 * `text` and, in `verbose_json` mode, `duration` and `segments` with `words`; with
 * `diarize`, one segment per speaker turn with speaker labels.
 * `fish/transcribe-2-pro` returns the same shape as `reson8/prerecorded`.
 */
export interface AudioTranscribeResponse {
  /**
   * The transcribed text for the audio file.
   */
  text: string;

  /**
   * The duration of the audio file in seconds. Returned by
   * `distil-whisper/distil-large-v2`, the `deepgram/*` models, `reson8/prerecorded`,
   * and `fish/transcribe-2-pro` when `response_format` is `verbose_json`. Not
   * returned by `openai/whisper-large-v3-turbo`.
   */
  duration?: number;

  /**
   * Segments of the transcribed text and their corresponding details. Returned by
   * `distil-whisper/distil-large-v2`, the `deepgram/*` models, `reson8/prerecorded`,
   * `fish/transcribe-2-pro`, and the Parakeet models with `diarize` when
   * `response_format` is `verbose_json`; Deepgram, `reson8/prerecorded`,
   * `fish/transcribe-2-pro`, and Parakeet segments also carry nested `words`, and
   * `speakers` when diarized. Not returned by `openai/whisper-large-v3-turbo`.
   */
  segments?: Array<AudioTranscribeResponse.Segment>;

  /**
   * Word-level timestamps and optional speaker labels. Only returned by the
   * `deepgram/*` models when word-level output is enabled via `model_config`.
   */
  words?: Array<AudioTranscriptionResponseWord>;
}

export namespace AudioTranscribeResponse {
  export interface Segment {
    /**
     * Unique identifier of the segment.
     */
    id: number;

    /**
     * End time of the segment in seconds.
     */
    end: number;

    /**
     * Start time of the segment in seconds.
     */
    start: number;

    /**
     * Text content of the segment.
     */
    text: string;

    /**
     * Zero-indexed audio channel of this segment. Returned by the `deepgram/*` models
     * when `multichannel` is enabled via `model_config` and the file has more than one
     * channel. Segments from all channels are merged in one list ordered by start
     * time.
     */
    channel?: number;

    /**
     * Speaker indices heard in this segment. Returned by the `deepgram/*` models,
     * `reson8/prerecorded`, `fish/transcribe-2-pro`, and the Parakeet models when
     * `diarize` is enabled via `model_config`. With `multichannel`, speakers are
     * numbered per channel from 0, so identify a speaker by (`channel`, speaker).
     */
    speakers?: Array<number>;

    /**
     * Word-level timing detail for this segment. Returned by the `deepgram/*` models
     * when word-level output is enabled via `model_config`, and by
     * `reson8/prerecorded` and `fish/transcribe-2-pro`.
     */
    words?: Array<AudioAPI.AudioTranscriptionResponseWord>;
  }
}

export interface AudioTranscribeParams {
  /**
   * ID of the model to use. `distil-whisper/distil-large-v2` is lower latency but
   * English-only. `openai/whisper-large-v3-turbo` is multi-lingual but slightly
   * higher latency. The `deepgram/*` models only accept mp3, wav, and webm files:
   * `deepgram/nova-3` covers ~49 languages plus `multi` and `deepgram/nova-2` covers
   * ~33, while the `-medical` variants are tuned for clinical vocabulary and accept
   * English only (`en` and its regional variants, e.g. `en-US`, `en-GB`).
   * `nvidia/parakeet-v3` is multilingual with automatic language detection;
   * `omi-health/omi-med-stt-v1` is a medical model, English only.
   * `reson8/prerecorded` covers 10 languages, returns word timestamps, and labels
   * speakers via `model_config`. `fish/transcribe-2-pro` (Fish Audio) covers 29
   * languages with automatic language detection, takes recordings up to 60 minutes
   * long (not raw `pcm` files), returns word timestamps, and labels speakers via
   * `model_config`.
   */
  model:
    | 'distil-whisper/distil-large-v2'
    | 'openai/whisper-large-v3-turbo'
    | 'deepgram/nova-2'
    | 'deepgram/nova-2-medical'
    | 'deepgram/nova-3'
    | 'deepgram/nova-3-medical'
    | 'nvidia/parakeet-v3'
    | 'omi-health/omi-med-stt-v1'
    | 'reson8/prerecorded'
    | 'fish/transcribe-2-pro';

  /**
   * The audio file object to transcribe, in one of these formats: flac, mp3, mp4,
   * mpeg, mpga, m4a, oga, ogg, wav, or webm. File uploads are limited to 100 MB.
   * Cannot be used together with `file_url`. Note: the `deepgram/*` models only
   * support mp3, wav, and webm formats.
   */
  file?: Uploadable;

  /**
   * Link to audio file in one of these formats: flac, mp3, mp4, mpeg, mpga, m4a,
   * oga, ogg, wav, or webm. Support for hosted files is limited to 100MB. Cannot be
   * used together with `file`. Note: the `deepgram/*` models only support mp3, wav,
   * and webm formats.
   */
  file_url?: string;

  /**
   * The language of the audio to be transcribed. `deepgram/nova-3` supports ~49
   * languages plus `multi`, and `deepgram/nova-2` supports ~33 plus `multi`; the
   * `-medical` variants are English only (`en` and its regional variants, e.g.
   * `en-US`, `en-GB`). Deepgram models validate on the base language and forward the
   * full tag, so regional variants such as `de-CH` and `pt-BR` are accepted where
   * the base language is supported; an unsupported language returns a 400. For
   * `openai/whisper-large-v3-turbo`, supports multiple languages.
   * `distil-whisper/distil-large-v2` does not support language parameter.
   * `nvidia/parakeet-v3` detects the language automatically;
   * `omi-health/omi-med-stt-v1` is English only. `reson8/prerecorded` accepts `nl`,
   * `en`, `fr`, `fy`, `de`, `it`, `pl`, `pt`, `es` and `sv` (regional variants are
   * transcribed as the base language) and detects the language when it is omitted.
   * `fish/transcribe-2-pro` accepts `ar`, `cs`, `da`, `de`, `el`, `en`, `es`, `fa`,
   * `fi`, `fr`, `hi`, `hu`, `id`, `it`, `ja`, `ko`, `mk`, `ms`, `nl`, `pl`, `pt`,
   * `ro`, `ru`, `sv`, `th`, `tl`, `tr`, `vi`, `zh` (regional variants are sent as
   * the base language) and detects the language when it is omitted or `auto`.
   */
  language?: string;

  /**
   * Additional model-specific configuration parameters. Only allowed with the
   * `deepgram/*` models, `reson8/prerecorded`, `fish/transcribe-2-pro`, and the
   * Parakeet models (`nvidia/parakeet-v3`, `omi-health/omi-med-stt-v1`). Sent as a
   * JSON string in multipart requests; for the `deepgram/*` models it is passed
   * through to Deepgram as query parameters, while `reson8/prerecorded` accepts only
   * `diarize` (speaker labels) and `max_speakers` (1 to 8), the Parakeet models take
   * the same two options, and `fish/transcribe-2-pro` accepts only `diarize`
   * (speaker labels, default `false`) and `max_speakers` (1 or more, requires
   * `diarize`). Any other model with `model_config` returns 400. Can include
   * Deepgram-specific options such as `smart_format`, `punctuate`, `diarize`
   * (speaker labels), `multichannel` (transcribe each channel independently; billed
   * duration is file duration multiplied by the number of channels), `utterances`,
   * `numerals`, and `language`. If `language` is provided both as a top-level
   * parameter and in `model_config`, the top-level parameter takes precedence.
   */
  model_config?: { [key: string]: unknown };

  /**
   * The format of the transcript output. Use `verbose_json` to take advantage of
   * timestamps.
   */
  response_format?: 'json' | 'verbose_json';

  /**
   * The timestamp granularities to populate for this transcription.
   * `response_format` must be set verbose_json to use timestamp granularities.
   * Currently `segment` is supported.
   */
  'timestamp_granularities[]'?: 'segment';
}

export declare namespace Audio {
  export {
    type AudioTranscriptionResponseWord as AudioTranscriptionResponseWord,
    type AudioTranscribeResponse as AudioTranscribeResponse,
    type AudioTranscribeParams as AudioTranscribeParams,
  };
}
